"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Paperclip,
  Send,
  ShieldCheck,
  User,
  Sparkles,
  ArrowLeft,
  RotateCcw,
} from "lucide-react";
import { type UserRole } from "@/data/dakOSData";
import { searchKnowledgeBase } from "@/data/examKnowledgeBank";
import { getStoredName } from "@/lib/nameGuard";

interface Props {
  role: UserRole;
  onXpEarn?: (amount: number, reason?: string) => void;
  onClose?: () => void;
  initialQuestion?: string;
}

interface Message {
  role: "user" | "assistant";
  content: string;
  ts: number;
  actionType?: string;
  aiProvider?: "zai" | "gemini" | "groq" | "openrouter" | "none";
  knowledgeBankHits?: { notes: number; pyqs: number };
  liveWebHits?: number;
  externalApiHits?: number;
  sources?: SourceRef[];
}

interface SourceRef {
  n: number;
  title: string;
  url: string | null;
  authority: string | null;
  sourceType: string;
  issuedOn: string | null;
  retrievedAt: string | null;
}

const SOURCE_TYPE_LABEL: Record<string, string> = {
  "official-page": "indiapost.gov.in",
  "official-circular": "Official order",
  "verified-data": "Verified rate book",
  "academy-notes": "Academy notes",
  "official-manual": "Official manual",
  uploaded: "Official document",
};

function formatSourceDate(s: SourceRef): string | null {
  const d = s.issuedOn ?? s.retrievedAt;
  if (!d) return null;
  const label = s.issuedOn ? "Issued" : "Checked";
  return `${label} ${new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}`;
}

const QUICK_PROMPTS = [
  {
    label: "Speed Post tariff",
    query: "What are the domestic Speed Post tariffs, weight slabs and delivery norms?",
  },
  {
    label: "PLI schemes",
    query: "Explain Postal Life Insurance (PLI and RPLI) schemes, eligibility and bonus rates.",
  },
  {
    label: "Postal rules",
    query: "What are the important India Post statutory rules from PO Guide Part I?",
  },
  {
    label: "Find post office",
    query: "How do I find a post office PIN code and verify delivery office status?",
  },
];

