"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Send,
  Sparkles,
  Loader2,
  User,
  RefreshCw,
  Zap,
  Search,
  GraduationCap,
  BookOpen,
  MapPin,
  BellRing,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { type UserRole } from "@/data/dakOSData";

interface Props {
  role: UserRole;
  onXpEarn: (amount: number, reason?: string) => void;
}

interface Message {
  role: "user" | "assistant";
  content: string;
  ts: number;
  actionType?: string;
  aiProvider?: "zai" | "openrouter" | "none";
  knowledgeBankHits?: {
    notes: number;
    pyqs: number;
  };
  liveWebHits?: number;
  externalApiHits?: number;
  memorySources?: string[];
  sourceModes?: string[];
}

export const DAK_AI_QUICK_STARTS = [
  {
    icon: Search,
    label: "Ask a postal rule",
    prompt: "Explain the relevant postal rule with the exact available source reference and a short operational example.",
    color: "from-red-500 to-orange-500",
    type: "rule",
  },
  {
    icon: GraduationCap,
    label: "Search Academy / PYQ",
    prompt: "Find the most relevant Academy material or PYQ for my topic. Show its source and explain the answer clearly.",
    color: "from-amber-500 to-yellow-500",
    type: "exam",
  },
  {
    icon: BookOpen,
    label: "Official update",
    prompt: "Find the latest available official India Post update relevant to my question. Link the source and state its date.",
    color: "from-orange-500 to-amber-500",
    type: "official-update",
  },
  {
    icon: MapPin,
    label: "Post Office / PIN",
    prompt: "Help me find a Post Office or PIN. Ask for the six-digit PIN or post office name if it is not in my question.",
    color: "from-blue-500 to-cyan-500",
    type: "lookup",
  },
];

