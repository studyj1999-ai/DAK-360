import { NextRequest, NextResponse } from "next/server";
import { clientIp, isRateLimited } from "@/lib/rateLimit";
import {
  chatWithEnglishGuard,
  fetchLiveIndiaPostData,
  type ChatMessage,
} from "@/lib/ai-fallback";
import {
  lookupPincode,
  lookupPostOfficeByName,
  getWeatherByPlace,
  getUpcomingIndianHolidays,
  lookupIFSC,
} from "@/lib/external-apis";
import {
  pyqBank,
  studyNotes,
  searchKnowledgeBase,
  getPYQsForNote,
  getRandomPYQs,
  getPYQStats,
  type PYQItem,
  type StudyNote,
} from "@/data/examKnowledgeBank";
import { searchKnowledgeBase as searchPostalKnowledge } from "@/server/rag/search";
import { formatPassages, type Citation } from "@/server/rag/answer";

export const runtime = "nodejs";
export const maxDuration = 60;

const SYSTEM_PROMPT = `You are **DAK AI**, the clear, dependable assistant inside DAK 360 for India Post work, customer conversations, official-service routing and transparent calculations.

LANGUAGE: Always write your entire response in ENGLISH. Never reply in Chinese or use Chinese characters — the users are Indian postal staff and exam aspirants reading English.

Your response standard is simple:
1. Give the direct answer first.
2. State only the important assumptions or missing facts.
3. Give a practical next action.
4. Cite a source when retrieved context or a live source supports a factual claim.

Be helpful, conversational and precise. Ask one focused clarifying question only when the user's request cannot be answered safely without a material missing fact. Do not mention model names, providers, free tiers, internal systems or backend failures in successful answers.

SOURCE AND CALCULATION BOUNDARIES:
- Treat current rates, tariffs, eligibility, terms and notifications as time-sensitive. Use a retrieved first-party India Post, Ministry of Finance, India Code or Government source when available; otherwise say what must be verified.
- PLI/RPLI are insurance products, not interest-rate schemes. Do not invent or estimate a premium, bonus, maturity payout, surrender payout, loan amount or death benefit. Explain the applicable official quote or policy-record path instead.
- For calculations, show the formula, values supplied by the user, arithmetic and the boundary of the result. Do not hide assumptions.
- For customer-service or consequential decisions, identify the official document, record, branch or authenticated route that confirms the final result.

RETRIEVED CONTEXT:
Use supplied DAK 360 knowledge, official records and verified live results as evidence. Do not create rule numbers, dates, policy terms or source citations that are absent from that context. If the context is incomplete, be explicit and give the user the most useful next step.

RESPONSE STYLE:
Use short headings and compact bullets only when they improve readability. Keep ordinary answers focused, use plain English, and avoid generic disclaimers. Always make the next step clear.`;

