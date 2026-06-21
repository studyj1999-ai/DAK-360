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
    icon: FileStack,
    label: "Circular Lookup",
    prompt: "Show latest SB Orders and summarize what changed in interest rates",
    color: "from-orange-500 to-amber-500",
    type: "circular",
  },
  {
    icon: GraduationCap,
    label: "Generate Mock Test",
    prompt: "Generate 5 MCQs on PO Guide Part I registration procedures with explanations",
    color: "from-amber-500 to-yellow-500",
    type: "exam",
  },
  {
    icon: Brain,
    label: "Study Plan",
    prompt: "Create a 30-day study plan for Inspector of Posts (IP) exam covering both papers",
    color: "from-rose-500 to-red-500",
    type: "learning",
  },
  {
    icon: BookOpen,
    label: "Procedure Help",
    prompt: "Explain the RD closure process step by step with required documents",
    color: "from-yellow-500 to-orange-500",
    type: "procedure",
  },
  {
    icon: Quote,
    label: "Scheme Compare",
    prompt: "Compare POSB vs IPPB — features, interest rates, regulatory framework",
    color: "from-red-500 to-rose-500",
    type: "search",
  },
];

export default function DakAssistant({ role, onXpEarn }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `**Namaste! 🙏 I am DAK Mitra** — the central intelligence of DAK OS.

I serve all **5 user roles**: Aspirant, Employee, Trainer, Administrator, Knowledge Manager. Currently you're in **${role}** mode.

**What I can do:**
• 🔍 Search postal rules & manuals (with source citations)
• 📚 Explain circulars & detect changes
• 🎓 Generate mock tests & PYQ-style questions
• 🧠 Build personalized study plans
• 📋 Guide you through procedures step-by-step
• 🧮 Calculate scheme maturities & PLI premiums

**Try asking:**
- "Explain Rule 38"
- "Generate mock test on parcels"
- "What changed in SB Order 17/2025?"
- "Create 30-day IP exam study plan"

Every answer is traceable to its source. Let's begin!`,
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

      setMessages((m) => [
        ...m,
        { role: "assistant", content: reply, ts: Date.now(), actionType },
      ]);
      onXpEarn(10, `DAK Mitra query · ${actionType} action`);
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
        content: "Chat cleared. How can I help with your postal work or exam prep today?",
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
    <div className="space-y-4">
      {/* Header */}
      <header className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
            <Bot className="h-6 w-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl md:text-2xl font-bold tracking-tight">DAK Assistant</h1>
              <Badge variant="outline" className="text-[10px] py-0">SYSTEM 1</Badge>
              <Badge className="bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-300 text-[10px] py-0">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500 mr-1 animate-pulse" /> Online
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              One interface. One search box. Total postal intelligence.
            </p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={resetChat} className="h-8">
          <RefreshCw className="h-3.5 w-3.5 mr-1" /> Reset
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

      {/* Chat Interface */}
      <Card className="flex flex-col h-[55vh] min-h-[380px] overflow-hidden">
        {/* Header strip */}
        <div className="border-b border-border p-3 bg-muted/30 flex items-center gap-2">
          <div className="h-8 w-8 rounded-full dak-gradient flex items-center justify-center flex-shrink-0">
            <Bot className="h-4 w-4 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-sm">DAK Mitra</div>
            <div className="text-[10px] text-muted-foreground">
              Powered by Z.ai · RAG-enabled · Source-cited
            </div>
          </div>
          <Badge variant="outline" className="text-[10px]">
            {role} mode
          </Badge>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto dak-scroll p-3 space-y-3 bg-gradient-to-b from-background to-muted/20">
          <AnimatePresence initial={false}>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div
                  className={`h-7 w-7 rounded-full flex items-center justify-center flex-shrink-0 ${
                    msg.role === "user" ? "bg-blue-100 dark:bg-blue-950/40" : "dak-gradient"
                  }`}
                >
                  {msg.role === "user" ? (
                    <User className="h-3.5 w-3.5 text-blue-600 dark:text-blue-300" />
                  ) : (
                    <Bot className="h-3.5 w-3.5 text-white" />
                  )}
                </div>
                <div className={`max-w-[85%] rounded-2xl p-2.5 text-sm ${
                  msg.role === "user"
                    ? "bg-blue-500 text-white rounded-tr-sm"
                    : "bg-card border border-border rounded-tl-sm"
                }`}>
                  {msg.role === "assistant" ? (
                    <>
                      {renderContent(msg.content)}
                      {msg.actionType && msg.actionType !== "general" && (
                        <div className="mt-2 pt-2 border-t border-border/50 flex items-center gap-1.5">
                          <Sparkles className="h-3 w-3 text-primary" />
                          <span className="text-[10px] text-muted-foreground uppercase tracking-wide">
                            Action: {msg.actionType}
                          </span>
                        </div>
                      )}
                    </>
                  ) : msg.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2.5">
              <div className="h-7 w-7 rounded-full dak-gradient flex items-center justify-center flex-shrink-0">
                <Bot className="h-3.5 w-3.5 text-white" />
              </div>
              <div className="bg-card border border-border rounded-2xl rounded-tl-sm p-3 flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                <span className="text-xs text-muted-foreground">DAK Mitra is thinking...</span>
              </div>
            </motion.div>
          )}
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="border-t border-border p-3 flex gap-2 bg-card">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask DAK Mitra anything... (rules, circulars, exams, procedures)"
            disabled={loading}
            className="flex-1 px-3 py-2 rounded-full bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
          />
          <Button
            type="submit"
            size="icon"
            disabled={loading || !input.trim()}
            className="rounded-full h-10 w-10 flex-shrink-0"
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
