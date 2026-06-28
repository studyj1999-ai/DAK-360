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
  FileStack,
  Brain,
  BookOpen,
  Quote,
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
  knowledgeBankHits?: {
    notes: number;
    pyqs: number;
  };
  memorySources?: string[];
}

const ACTION_CARDS = [
  {
    icon: Search,
    label: "Rule Search",
    prompt: "Explain Rule 38 — transfer of officials on own request",
    color: "from-red-500 to-orange-500",
    type: "rule",
  },
  {
    icon: GraduationCap,
    label: "Generate Mock Test",
    prompt: "Generate a mock test of 10 MCQs from the PYQ bank on Postal Manual Vol VII and RMS operations. Provide questions first, then an answer key with explanations and source citations.",
    color: "from-amber-500 to-yellow-500",
    type: "exam",
  },
  {
    icon: BookOpen,
    label: "Define: Transit Bag",
    prompt: "What is a Transit Bag? Define it with source, give a real postal example, and tell me if it appeared in any 2025 PYQs.",
    color: "from-orange-500 to-amber-500",
    type: "definition",
  },
  {
    icon: Quote,
    label: "PYQ Lookup",
    prompt: "Show me Telangana 2025 Q44 — question, options, correct answer, explanation, and source citation.",
    color: "from-rose-500 to-red-500",
    type: "exam",
  },
  {
    icon: Brain,
    label: "Arithmetic Help",
    prompt: "Solve this PYQ step-by-step: The cost price of 20 articles is the same as the selling price of x articles. If the profit is 25%, find x. Show the full formula and calculation.",
    color: "from-yellow-500 to-orange-500",
    type: "arithmetic",
  },
  {
    icon: FileStack,
    label: "Study Plan",
    prompt: "Create a 30-day study plan for the Postman/Mail Guard exam covering Paper I (PO Guide, Vol V, Vol VII) and Paper II (postal operations). Include daily topics and high-yield PYQ topics.",
    color: "from-red-500 to-rose-500",
    type: "learning",
  },
];

