"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, Sparkles, Loader2, User, MessageSquare, RefreshCw } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

interface Props {
  onXpEarn: (amount: number, reason?: string) => void;
}

interface Message {
  role: "user" | "assistant";
  content: string;
  ts: number;
}

const SUGGESTED_QUESTIONS = [
  "Explain the procedure for booking a registered letter",
  "What is the difference between POSB and IPPB?",
  "Syllabus breakdown for IP Paper I",
  "What is DARPAN and its impact on rural postal services?",
  "How to claim compensation for lost registered article?",
  "Best study strategy for PA/SA reasoning section",
  "Explain MNOP and its objectives",
  "What are the small savings schemes operated by India Post?",
];

export default function StudyAssistant({ onXpEarn }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Namaste! 🙏 I am **DAK Mitra**, your AI study companion for India Post exams. I can help you with:\n\n• Postal manuals & rules (PO Guide, Volumes V-VIII)\n• Exam syllabus, pattern & preparation strategy\n• IT Modernization (CSI, DARPAN, IPPB)\n• PLI/RPLI, POSB schemes, financial procedures\n• Previous year questions and concepts\n\nAsk me anything — from GDS-MTS basics to ASP-level administration!",
      ts: Date.now(),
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
        body: JSON.stringify({
          message: text,
          history,
        }),
      });

      const data = await res.json();
      const reply = data.reply || "I'm sorry, I couldn't process that. Please try again.";

      setMessages((m) => [
        ...m,
        { role: "assistant", content: reply, ts: Date.now() },
      ]);
      onXpEarn(8, "Asked the AI mentor a question");
    } catch (error) {
      console.error("Chat error:", error);
      toast({
        title: "Connection issue",
        description: "Could not reach the AI assistant. Please try again.",
        variant: "destructive",
      });
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content:
            "I'm having trouble connecting to my AI backend right now. Please try again in a moment. Meanwhile, you can browse the manuals and mock tests sections.",
          ts: Date.now(),
        },
      ]);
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
        content: "Chat cleared. How can I help you with your postal exam preparation today?",
        ts: Date.now(),
      },
    ]);
  };

  // Simple markdown-like rendering for **bold** and bullet points
  const renderContent = (content: string) => {
    return content.split("\n").map((line, i) => {
      if (line.trim() === "") return <div key={i} className="h-2" />;
      // Bold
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
      <header className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
            <Bot className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight">DAK Mitra AI</h1>
              <Badge className="bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-300">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500 mr-1 animate-pulse" />
                Online
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              Your 24×7 AI mentor for all India Post departmental exam queries.
            </p>
          </div>
          <Button variant="outline" size="icon" onClick={resetChat} title="Reset chat">
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </header>

      <Card className="overflow-hidden flex flex-col h-[60vh] min-h-[400px]">
        {/* Chat header */}
        <div className="border-b border-border p-3 bg-muted/30 flex items-center gap-2">
          <div className="h-8 w-8 rounded-full dak-gradient flex items-center justify-center">
            <Bot className="h-4 w-4 text-white" />
          </div>
          <div className="flex-1">
            <div className="font-semibold text-sm">DAK Mitra</div>
            <div className="text-xs text-muted-foreground">Postal exam expert · Powered by Z.ai</div>
          </div>
          <MessageSquare className="h-4 w-4 text-muted-foreground" />
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto dak-scroll p-4 space-y-4 bg-gradient-to-b from-background to-muted/20">
          <AnimatePresence initial={false}>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div
                  className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    msg.role === "user"
                      ? "bg-blue-100 dark:bg-blue-950/40"
                      : "dak-gradient"
                  }`}
                >
                  {msg.role === "user" ? (
                    <User className="h-4 w-4 text-blue-600 dark:text-blue-300" />
                  ) : (
                    <Bot className="h-4 w-4 text-white" />
                  )}
                </div>
                <div
                  className={`max-w-[85%] rounded-2xl p-3 text-sm ${
                    msg.role === "user"
                      ? "bg-blue-500 text-white rounded-tr-sm"
                      : "bg-card border border-border rounded-tl-sm"
                  }`}
                >
                  {msg.role === "assistant" ? renderContent(msg.content) : msg.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
              <div className="h-8 w-8 rounded-full dak-gradient flex items-center justify-center flex-shrink-0">
                <Bot className="h-4 w-4 text-white" />
              </div>
              <div className="bg-card border border-border rounded-2xl rounded-tl-sm p-4 flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                <span className="text-sm text-muted-foreground">DAK Mitra is thinking...</span>
              </div>
            </motion.div>
          )}
        </div>

        {/* Suggested questions */}
        {messages.length <= 1 && (
          <div className="p-3 border-t border-border bg-muted/20">
            <div className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1">
              <Sparkles className="h-3 w-3" /> Suggested questions
            </div>
            <div className="flex gap-2 overflow-x-auto dak-scroll pb-1">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="flex-shrink-0 px-3 py-1.5 text-xs rounded-full bg-card border border-border hover:border-primary hover:bg-primary/5 transition-colors whitespace-nowrap"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <form onSubmit={handleSubmit} className="border-t border-border p-3 flex gap-2 bg-card">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about postal exams, manuals, syllabus..."
            disabled={loading}
            className="flex-1 px-4 py-2.5 rounded-full bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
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

      <Card className="p-4 bg-muted/30 border-dashed">
        <div className="flex items-start gap-3 text-xs text-muted-foreground">
          <Sparkles className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
          <p>
            <strong className="text-foreground">Disclaimer:</strong> DAK Mitra provides general
            study guidance based on standard postal manuals. Always verify specific rules with
            official Department of Posts publications. Responses may occasionally be approximate.
          </p>
        </div>
      </Card>
    </div>
  );
}