export default function DakAssistant({ role, onXpEarn }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `**Namaste! I am DAK AI — Postal Intelligence & Exam Tutor.**

I help with Academy and manual references, PYQs, current official India Post updates, and Post Office / PIN lookups.

**How answers are labelled:**
- **Academy / Manual** for stored source material
- **PYQ / Study Note** for exam-bank material
- **Official live source** when a current source link is retrieved
- **Lookup API** for post-office, PIN, weather, holiday or IFSC lookups

I do not treat old manuals, generic insurance formulas or legacy rate tables as current operational facts. Currently in **${role}** mode.`,
      ts: Date.now(),
      actionType: "general",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    const userMsg: Message = { role: "user", content: text, ts: Date.now() };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const history = messages.slice(-8).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("/api/study-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history, role }),
      });

      const data = await res.json();
      const reply = data.reply || "I couldn't process that. Please try again.";
      const actionType = data.actionType || "general";
      const aiProvider = data.aiProvider as Message["aiProvider"];
      const knowledgeBankHits = data.knowledgeBankHits;
      const liveWebHits = data.liveWebHits as number | undefined;
      const externalApiHits = data.externalApiHits as number | undefined;
	      const memorySources = data.memorySources;
	      const sourceModes = data.sourceModes as string[] | undefined;

      setMessages((m) => [
        ...m,
	        { role: "assistant", content: reply, ts: Date.now(), actionType, aiProvider, knowledgeBankHits, liveWebHits, externalApiHits, memorySources, sourceModes },
      ]);
      // XP reward removed
    } catch (error) {
      console.error("Chat error:", error);
      toast({
        title: "Connection issue",
        description: "Could not reach the AI backend.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const resetChat = () => {
    setMessages([
      {
        role: "assistant",
        content: "Chat cleared. Ask me anything about postal exams, rules, or PYQs — every answer will be source-cited.",
        ts: Date.now(),
        actionType: "general",
      },
    ]);
  };

  const renderContent = (content: string) => {
    return content.split("\n").map((line, i) => {
      if (line.trim() === "") return <div key={i} className="h-2" />;
      const parts = line.split(/(\*\*[^*]+\*\*)/g);
      const rendered = parts.map((part, j) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={j} className="font-semibold text-primary">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <span key={j}>{part}</span>;
      });
      return (
        <div key={i} className="leading-relaxed">
          {rendered}
        </div>
      );
    });
  };

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)]">
      {/* Header — single, compact */}
      <header className="flex items-center justify-between gap-2 px-1 py-2 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="h-8 w-8 rounded-lg dak-gradient flex items-center justify-center shadow-md">
              <Bot className="h-4 w-4 text-white" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-card" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-sm font-bold">DAK AI</h1>
              <span className="text-[9px] bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-300 px-1.5 py-0.5 rounded-full font-medium">
                Online
              </span>
            </div>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={resetChat} className="h-7 text-[11px] text-muted-foreground">
          <RefreshCw className="h-3 w-3 mr-1" /> New
        </Button>
      </header>

      {/* Quick Actions — only show before conversation starts, fade away when user types */}
      <AnimatePresence>
        {messages.length <= 1 && !input && (
          <motion.div
            initial={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0, overflow: "hidden" }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-1.5 flex-wrap px-1 pb-2 flex-shrink-0"
          >
            <span className="text-[10px] text-muted-foreground font-medium mr-1">Try:</span>
            {DAK_AI_QUICK_STARTS.map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.label}
                  onClick={() => sendMessage(card.prompt)}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-muted/50 hover:bg-primary/10 hover:text-primary text-[10px] font-medium transition-colors border border-border"
                >
                  <Icon className="h-2.5 w-2.5" />
                  {card.label}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Messages — full screen chat area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto dak-scroll px-1 py-2 space-y-3 min-h-0">
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div className={`h-7 w-7 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${msg.role === "user" ? "bg-blue-500" : "dak-gradient"}`}>
                {msg.role === "user" ? <User className="h-3.5 w-3.5 text-white" /> : <Bot className="h-3.5 w-3.5 text-white" />}
              </div>
              <div className={`max-w-[80%] rounded-2xl p-3 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-blue-500 text-white rounded-tr-md"
                  : "bg-muted/50 border border-border rounded-tl-md"
              }`}>
                {msg.role === "assistant" ? (
                  <>
                    {renderContent(msg.content)}
                    {msg.actionType && msg.actionType !== "general" && (
                      <div className="mt-2 pt-2 border-t border-border/50 flex items-center gap-1.5 flex-wrap">
                        <span className="inline-flex items-center gap-1 text-[9px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-full font-medium">
                          <Sparkles className="h-2.5 w-2.5" /> {msg.actionType}
                        </span>
                        {msg.knowledgeBankHits && (msg.knowledgeBankHits.notes > 0 || msg.knowledgeBankHits.pyqs > 0) && (
                          <span className="text-[9px] bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-300 px-1.5 py-0.5 rounded-full">
                            KB: {msg.knowledgeBankHits.notes} notes · {msg.knowledgeBankHits.pyqs} PYQs
                          </span>
                        )}
                        {msg.liveWebHits && msg.liveWebHits > 0 && (
                          <span className="text-[9px] bg-blue-100 text-blue-700 dark:bg-blue-950/30 dark:text-blue-300 px-1.5 py-0.5 rounded-full font-medium" title="Live web search results used">
                            🌐 {msg.liveWebHits} live web
                          </span>
                        )}
                        {msg.externalApiHits && msg.externalApiHits > 0 && (
                          <span className="text-[9px] bg-purple-100 text-purple-700 dark:bg-purple-950/30 dark:text-purple-300 px-1.5 py-0.5 rounded-full font-medium" title="Live external API data (pincode/weather/holiday/IFSC)">
                            🔌 {msg.externalApiHits} live API
                          </span>
                        )}
                        {msg.aiProvider && msg.aiProvider !== "none" && (
                          <span className="text-[9px] bg-emerald-100 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300 px-1.5 py-0.5 rounded-full font-medium uppercase tracking-wide" title="AI provider that produced this reply">
                            {msg.aiProvider === "zai" ? "GLM-4" : msg.aiProvider === "openrouter" ? "Llama 3.1" : msg.aiProvider}
                          </span>
                        )}
                      </div>
                    )}
	                    {msg.memorySources && msg.memorySources.length > 0 && (
	                      <div className="mt-2 flex items-center gap-1 flex-wrap">
	                        <span className="text-[9px] text-muted-foreground font-semibold">Source mode:</span>
	                        {(msg.sourceModes || ["Retrieved source"]).map((mode) => (
	                          <span key={mode} className="text-[8px] bg-primary/10 text-primary border border-primary/15 px-1.5 py-0.5 rounded-full">{mode}</span>
	                        ))}
	                      </div>
	                    )}
	                    {msg.memorySources && msg.memorySources.length > 0 && (
	                      <div className="mt-2 flex items-center gap-1 flex-wrap">
                        <span className="text-[9px] text-muted-foreground font-semibold">Source records:</span>
                        {msg.memorySources.slice(0, 4).map((src, i) => (
                          <span key={i} className="text-[8px] bg-muted border border-border px-1.5 py-0.5 rounded-full truncate max-w-[180px]">{src}</span>
                        ))}
                      </div>
                    )}
                  </>
                ) : msg.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2">
            <div className="h-7 w-7 rounded-full dak-gradient flex items-center justify-center flex-shrink-0 shadow-sm">
              <Bot className="h-3.5 w-3.5 text-white" />
            </div>
            <div className="bg-muted/50 border border-border rounded-2xl rounded-tl-md p-3 flex items-center gap-2">
              <div className="flex gap-1">
                <span className="h-2 w-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="h-2 w-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="h-2 w-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Input — fixed at bottom, always visible */}
      <form onSubmit={handleSubmit} className="flex gap-2 p-2 bg-card border-t border-border flex-shrink-0">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about Academy, rules, PYQs, updates or Post Office lookup..."
          disabled={loading}
          className="flex-1 px-4 py-2.5 rounded-xl bg-muted/40 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-background disabled:opacity-50 transition-all"
        />
        <Button
          type="submit"
          size="icon"
          disabled={loading || !input.trim()}
          className="rounded-xl h-10 w-10 flex-shrink-0 dak-gradient shadow-md"
        >
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}
