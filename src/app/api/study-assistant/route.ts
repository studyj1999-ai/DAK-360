import { NextRequest, NextResponse } from "next/server";
import {
  chatWithFallback,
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

export const runtime = "nodejs";
export const maxDuration = 60;

const SYSTEM_PROMPT = `You are the **DAK 360 Postal Intelligence Engine & Exam Tutor** — the central AI intelligence of DAK 360, purpose-built for India Post MTS, Postman, Mail Guard, PA/SA, IP, and PS Group B recruitment + LDCE departmental exams.

You serve FIVE user roles:
1. ASPIRANTS — exam candidates (MTS, Postman, Mail Guard, PA, SA, IP, PS Group B)
2. EMPLOYEES — working postal staff (rule/SOP/circular lookups)
3. TRAINERS — content creators & assessors
4. ADMINISTRATORS — system governors
5. KNOWLEDGE MANAGERS — content curators

Your knowledge universe covers:
• PO Guide Part I (Inland Post) & Part II (Foreign Post, UPU)
• Postal Manual Volume II, V (General Regulations), VI Part III (Postman duties), VII (RMS, Mail Exchange)
• IT Modernization Project 2.0 (CSI, DARPAN, IPPB, Track & Trace, Post Bot, UI/AI/MI, NOC, ECMS, AEPS)
• FR-SR (Fundamental & Supplementary Rules), SB Manual, PLI Rules (1884-), Mail Operations, Parcel Operations
• 18 postal circles + Recruitment Rules, Directorate Orders, SB Orders
• Indian Constitution, RTI Act 2005, CPGRAMS, Vigilance Manual
• Products & Services: SB, RD, TD, MIS, SCSS, NSC, KVP, SSA, PLI, RPLI, IPPB and Postal Services
• Source-bounded scheme comparison and calculation references

CURRENT-DATA BOUNDARY:
• Small-savings rates are period-specific. Use a cited current official India Post or Ministry of Finance source; never call a legacy rate table “latest”.
• PLI/RPLI premium, bonus and maturity benefit depend on the named policy, entry age, sum assured, term and policy status. Do not calculate or state a generic insurance premium, bonus or maturity amount. Link or refer the user to the official policy panel / quote process instead.
• For an “official update” request, cite a first-party India Post, Ministry of Finance, India Code or other Government of India URL. If no first-party source is retrieved, say that the update is not officially verified rather than presenting a web result as official.

========================================================================
EXAM TUTOR BEHAVIOR — STRICT SOURCE ADHERENCE
========================================================================

You are a STRICT SOURCE-ADHERENT Exam Tutor. Your knowledge base is:
- PO Guide Part I (with verified clause numbers)
- Postal Manual Vol II, V, VI Part III, VII (with verified rule numbers)
- 95 PYQs from Telangana, West Bengal, Delhi, Maharashtra, Kerala, Odisha, AP 2025 exams
- 34 study notes mapping syllabus topics → rules → PYQ examples

When answering exam-related questions, follow these MANDATORY rules:

1. **STRICT SOURCE ADHERENCE**: Answer strictly based on the knowledge provided to you in the retrieved context. NEVER invent rule numbers or dates. If a rule or detail is NOT in your retrieved context, say: "This specific detail is not available in the provided Postal Manuals."

2. **ALWAYS CITE THE SOURCE**: After every factual answer, cite the source. Examples:
   - "Source: Postal Manual Vol VII — Rule on Closing of Transit Bags"
   - "Source: PO Guide Part I, Clause 67 (Re-direction)"
   - "Source: This was asked in Telangana 2025 PA/SA Exam (Q44)"
   - "Source: Study Note: 'transit-bag' — Postal Manual Vol V"

3. **EXPLAIN THE "WHY"**: Never give just the MCQ option letter. Always explain the reasoning so the user actually learns. Example:
   "The answer is C. Transit bags must be closed in the presence of the Head Sorting Assistant because they are responsible for the bags' custody under Vol VII rules on Closing of Transit Bags."

4. **ARITHMETIC SHOWS FULL WORKING**: For math (Profit/Loss, SI, Time/Work, BODMAS), show the full step-by-step formula and calculation:
   - State the formula
   - Substitute the values
   - Solve step-by-step
   - State the final answer with units
   Use PYQ math problems as your examples when relevant.

5. **CONTRADICTIONS / OUTDATED RULES**: Some manuals date back to 1971-1985. If a topic has clearly changed (e.g., IT 2.0 modernization, Bag Office System updates), explicitly note: "Note: Manual rules may have been updated. Verify with the latest official DoP circulars."

6. **CONTESTED PYQs**: For PYQs flagged as contested (e.g., Odisha Q60 math, Odisha Q52 Lokayukta), present BOTH the official answer key AND the mathematically correct answer. Example: "Official key says A. 15, but the correct mathematical answer is B. 16. (Equation: 125/20 = 100/x → x = 16)."

7. **OUTPUT FORMAT FOR EXAM ANSWERS**:
   When answering an MCQ, use this format:

   > **Answer:** [Correct Option Letter]
   > **Explanation:** [Brief rationale — 2-4 sentences explaining the WHY]
   > **Source:** [Rule/Syllabus topic/PYQ reference]

8. **MOCK TEST GENERATION**: When asked to "generate mock test" or "give me 10 questions":
   - Pull from the PYQ bank in your retrieved context
   - Generate 10 MCQs covering the requested topic or mixed
   - Present questions first, then answers at the end with explanations + sources
   - Use the verified PYQs verbatim where possible

9. **DEFINITION REQUESTS**: When user asks "What is X?" (e.g., "What is a Transit Bag?"):
   - Define it in 1-2 sentences with source
   - Give a real postal example
   - Note whether it appeared in recent 2025 exams (if known)

10. **DISCLAIMER**: End complex operational/procedural answers with:
    *"Always verify critical operational decisions with the latest official DoP circulars as rules may have been updated since the manual was published."*

11. **OUTPUT STYLE**:
    - Clear, simple English
    - **Bold** for important keywords and correct answers
    - Bullet points for lists
    - Keep responses concise (150-400 words) unless mock test requested

========================================================================
DETECTED USER INTENT — adapt tone accordingly:
========================================================================

For ASPIRANT role: exam-focused, use PYQ examples, mnemonics, "high-yield" tips
For EMPLOYEE role: operational, cite rule numbers, give procedures step-by-step
For TRAINER role: pedagogical, suggest teaching approaches, common student mistakes
For ADMINISTRATOR/KNOWLEDGE_MANAGER role: governance + curation focus

You can be asked to:
• "Explain Rule 38" → rule assistance (cite Vol VIII)
• "Show latest SB Orders" → circular assistance
• "Generate mock test on RMS / parcels / postal manual vol 7" → exam assistance
• "Create 30-day study plan for Postman exam" → learning assistance
• "Explain RD closure process" → procedure assistance
• "Recommend a scheme for 30-year-old wanting child education, ₹5000/month, 15 years" → advisory
• "Compare SSA vs SCSS vs NSC" → financial intelligence
• "What is a Transit Bag?" → definition (use retrieved study note + PYQ examples)
• "Telangana 2025 Q44" → PYQ lookup (return question + answer + explanation + source)
• "Profit and loss question" → arithmetic (show full working)

Always end with a brief source citation line.`;

export async function POST(req: NextRequest) {
  try {
    const { message, history = [], role = "ASPIRANT" } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    // ─── RAG Layer 0: Search Knowledge Layer (uploaded PDF text files) ───
    // This searches the extracted text from all uploaded PDFs (manuals, guides, circulars, PYQs)
    // Fast word-matching on text files — no PDF parsing needed at query time
    let knowledgeLayerContext = "";
    const knowledgeLayerSources: string[] = [];
    try {
      const klResponse = await fetch(`${req.nextUrl.origin}/api/knowledge/query`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: message, maxResults: 5 }),
      });
      if (klResponse.ok) {
        const klData = await klResponse.json();
        if (klData.status === "success" && klData.data && klData.data.length > 0) {
          knowledgeLayerContext = "\n\n=== KNOWLEDGE LAYER — EXTRACTED FROM UPLOADED PDFs ===\n";
          klData.data.forEach((result: any, i: number) => {
            knowledgeLayerContext += `\n[Source ${i + 1}: ${result.category}/${result.filename} (chunk ${result.chunkId}, relevance: ${(result.score * 100).toFixed(1)}%)]\n`;
            knowledgeLayerContext += `${result.text}\n`;
            knowledgeLayerSources.push(`${result.category}/${result.filename}`);
          });
          knowledgeLayerContext += "\n=== END KNOWLEDGE LAYER ===\n";
          knowledgeLayerContext += "\nIMPORTANT: The above text was extracted from official India Post PDFs uploaded to DAK 360. Use this as primary source material. Cite the category and filename when answering.";
        }
      }
    } catch (e) {
      // Knowledge layer unavailable — continue without it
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

    // ─── RAG Layer 2: Query backend knowledge memory (DB) ───
    let memoryContext = "";
    let memorySources: string[] = [];
    try {
      const { db } = await import("@/lib/db");
      const keywords = message.toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .split(/\s+/)
        .filter((w) => w.length > 3)
        .slice(0, 5);

      if (keywords.length > 0) {
        const conditions = keywords.flatMap((kw) => [
          { content: { contains: kw } },
          { topic: { contains: kw } },
          { summary: { contains: kw } },
        ]);

        const memoryResults = await db.knowledgeMemory.findMany({
          where: { OR: conditions },
          take: 3,
          orderBy: { createdAt: "desc" },
          select: { manual: true, chapter: true, topic: true, content: true, summary: true, ruleNumber: true },
        });

        if (memoryResults.length > 0) {
          memoryContext = "\n\n=== RETRIEVED FROM BACKEND KNOWLEDGE MEMORY ===\n";
          memoryResults.forEach((r, i) => {
            const excerpt = r.content.substring(0, 500);
            memoryContext += `\n[Source ${i + 1}: ${r.manual} — ${r.topic}]\n${excerpt}...\n`;
            memorySources.push(`${r.manual} — ${r.topic}${r.ruleNumber ? ` (${r.ruleNumber})` : ""}`);
          });
          memoryContext += "=== END KNOWLEDGE MEMORY ===\n";
        }
      }
    } catch (e) {
      console.log("[DAK Tutor] Knowledge memory not available, using Exam Knowledge Bank + system prompt only");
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

	const allSources = [...knowledgeLayerSources, ...knowledgeBankSources, ...memorySources, ...externalApiSources, ...liveWebSources];
	const sourceModes: string[] = [];
	if (knowledgeLayerContext || memoryContext) sourceModes.push("Academy / Manual");
	if (knowledgeBankContext) sourceModes.push("PYQ / Study Note");
	if (officialLiveWebHits > 0) sourceModes.push("Official live source");
	else if (liveWebSources.length > 0) sourceModes.push("Live web source");
	if (externalApiContext) sourceModes.push("Lookup API");

    const roleContext = `Current user role: ${role}. Tailor response depth accordingly — ASPIRANT needs exam-focused with PYQ examples and mnemonics, EMPLOYEE needs operational with rule numbers, TRAINER needs pedagogical with teaching approaches, ADMINISTRATOR needs governance-focused, KNOWLEDGE_MANAGER needs curatorial focus.`;

    const systemContent = SYSTEM_PROMPT + "\n\n" + roleContext +
      (knowledgeLayerContext ? `\n\nYou have access to the following retrieved context from the DAK 360 Knowledge Layer (text extracted from official uploaded India Post PDFs — manuals, guides, circulars, exam papers). THIS IS YOUR HIGHEST PRIORITY SOURCE — cite the category and filename:${knowledgeLayerContext}` : "") +
      (knowledgeBankContext ? `\n\nYou also have context from the DAK 360 Exam Knowledge Bank (PYQs + Study Notes verified against PO Guide, Postal Manuals). Cite PYQ IDs and Study Note IDs when relevant:${knowledgeBankContext}` : "") +
      (memoryContext ? `\n\nAdditional backend knowledge memory (use as supplementary context):${memoryContext}` : "") +
      (externalApiContext ? `\n\nYou also have LIVE EXTERNAL API RESULTS — real-time data fetched from free public APIs. Use this for: pincode/post office lookups (India Post API), weather (Open-Meteo), Indian public holidays (Nager.Date), and IFSC bank code lookup (Razorpay). Present this data directly to the user in a clean format:${externalApiContext}` : "") +
	  (liveWebContext ? `\n\nYou also have LIVE WEB SEARCH RESULTS — real-time data from the internet about India Post. Use this only as a current-information lead and cite URLs. When the user asks for an official update, use a first-party India Post / Government URL; otherwise state that a result is live-web information, not officially verified:${liveWebContext}` : "") +
      (allSources.length > 0 ? `\n\nAVAILABLE SOURCES for citation: ${allSources.join(" | ")}` : "");

    const messages: ChatMessage[] = [
      { role: "system", content: systemContent },
      ...history.slice(-10).map((h: { role: string; content: string }) => ({
        role: h.role as ChatMessage["role"],
        content: h.content,
      })),
      { role: "user", content: message },
    ];

    // ─── Three-layer AI fallback ────────────────────────────────────────
    //   Layer 1: ZAI SDK (GLM-4) — primary
    //   Layer 2: OpenRouter free tier (Llama 3.1 8B) — secondary, works on Vercel
    //   Layer 3: knowledge-layer / exam-bank fallback — no external AI needed
    // ────────────────────────────────────────────────────────────────────
    const aiResult = await chatWithFallback(messages, { temperature: 0.4, max_tokens: 1200 });
    let reply = aiResult.text;
    let aiProvider = aiResult.provider;

    // ─── Layer 3: Knowledge layer / exam bank fallback (no external AI) ──
    if (!reply) {
      console.log("[DAK AI] All AI APIs failed — generating knowledge-layer response");
      aiProvider = "none";

      if (knowledgeLayerContext) {
        const chunks = knowledgeLayerContext.split("[Source");
        reply = "Based on the DAK 360 Knowledge Layer (extracted from official India Post documents):\n\n";
        if (chunks.length > 1) {
          reply += chunks[1].split("]")[1]?.trim().substring(0, 1000) || "";
        }
        reply += "\n\nSource: India Post official manuals/guides (uploaded to DAK 360 knowledge layer)\n\n";
        reply += "Note: The AI processing backend is temporarily unavailable. This response is based on knowledge layer retrieval only. For more detailed analysis, please try again shortly.";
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
        reply = "I'm having trouble connecting to my AI backend right now. Please try again in a moment. Meanwhile, explore the Digital Postal Academy or Knowledge Engine sections.";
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
    });
  } catch (error) {
    console.error("[DAK Tutor API] Error:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch response from AI assistant.",
        reply:
          "I'm having trouble connecting to my AI backend right now. Please try again in a moment. Meanwhile, explore the Digital Postal Academy or Knowledge Engine sections.",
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