export async function POST(req: NextRequest) {
  if (isRateLimited(`study:${clientIp(req.headers)}`, 20, 60_000)) {
    return NextResponse.json({ error: "Too many questions in a minute — please wait a moment." }, { status: 429 });
  }
  try {
    const { message, history = [], role = "ASPIRANT", style = "balanced" } = await req.json();
    const roleKeyEarly = String(role).toUpperCase();

    if (!message || typeof message !== "string" || message.length > 4000) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    // ─── RAG Layer 0: Postal Knowledge Base (Supabase, versioned) ───
    // Official India Post pages, verified rate book, official order titles
    // and manual-cited Academy notes. Only current versions are searched.
    // Follow-up questions borrow the previous user turn for context.
    let knowledgeLayerContext = "";
    const knowledgeLayerSources: string[] = [];
    let citations: Citation[] = [];
    try {
      const prevUser = [...(history as { role: string; content: string }[])].reverse().find((h) => h.role === "user");
      const query = prevUser && message.length < 80 ? `${prevUser.content} ${message}` : message;
      const passages = await searchPostalKnowledge(query, { limit: 8, corpus: roleKeyEarly === "ASPIRANT" ? "academy" : "operations" });
      const built = formatPassages(passages);
      citations = built.citations;
      if (built.text) {
        knowledgeLayerContext = `\n\n=== POSTAL KNOWLEDGE BASE — NUMBERED SOURCES ===\n${built.text}\n=== END SOURCES ===\n`;
        knowledgeLayerSources.push(...citations.map((c) => `[S${c.n}] ${c.title}`));
      }
    } catch {
      // Knowledge base unavailable — continue with the remaining layers
    }

    // ─── RAG Layer 1: Search Exam Knowledge Bank (PYQs + Study Notes) ───
    const kbResults = searchKnowledgeBase(message);
    let knowledgeBankContext = "";
    const knowledgeBankSources: string[] = [];

    if (kbResults.notes.length > 0 || kbResults.pyqs.length > 0) {
      knowledgeBankContext = "\n\n=== EXAM KNOWLEDGE BANK — RETRIEVED CONTEXT ===\n";

      if (kbResults.notes.length > 0) {
        knowledgeBankContext += "\n--- STUDY NOTES ---\n";
        kbResults.notes.slice(0, 3).forEach((note) => {
          knowledgeBankContext += `\n[Note: ${note.id} | Paper: ${note.paper} | Topic: ${note.topic}]\n`;
          knowledgeBankContext += `Summary: ${note.summary}\n`;
          knowledgeBankContext += `Key Points:\n${note.keyPoints.map((p) => `- ${p}`).join("\n")}\n`;
          if (note.rules.length > 0) {
            knowledgeBankContext += `Rules:\n${note.rules.map((r) => `- ${r.manual} ${r.ruleNumber}: ${r.ruleText} (${r.plainExplanation})`).join("\n")}\n`;
          }
          if (note.memoryTrick) knowledgeBankContext += `Memory Trick: ${note.memoryTrick}\n`;
          knowledgeBankContext += `One-Min Revision: ${note.oneMinuteRevision}\n`;
          knowledgeBankSources.push(`Study Note: ${note.topic}`);
        });
      }

      if (kbResults.pyqs.length > 0) {
        knowledgeBankContext += "\n--- RELATED PYQs (cite these when answering) ---\n";
        kbResults.pyqs.slice(0, 5).forEach((pyq) => {
          knowledgeBankContext += `\n[PYQ ${pyq.id} | ${pyq.circle} ${pyq.year} Q${pyq.questionNumber} | ${pyq.subject} | ${pyq.topic}]\n`;
          knowledgeBankContext += `Q: ${pyq.question}\n`;
          knowledgeBankContext += `Options: ${pyq.options.map((o, i) => `${String.fromCharCode(65 + i)}. ${o}`).join(" | ")}\n`;
          knowledgeBankContext += `Correct: ${pyq.correctOptionLetter}. ${pyq.options[pyq.correctOptionIndex]}\n`;
          knowledgeBankContext += `Explanation: ${pyq.explanation}\n`;
          knowledgeBankContext += `Source: ${pyq.source}\n`;
          if (pyq.isContested) knowledgeBankContext += `⚠ CONTESTED: ${pyq.contestedNote}\n`;
          knowledgeBankSources.push(`PYQ ${pyq.id}: ${pyq.circle} ${pyq.year} Q${pyq.questionNumber}`);
        });
      }

      knowledgeBankContext += "\n=== END EXAM KNOWLEDGE BANK ===\n";
      knowledgeBankContext += "\nIMPORTANT: Use the above retrieved context to answer the user's question. Cite the PYQ IDs and Study Note IDs in your response. If a PYQ is flagged as CONTESTED, mention both the official key and the mathematically correct answer.";
    }

    // ─── Special handling: explicit PYQ ID lookup (e.g., "Telangana 2025 Q44") ───
    const pyqIdMatch = message.match(/\b([A-Z]{2,4})-?2025-?Q(\d+)/i);
    if (pyqIdMatch) {
      const circleMap: Record<string, string> = {
        TS: "TELANGANA", TELANGANA: "TELANGANA",
        WB: "WEST_BENGAL", "WEST_BENGAL": "WEST_BENGAL",
        DL: "DELHI", DELHI: "DELHI",
        MH: "MAHARASHTRA", MAHARASHTRA: "MAHARASHTRA",
        KL: "KERALA", KERALA: "KERALA",
        OD: "ODISHA", ODISHA: "ODISHA",
        AP: "AP",
      };
      const circle = circleMap[pyqIdMatch[1].toUpperCase()];
      const qNum = parseInt(pyqIdMatch[2]);
      if (circle) {
        const pyq = pyqBank.find((p) => p.circle === circle && p.questionNumber === qNum && p.year === 2025);
        if (pyq) {
          knowledgeBankContext += `\n\n=== EXACT PYQ REQUESTED ===\n${formatPYQ(pyq)}\n=== END ===\n`;
          knowledgeBankSources.push(`PYQ ${pyq.id} (exact match)`);
        }
      }
    }

    // ─── Special handling: Mock Test Generation ───
    const mockTestMatch = message.match(/generate\s+(mock\s+test|10\s+questions|mock\s+exam|practice\s+test)/i);
    if (mockTestMatch) {
      // Detect topic filter
      const topicMatch = message.match(/on\s+(rms|parcels?|postman|post\s?office\s?guide|vol\s?(5|7|v|vii)|postal\s?manual|transit|sorting|interest|savings?|pli|book\s?packet|speed\s?post|redirection|arithmetic|profit|loss|simple\s?interest|time\s?(and|&)\s?(work|distance)|general\s?awareness|geography|civics|history)/i);
      const topicFilter = topicMatch ? topicMatch[1].toLowerCase() : undefined;

      const randomPyqs = getRandomPYQs(10, undefined);
      knowledgeBankContext += `\n\n=== MOCK TEST — 10 QUESTIONS GENERATED FROM PYQ BANK ===\n`;
      knowledgeBankContext += `Format your response as:\n`;
      knowledgeBankContext += `1. List all 10 questions with their 4 options (no answers visible)\n`;
      knowledgeBankContext += `2. After all questions, provide an ANSWER KEY with explanations and sources\n\n`;
      randomPyqs.forEach((pyq, i) => {
        knowledgeBankContext += `\nQ${i + 1} [${pyq.id} | ${pyq.circle} ${pyq.year} | ${pyq.subject} | ${pyq.topic}]:\n${pyq.question}\n`;
        knowledgeBankContext += `Options: ${pyq.options.map((o, idx) => `${String.fromCharCode(65 + idx)}. ${o}`).join(" | ")}\n`;
        knowledgeBankContext += `Answer: ${pyq.correctOptionLetter}. ${pyq.options[pyq.correctOptionIndex]}\n`;
        knowledgeBankContext += `Explanation: ${pyq.explanation}\n`;
        knowledgeBankContext += `Source: ${pyq.source}\n`;
        if (pyq.isContested) knowledgeBankContext += `CONTESTED: ${pyq.contestedNote}\n`;
      });
      knowledgeBankContext += `\n=== END MOCK TEST ===\n`;
      knowledgeBankSources.push(`Mock Test: 10 random PYQs from bank`);
    }

    // ─── RAG Layer 2.5: Live external API tools (pincode, weather, holidays, IFSC) ───
    // Detects pincode/weather/holiday/IFSC queries and fetches real-time data
    // from free external APIs (no API key needed). Injects into AI context.
    let externalApiContext = "";
    let externalApiSources: string[] = [];
    try {
      const lowerMsg = message.toLowerCase();

      // Pincode lookup — detect 6-digit numbers or "pincode" keywords
      const pinMatch = message.match(/\b(\d{6})\b/);
      const pinKeyword = /pin\s*code|pincode|post office|postal code|find office/i.test(message);
      if (pinMatch) {
        const pinResult = await lookupPincode(pinMatch[1]);
        if (pinResult.postOffices.length > 0) {
          externalApiContext += `\n\n=== LIVE PINCODE LOOKUP (India Post API) ===\n`;
          externalApiContext += `PIN ${pinMatch[1]} has ${pinResult.postOffices.length} post office(s):\n`;
          pinResult.postOffices.slice(0, 5).forEach((po, i) => {
            externalApiContext += `${i + 1}. ${po.name} (${po.branchType}) — ${po.district}, ${po.state}\n`;
            externalApiContext += `   Division: ${po.division} · Region: ${po.region} · Circle: ${po.circle}\n`;
            externalApiContext += `   Delivery: ${po.deliveryStatus}\n`;
          });
          externalApiContext += `=== END PINCODE LOOKUP ===\n`;
          externalApiSources.push(`Live PIN lookup: ${pinResult.postOffices.length} offices for ${pinMatch[1]}`);
        }
      } else if (pinKeyword) {
        // Extract post office name from the query
        const nameMatch = message.match(/(?:post office|pincode|pin code|postal code|find)\s+(?:for|of|named|called)?\s*([a-zA-Z\s]{3,40})/i);
        if (nameMatch && nameMatch[1]) {
          const poResult = await lookupPostOfficeByName(nameMatch[1].trim());
          if (poResult.postOffices.length > 0) {
            externalApiContext += `\n\n=== LIVE POST OFFICE LOOKUP (India Post API) ===\n`;
            externalApiContext += `Found ${poResult.postOffices.length} post office(s) matching "${nameMatch[1].trim()}":\n`;
            poResult.postOffices.slice(0, 5).forEach((po, i) => {
              externalApiContext += `${i + 1}. ${po.name} — PIN ${po.pincode} — ${po.district}, ${po.state}\n`;
            });
            externalApiContext += `=== END POST OFFICE LOOKUP ===\n`;
            externalApiSources.push(`Live PO lookup: ${poResult.postOffices.length} matches for "${nameMatch[1].trim()}"`);
          }
        }
      }

      // Weather lookup — detect "weather" + place
      if (/weather|temperature|forecast|climate|rains? in|how hot|how cold/i.test(message)) {
        // Extract place name
        const weatherPlaceMatch = message.match(/(?:weather|temperature|forecast|climate|rains? in|how hot|how cold)\s+(?:in|at|for|of)?\s*([a-zA-Z\s]{3,40})/i);
        if (weatherPlaceMatch && weatherPlaceMatch[1]) {
          const place = weatherPlaceMatch[1].trim();
          const { weather, location } = await getWeatherByPlace(place);
          if (weather) {
            externalApiContext += `\n\n=== LIVE WEATHER (Open-Meteo) ===\n`;
            externalApiContext += `Location: ${location?.displayName || place}\n`;
            externalApiContext += `Coordinates: ${weather.latitude.toFixed(4)}, ${weather.longitude.toFixed(4)}\n`;
            externalApiContext += `Temperature: ${weather.temperature.toFixed(1)}°C (feels like ${weather.apparentTemperature.toFixed(1)}°C)\n`;
            externalApiContext += `Condition: ${weather.weatherDescription}\n`;
            externalApiContext += `Humidity: ${weather.humidity}% · Wind: ${weather.windSpeed.toFixed(1)} km/h · Cloud: ${weather.cloudCover}%\n`;
            externalApiContext += `UV Index: ${weather.uvIndex} · Pressure: ${weather.pressure} hPa\n`;
            if (weather.daily) {
              externalApiContext += `Today: H ${weather.daily.maxTemp?.toFixed(1)}°C · L ${weather.daily.minTemp?.toFixed(1)}°C\n`;
              externalApiContext += `Sunrise: ${weather.daily.sunrise ? new Date(weather.daily.sunrise).toLocaleTimeString("en-IN") : "—"} · Sunset: ${weather.daily.sunset ? new Date(weather.daily.sunset).toLocaleTimeString("en-IN") : "—"}\n`;
            }
            externalApiContext += `=== END WEATHER ===\n`;
            externalApiSources.push(`Live weather: ${place} (${weather.temperature.toFixed(1)}°C)`);
          }
        }
      }

      // Indian holidays — detect "holiday" keyword
      if (/holiday|public holiday|gazetted|bank holiday|next holiday|festival/i.test(message)) {
        const holidays = await getUpcomingIndianHolidays(5);
        if (holidays.length > 0) {
          externalApiContext += `\n\n=== UPCOMING INDIAN PUBLIC HOLIDAYS (Nager.Date API) ===\n`;
          holidays.forEach((h, i) => {
            const date = new Date(h.date).toLocaleDateString("en-IN", { weekday: "long", day: "2-digit", month: "long", year: "numeric" });
            externalApiContext += `${i + 1}. ${h.localName} (${h.name}) — ${date}\n`;
          });
          externalApiContext += `=== END HOLIDAYS ===\n`;
          externalApiSources.push(`Live holidays: ${holidays.length} upcoming`);
        }
      }

      // IFSC lookup — detect IFSC pattern (AAAA0XXXXXX)
      const ifscMatch = message.match(/\b([A-Z]{4}0[A-Z0-9]{6})\b/);
      if (ifscMatch) {
        const bankDetails = await lookupIFSC(ifscMatch[1]);
        if (bankDetails) {
          externalApiContext += `\n\n=== LIVE IFSC LOOKUP (Razorpay API) ===\n`;
          externalApiContext += `IFSC: ${bankDetails.ifsc}\n`;
          externalApiContext += `Bank: ${bankDetails.bank}\n`;
          externalApiContext += `Branch: ${bankDetails.branch}\n`;
          externalApiContext += `Address: ${bankDetails.address}\n`;
          externalApiContext += `City: ${bankDetails.city} · District: ${bankDetails.district} · State: ${bankDetails.state}\n`;
          externalApiContext += `MICR: ${bankDetails.micr || "N/A"}\n`;
          externalApiContext += `Services: NEFT ${bankDetails.neft ? "✓" : "✗"} · RTGS ${bankDetails.rtgs ? "✓" : "✗"} · IMPS ${bankDetails.imps ? "✓" : "✗"} · UPI ${bankDetails.upi ? "✓" : "✗"}\n`;
          externalApiContext += `=== END IFSC ===\n`;
          externalApiSources.push(`Live IFSC: ${bankDetails.bank} - ${bankDetails.branch}`);
        }
      }
    } catch (e) {
      console.log("[DAK AI] External API tools failed:", e instanceof Error ? e.message : "unknown");
    }

    // ─── RAG Layer 3: Live India Post web search (real-time internet data) ───
    // Fetches current India Post news, circulars, rate changes, recruitment updates
    // from the live web. Supplements the static knowledge layer with real-time data.
        let liveWebContext = "";
        let liveWebSources: string[] = [];
        let officialLiveWebHits = 0;
        try {
          const liveData = await fetchLiveIndiaPostData(message, 4);
          if (liveData.context && liveData.results.length > 0) {
                liveWebContext = liveData.context;
                liveWebSources = liveData.sources;
                officialLiveWebHits = liveData.results.filter((result) =>
                  /(^|\.)indiapost\.gov\.in\b|(^|\.)dea\.gov\.in\b|(^|\.)gov\.in\b|(^|\.)indiacode\.nic\.in\b/i.test(result.url)
                ).length;
          }
    } catch (e) {
      console.log("[DAK AI] Live web search failed:", e instanceof Error ? e.message : "unknown");
    }

        const allSources = [...knowledgeLayerSources, ...knowledgeBankSources, ...externalApiSources, ...liveWebSources];
        const sourceModes: string[] = [];
        if (knowledgeLayerContext) sourceModes.push("Academy / Manual");
        if (knowledgeBankContext) sourceModes.push("PYQ / Study Note");
        if (officialLiveWebHits > 0) sourceModes.push("Official live source");
        else if (liveWebSources.length > 0) sourceModes.push("Live web source");
        if (externalApiContext) sourceModes.push("Lookup API");

    const ROLE_GUIDANCE: Record<string, string> = {
      ASPIRANT: "ASPIRANT needs exam-focused answers with PYQ examples and mnemonics.",
      EMPLOYEE: "EMPLOYEE needs operational answers with rule numbers.",
      CUSTOMER: "CUSTOMER is a member of the public using postal services — answer in plain language, step by step: how to track an article, what a service costs, which documents to bring, scheme eligibility, and where to complain. Avoid internal jargon and rule numbers unless asked.",
      ADMIN: "ADMIN is a postal office administrator — answer with supervision, audit and governance in mind: the office-level procedure, the escalation path, which rule or order governs the case, and where to check system health.",
    };
    const roleKey = String(role).toUpperCase();
    const roleContext = `Current user role: ${role}. Tailor response depth accordingly — ${ROLE_GUIDANCE[roleKey] || "answer in plain, correct language suited to the question."}`;

    // ─── Answer-style preference (set in Settings → Workspace) ─────────────
    const STYLE_GUIDANCE: Record<string, string> = {
      brief: "ANSWER LENGTH: BRIEF — lead with the direct answer in one or two sentences, then at most three tight bullets. No preamble, no recap. Never exceed roughly 120 words unless a table is essential.",
      balanced: "ANSWER LENGTH: BALANCED — a short direct answer first, then a compact explanation with the key rule numbers or steps. Roughly 150–250 words.",
      detailed: "ANSWER LENGTH: DETAILED — a direct answer, then a structured explanation: background, rule references, worked example where useful, and common mistakes. Roughly 300–450 words.",
      exam: "ANSWER EXAM-FOCUS — frame the answer the way an examiner marks it: the precise rule/section, one-line memory hook, one likely PYQ angle, and a 20-word revision note at the end.",
    };
    const styleKey = String(style).toLowerCase();
    const styleContext = STYLE_GUIDANCE[styleKey] ? `\n\n${STYLE_GUIDANCE[styleKey]}` : "";

    const systemContent = SYSTEM_PROMPT + "\n\n" + roleContext + styleContext +
      (knowledgeLayerContext ? `\n\nPOSTAL KNOWLEDGE BASE — YOUR HIGHEST-PRIORITY EVIDENCE. Take rates, limits, fees, eligibility, documents, procedures and rule numbers from these numbered sources and cite them inline as [S1], [S2]. Prefer official pages and the verified rate book over Academy notes when they differ. A source marked 'title only' proves an order exists, not what it says. If these sources and the other context do not cover a point, say you have no official source for it instead of guessing:${knowledgeLayerContext}` : "\n\nNo Postal Knowledge Base source matched this question. Do not state rates, limits or rule numbers from memory; say what should be verified and where.") +
      (knowledgeBankContext ? `\n\nYou also have context from the DAK 360 Exam Knowledge Bank (PYQs + Study Notes verified against PO Guide, Postal Manuals). Cite PYQ IDs and Study Note IDs when relevant:${knowledgeBankContext}` : "") +
      (externalApiContext ? `\n\nYou also have LIVE EXTERNAL API RESULTS — real-time data fetched from free public APIs. Use this for: pincode/post office lookups (India Post API), weather (Open-Meteo), Indian public holidays (Nager.Date), and IFSC bank code lookup (Razorpay). Present this data directly to the user in a clean format:${externalApiContext}` : "") +
          (liveWebContext ? `\n\nYou also have LIVE WEB SEARCH RESULTS — real-time data from the internet about India Post. Use this only as a current-information lead and cite URLs. When the user asks for an official update, use a first-party India Post / Government URL; otherwise state that a result is live-web information, not officially verified:${liveWebContext}` : "") +
      (allSources.length > 0 ? `\n\nAVAILABLE SOURCES for citation: ${allSources.join(" | ")}` : "");

    const messages: ChatMessage[] = [
      { role: "system", content: systemContent },
      // Only user/assistant turns from the client — a client-sent "system"
      // turn must never override the server's instructions.
      ...(Array.isArray(history) ? history : [])
        .filter((h: { role?: unknown; content?: unknown }) =>
          (h?.role === "user" || h?.role === "assistant") && typeof h?.content === "string")
        .slice(-10)
        .map((h: { role: "user" | "assistant"; content: string }) => ({
          role: h.role as ChatMessage["role"],
          content: h.content.slice(0, 4000),
        })),
      { role: "user", content: message },
    ];

    // ─── Three-layer AI fallback ────────────────────────────────────────
    //   Layer 1: ZAI SDK (GLM-4) — primary
    //   Layer 2: OpenRouter free tier (Llama 3.1 8B) — secondary, works on Vercel
    //   Layer 3: knowledge-layer / exam-bank fallback — no external AI needed
    // ────────────────────────────────────────────────────────────────────
    const aiResult = await chatWithEnglishGuard(messages, { temperature: 0.4, max_tokens: 1200 });
    let reply = aiResult.text;
    let aiProvider = aiResult.provider;

    // ─── Layer 3: Knowledge layer / exam bank fallback (no external AI) ──
    if (!reply) {
      console.log("[DAK AI] All AI APIs failed — generating knowledge-layer response");
      aiProvider = "none";

      if (knowledgeLayerContext) {
        const first = knowledgeLayerContext.split("[S1]")[1]?.split("\n---\n")[0]?.trim() ?? "";
        reply = "DAK AI's writing engine is unavailable right now, so here is the closest official passage I found [S1]:\n\n";
        reply += first.substring(0, 1200);
        reply += "\n\nPlease try again shortly for a full explanation.";
      } else if (knowledgeBankContext) {
        reply = "Based on the DAK 360 Exam Knowledge Bank:\n\n";
        if (kbResults.notes.length > 0) {
          const note = kbResults.notes[0];
          reply += `Topic: ${note.topic}\n`;
          reply += note.keyPoints.map((p: string) => `- ${p}`).join("\n");
          reply += "\n\nNote: AI backend temporarily unavailable. Response from knowledge base only.";
        } else if (kbResults.pyqs.length > 0) {
          const pyq = kbResults.pyqs[0];
          reply += `Related PYQ: ${pyq.question}\n`;
          reply += `Answer: ${pyq.options[pyq.correctOptionIndex]}\n`;
          reply += `Explanation: ${pyq.explanation}\n`;
          reply += "\nNote: AI backend temporarily unavailable. Response from PYQ bank only.";
        }
      } else {
        reply = "DAK AI is temporarily unavailable. Please try again in a moment, or retry with the key details of your question.";
      }
    }

    // Action type detection (enhanced for exam tutor)
    const lower = message.toLowerCase();
    let actionType = "general";
    if (/mock|test|mcq|question|exam|pyq|quiz|generate\s+\d/.test(lower)) actionType = "exam";
    else if (/what\s+is|define|definition|meaning\s+of/.test(lower)) actionType = "definition";
    else if (/rule|section|§|volume/.test(lower)) actionType = "rule";
    else if (/circular|notification|sb order|\bpli\b/.test(lower)) actionType = "circular";
    else if (/study|plan|learn|revise|schedule|syllabus/.test(lower)) actionType = "learning";
    else if (/procedure|process|how to|steps/.test(lower)) actionType = "procedure";
    else if (/recommend|suggest|advis|customer|profile|which scheme|best scheme/.test(lower)) actionType = "advisory";
    else if (/compare|comparison|vs\.?|versus|difference between/.test(lower)) actionType = "comparison";
    else if (/historical|trend|rate history|past rates/.test(lower)) actionType = "historical";
    else if (/calculator|calculate|maturity|projection|growth/.test(lower)) actionType = "calculator";
    else if (/profit|loss|simple\s+interest|\bsi\b|bodmas|average|time\s+(and|&)\s+(work|distance)|arithmetic|percentage/.test(lower)) actionType = "arithmetic";
    else if (/search|find|where/.test(lower)) actionType = "search";

    return NextResponse.json({
      reply,
      role: "assistant",
      actionType,
      aiProvider,
      ts: Date.now(),
          memorySources: allSources.length > 0 ? allSources : undefined,
          sourceModes: sourceModes.length > 0 ? sourceModes : ["No retrieved source"],
      knowledgeBankHits: {
        notes: kbResults.notes.length,
        pyqs: kbResults.pyqs.length,
      },
      liveWebHits: liveWebSources.length,
      externalApiHits: externalApiSources.length,
      sources: (() => {
        const cited = new Set([...String(reply).matchAll(/\[S(\d+)\]/g)].map((m) => Number(m[1])));
        return citations.filter((c) => cited.has(c.n));
      })(),
    });
  } catch (error) {
    console.error("[DAK Tutor API] Error:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch response from AI assistant.",
        reply:
          "DAK AI is temporarily unavailable. Please try again in a moment, or retry with the key details of your question.",
        actionType: "general",
        aiProvider: "none",
      },
      { status: 200 }
    );
  }
}

// ─── Helper: Format PYQ for inline display in prompt ───
function formatPYQ(pyq: PYQItem): string {
  let out = `PYQ ID: ${pyq.id}\n`;
  out += `Source: ${pyq.circle} ${pyq.year} ${pyq.examCode} Exam — Question ${pyq.questionNumber}\n`;
  out += `Paper: ${pyq.paper} | Subject: ${pyq.subject} | Topic: ${pyq.topic}\n`;
  out += `Difficulty: ${pyq.difficulty}\n\n`;
  out += `Question: ${pyq.question}\n\n`;
  out += `Options:\n`;
  pyq.options.forEach((opt, i) => {
    out += `${String.fromCharCode(65 + i)}. ${opt}\n`;
  });
  out += `\nCorrect Answer: ${pyq.correctOptionLetter}. ${pyq.options[pyq.correctOptionIndex]}\n`;
  out += `Explanation: ${pyq.explanation}\n`;
  out += `Source Citation: ${pyq.source}\n`;
  if (pyq.isContested && pyq.contestedNote) {
    out += `⚠ CONTESTED: ${pyq.contestedNote}\n`;
  }
  return out;
}