export default function DakAssistant({
  role,
  onClose,
  initialQuestion,
}: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [userName, setUserName] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const stored = getStoredName();
    if (stored) {
      setUserName(stored.split(" ")[0]);
    }
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async (text: string) => {
    const q = text.trim();
    if (!q || loading) return;
    const userMsg: Message = { role: "user", content: q, ts: Date.now() };
    setMessages((current) => [...current, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const history = messages
        .slice(-8)
        .map(({ role: messageRole, content }) => ({
          role: messageRole,
          content,
        }));

      let aiStyle = "balanced";
      try {
        const saved = localStorage.getItem("dakos-ai-style");
        if (
          saved === "brief" ||
          saved === "balanced" ||
          saved === "detailed" ||
          saved === "exam"
        ) {
          aiStyle = saved;
        }
      } catch {
        /* private mode */
      }

      const response = await fetch("/api/study-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: q, history, role, style: aiStyle }),
      });
      const data = await response.json();
      if (!response.ok || !data.reply) {
        throw new Error(data.error || "No assistant reply");
      }
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: data.reply,
          ts: Date.now(),
          actionType: data.actionType || "general",
          aiProvider: data.aiProvider,
          knowledgeBankHits: data.knowledgeBankHits,
          liveWebHits: data.liveWebHits,
          externalApiHits: data.externalApiHits,
          sources: Array.isArray(data.sources) ? data.sources : undefined,
        },
      ]);
    } catch (error) {
      console.error("DAK AI request failed, checking on-device bank:", error);
      const { notes, pyqs } = searchKnowledgeBase(q);
      let reply: string;
      if (notes.length > 0) {
        const note = notes[0];
        reply = `**${note.topic}** — from on-device knowledge bank\n\n`;
        reply += note.keyPoints
          .slice(0, 5)
          .map((point) => `• ${point}`)
          .join("\n");
        if (note.rules.length > 0) {
          reply += `\n\n**${note.rules[0].ruleNumber}** (${note.rules[0].manual}): ${note.rules[0].plainExplanation}`;
        }
        if (note.memoryTrick) reply += `\n\nMemory hook: ${note.memoryTrick}`;
      } else if (pyqs.length > 0) {
        const pyq = pyqs[0];
        reply = `**Related Exam Question — ${pyq.circle} ${pyq.year}, ${pyq.subject}**\n\n${pyq.question}\n\n**Answer: ${pyq.correctOptionLetter}. ${pyq.options[pyq.correctOptionIndex]}**\nWhy: ${pyq.explanation}`;
      } else {
        reply =
          "I am ready to answer any questions about India Post rules, Speed Post tariffs, POSB schemes, PLI/RPLI and postal operations. What would you like to know?";
      }
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: reply,
          ts: Date.now(),
          aiProvider: "none",
          knowledgeBankHits: { notes: notes.length, pyqs: pyqs.length },
        },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const resetChat = () => setMessages([]);

  const seeded = useRef(false);
  useEffect(() => {
    if (initialQuestion && !seeded.current) {
      seeded.current = true;
      void sendMessage(initialQuestion);
    }
  }, [initialQuestion]);

  const renderContent = (content: string) =>
    content.split("\n").map((line, i) => {
      if (!line.trim()) return <div key={i} className="h-2" />;
      return (
        <p key={i} className="leading-relaxed">
          {line.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
            part.startsWith("**") && part.endsWith("**") ? (
              <strong key={j} className="font-bold text-foreground">
                {part.slice(2, -2)}
              </strong>
            ) : (
              <span key={j}>{part}</span>
            )
          )}
        </p>
      );
    });

  return (
    <div className="flex h-[calc(100vh-4rem)] sm:h-[calc(100vh-4.5rem)] max-w-md mx-auto flex-col justify-between overflow-hidden">
      {/* ── Sub-header Navigation (Back button below header) ── */}
      {onClose && (
        <div className="mb-2 flex shrink-0 items-center justify-between border-b border-border/60 pb-2 pt-1 px-1">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-card border border-border text-foreground hover:bg-muted transition-all shadow-2xs"
            aria-label="Back to Dashboard"
            title="Back to Dashboard"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={resetChat}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            title="Clear chat messages"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Clear chat</span>
          </button>
        </div>
      )}

      {/* ── Scrollable Chat Messages Area ── */}
      <div
        ref={scrollRef}
        className="dak-scroll flex-1 space-y-4 overflow-y-auto px-1 py-2 sm:px-2"
      >
        {/* ── Welcome Bubble from DAK AI ── */}
        <div className="flex items-start gap-2.5">
          <span className="grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-xs shrink-0">
            <Bot className="h-5 w-5" />
          </span>
          <div className="max-w-[85%] rounded-2xl rounded-tl-xs border border-violet-100 bg-[#EEF2FF] p-3 text-xs sm:text-sm text-foreground shadow-2xs dark:border-violet-900/60 dark:bg-violet-950/40">
            <p className="font-bold text-foreground">{userName ? `Hello ${userName}!` : "Hello!"} 👋</p>
            <p className="mt-0.5 text-muted-foreground">
              How can I help you today?
            </p>
          </div>
        </div>

        {/* ── Quick Action Suggestion Chips ── */}
        <div className="flex flex-wrap items-center gap-1.5 pl-10 sm:pl-11">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt.label}
              type="button"
              onClick={() => sendMessage(prompt.query)}
              className="rounded-full border border-violet-200/90 bg-[#F3F4FD] px-3 py-1.5 text-xs font-semibold text-violet-950 shadow-2xs hover:bg-violet-100/90 hover:border-violet-300 transition-colors dark:border-violet-800 dark:bg-violet-950/40 dark:text-violet-200"
            >
              {prompt.label}
            </button>
          ))}
        </div>

        {/* ── Center Empty-State Illustration (Shows when no user messages yet) ── */}
        {messages.length === 0 && (
          <div className="my-8 flex flex-col items-center justify-center text-center">
            <div className="relative flex flex-col items-center justify-center">
              {/* Dotted orbital arc */}
              <svg
                width="200"
                height="100"
                viewBox="0 0 200 100"
                fill="none"
                className="absolute -top-3 pointer-events-none"
              >
                <path
                  d="M10 50 C 40 10, 160 10, 190 50 C 175 80, 120 90, 95 65"
                  stroke="#C7D2FE"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                  opacity="0.85"
                />
              </svg>

              {/* Pastel Envelope Illustration */}
              <div className="relative z-10 flex h-18 w-26 sm:h-20 sm:w-28 items-center justify-center rounded-xl bg-gradient-to-br from-[#FFE8DC] via-[#FFDFD0] to-[#FFCFC0] shadow-md border border-[#FFD5C5]">
                {/* Stamp detail */}
                <div className="absolute top-1.5 right-1.5 h-3.5 w-3 rounded-[2px] border border-dashed border-[#F43F5E]/40 bg-[#FFF1F2] flex items-center justify-center">
                  <span className="text-[5px] font-bold text-[#F43F5E]">₹</span>
                </div>
                {/* Envelope fold paths */}
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 112 80"
                  fill="none"
                  className="absolute inset-0"
                >
                  <path
                    d="M0 0 L56 46 L112 0"
                    fill="#FFC9B5"
                    fillOpacity="0.5"
                    stroke="#FFAF94"
                    strokeWidth="1"
                  />
                  <path
                    d="M0 80 L44 38"
                    stroke="#FFAF94"
                    strokeWidth="0.8"
                    opacity="0.6"
                  />
                  <path
                    d="M112 80 L68 38"
                    stroke="#FFAF94"
                    strokeWidth="0.8"
                    opacity="0.6"
                  />
                </svg>
              </div>

              <p className="mt-4 text-xs sm:text-sm font-semibold tracking-tight text-indigo-950/80 dark:text-indigo-200/80">
                Ask anything about India Post...
              </p>
            </div>
          </div>
        )}

        {/* ── Chat Messages ── */}
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16 }}
              className={`flex items-start gap-2.5 ${
                message.role === "user" ? "flex-row-reverse" : ""
              }`}
            >
              <span
                className={`grid h-8 w-8 place-items-center rounded-xl text-white shadow-2xs shrink-0 ${
                  message.role === "user"
                    ? "bg-gradient-to-br from-blue-600 to-indigo-700"
                    : "bg-gradient-to-br from-violet-600 to-indigo-600"
                }`}
              >
                {message.role === "user" ? (
                  <User className="h-4 w-4" />
                ) : (
                  <Bot className="h-4 w-4" />
                )}
              </span>

              <div
                className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed shadow-2xs sm:text-sm ${
                  message.role === "user"
                    ? "rounded-tr-xs bg-gradient-to-br from-violet-600 to-indigo-600 text-white"
                    : "rounded-tl-xs border border-violet-100 bg-white dark:border-border dark:bg-card text-foreground"
                }`}
              >
                {message.role === "assistant" ? (
                  <div className="space-y-1">
                    {renderContent(message.content)}
                    {message.sources && message.sources.length > 0 && (
                      <div className="mt-3 border-t border-border pt-2">
                        <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Sources</p>
                        <ol className="space-y-1">
                          {message.sources.map((src) => {
                            const meta = [SOURCE_TYPE_LABEL[src.sourceType] ?? src.sourceType, formatSourceDate(src)]
                              .filter(Boolean)
                              .join(" · ");
                            const body = (
                              <>
                                <span className="font-bold text-violet-700 dark:text-violet-300">[S{src.n}]</span>{" "}
                                <span className="break-words [overflow-wrap:anywhere]">{src.title}</span>
                                <span className="block text-[10px] text-muted-foreground">{meta}</span>
                              </>
                            );
                            return (
                              <li key={src.n} className="text-[11px] leading-snug">
                                {src.url ? (
                                  <a href={src.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                                    {body}
                                  </a>
                                ) : (
                                  body
                                )}
                              </li>
                            );
                          })}
                        </ol>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap">{message.content}</p>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* ── Loading Thinking Indicator ── */}
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-start gap-2.5"
          >
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-xs shrink-0">
              <Bot className="h-4 w-4" />
            </span>
            <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-xs border border-violet-100 bg-white dark:border-border dark:bg-card px-3.5 py-3 shadow-2xs">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet-600" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet-600 [animation-delay:150ms]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet-600 [animation-delay:300ms]" />
              <span className="ml-1 text-[11px] text-muted-foreground font-medium">
                DAK AI is searching official sources...
              </span>
            </div>
          </motion.div>
        )}
      </div>

      {/* ── Floating Pill Input Bar & Footer ── */}
      <div className="pt-2 pb-1">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="relative flex items-center rounded-full border border-violet-200/90 bg-white/95 px-3 py-1.5 shadow-md backdrop-blur-md dark:border-violet-800/70 dark:bg-card/95"
        >
          {/* Attachment Paperclip Button */}
          <button
            type="button"
            onClick={() => {
              if (messages.length > 0) resetChat();
              else inputRef.current?.focus();
            }}
            className="p-1 text-muted-foreground hover:text-violet-600 transition-colors shrink-0"
            title={messages.length > 0 ? "Clear chat" : "Attach reference"}
            aria-label="Attachment / Chat option"
          >
            {messages.length > 0 ? (
              <RotateCcw className="h-4 w-4 text-violet-600" />
            ) : (
              <Paperclip className="h-4 w-4 text-muted-foreground" />
            )}
          </button>

          {/* Text input */}
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question..."
            disabled={loading}
            aria-label="Type your question"
            className="min-w-0 flex-1 bg-transparent px-2.5 text-xs sm:text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />

          {/* Purple circular send button */}
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-2xs hover:opacity-95 disabled:opacity-40 transition-all shrink-0"
            title="Send question"
            aria-label="Send question"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>

        {/* Powered by DAK AI */}
        <div className="flex items-center justify-center gap-1 pt-1.5 text-[10px] sm:text-[11px] font-semibold text-muted-foreground">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>Powered by DAK AI</span>
        </div>
      </div>
    </div>
  );
}