export default function DakAssistant({ role, onXpEarn }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `**Namaste! I am the DAK OS Postal Intelligence Engine & Exam Tutor** — your strict source-adherent AI assistant for India Post MTS, Postman, Mail Guard, PA/SA, IP, and PS Group B exams.

**My Knowledge Base:**
- PO Guide Part I (verified clause numbers)
- Postal Manual Vol II, V, VI Part III, VII (verified rule numbers)
- 95 PYQs from Telangana, West Bengal, Delhi, Maharashtra, Kerala, Odisha, AP 2025 exams
- 34 study notes mapping syllabus topics to rules and PYQ examples

**How I answer:**
- Strict source adherence — I never invent rule numbers or dates
- Every answer cites its source (manual + rule, or PYQ ID + circle/year)
- I explain the **why**, not just the answer letter
- For arithmetic, I show full step-by-step working
- For contested PYQs, I show both the official key and the correct answer

**Try asking:**
- "What is a Transit Bag?"
- "Generate a mock test of 10 MCQs on RMS operations"
- "Telangana 2025 Q44" (PYQ lookup)
- "Profit and loss: CP of 20 = SP of x at 25% profit, find x"

Currently in **${role}** mode. Let's begin!`,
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
      const knowledgeBankHits = data.knowledgeBankHits;
      const memorySources = data.memorySources;

      setMessages((m) => [
        ...m,
        { role: "assistant", content: reply, ts: Date.now(), actionType, knowledgeBankHits, memorySources },
      ]);
      onXpEarn(10, `DAK Tutor query · ${actionType} action`);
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
    <div className="space-y-3">
      {/* Header — premium compact */}
      <header className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <div className="h-9 w-9 rounded-xl dak-gradient flex items-center justify-center shadow-md">
              <Bot className="h-4.5 w-4.5 text-white" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-green-500 ring-2 ring-card" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-base font-bold tracking-tight">DAK AI</h1>
              <span className="text-[9px] bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-300 px-1.5 py-0.5 rounded-full font-medium flex items-center gap-0.5">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" /> Online
              </span>
            </div>
            <p className="text-[10px] text-muted-foreground">
              GLM-4 · Knowledge Layer · Source-cited answers
            </p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={resetChat} className="h-7 text-xs text-muted-foreground hover:text-foreground">
          <RefreshCw className="h-3 w-3 mr-1" /> New Chat
        </Button>
      </header>

      {/* Action Cards (when chat is fresh) */}
      {messages.length <= 1 && (
        <div>
          <h3 className="text-xs uppercase font-bold text-muted-foreground mb-2 flex items-center gap-1.5">
            <Zap className="h-3 w-3 text-primary" /> Quick Actions
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {ACTION_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.label}
                  onClick={() => sendMessage(card.prompt)}
                  className="group text-left"
                >
                  <Card className="p-3 h-full dak-card-hover border-border hover:border-primary/40">
                    <div className={`h-8 w-8 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center mb-2`}>
                      <Icon className="h-4 w-4 text-white" />
                    </div>
                    <div className="font-bold text-xs">{card.label}</div>
                    <div className="text-[10px] text-muted-foreground mt-1 line-clamp-2">{card.prompt}</div>
                  </Card>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Chat Interface — modern design */}
      <Card className="dak-glass flex flex-col h-[60vh] min-h-[400px] overflow-hidden rounded-xl">
        {/* Header strip — premium */}
        <div className="border-b border-border p-3 bg-gradient-to-r from-primary/5 to-transparent flex items-center gap-2.5">
          <div className="relative">
            <div className="h-9 w-9 rounded-full dak-gradient flex items-center justify-center flex-shrink-0 shadow-md">
              <Bot className="h-4 w-4 text-white" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-green-500 ring-2 ring-card" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-bold text-sm flex items-center gap-1.5">
              DAK AI
              <Badge className="bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-300 text-[8px] py-0 px-1">
                Online
              </Badge>
            </div>
            <div className="text-[10px] text-muted-foreground">
              GLM-4 · Knowledge Layer · 62 docs indexed
            </div>
          </div>
          <Badge variant="outline" className="text-[9px] py-0.5">
            {role}
          </Badge>
        </div>

        {/* Messages — modern chat bubbles */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto dak-scroll p-3 space-y-3">
          <AnimatePresence initial={false}>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.2 }}
                className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div
                  className={`h-7 w-7 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${
                    msg.role === "user" ? "bg-blue-500" : "dak-gradient"
                  }`}
                >
                  {msg.role === "user" ? (
                    <User className="h-3.5 w-3.5 text-white" />
                  ) : (
                    <Bot className="h-3.5 w-3.5 text-white" />
                  )}
                </div>
                <div className={`max-w-[80%] rounded-2xl p-3 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-blue-500 text-white rounded-tr-md shadow-sm"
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
                        </div>
                      )}
                      {msg.memorySources && msg.memorySources.length > 0 && (
                        <div className="mt-2 flex items-center gap-1 flex-wrap">
                          <span className="text-[9px] text-muted-foreground font-semibold">Sources:</span>
                          {msg.memorySources.slice(0, 4).map((src, i) => (
                            <span key={i} className="text-[8px] bg-muted border border-border px-1.5 py-0.5 rounded-full truncate max-w-[180px]">
                              {src}
                            </span>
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

        {/* Input — modern with gradient border */}
        <form onSubmit={handleSubmit} className="border-t border-border p-3 flex gap-2 bg-card">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask DAK AI anything... (rules, circulars, exams, procedures)"
            disabled={loading}
            className="flex-1 px-4 py-2.5 rounded-xl bg-muted/40 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-background disabled:opacity-50 transition-all"
          />
          <Button
            type="submit"
            size="icon"
            disabled={loading || !input.trim()}
            className="rounded-xl h-10 w-10 flex-shrink-0 dak-gradient shadow-md dak-glow-primary"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </Card>

      <Card className="p-3 bg-muted/30 border-dashed">
        <div className="flex items-start gap-2 text-xs text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 mt-0.5 text-primary flex-shrink-0" />
          <p>
            <strong className="text-foreground">Source attribution:</strong> DAK Mitra cites sources
            (PO Guide sections, Manual volumes, Circular numbers). Always verify critical operational
            decisions with the latest official DoP publications. AI responses may occasionally be
            approximate.
          </p>
        </div>
      </Card>
    </div>
  );
}
