/* 🔒 DESIGN LOCK (4 Nov 2026, owner instruction): this UI is FROZEN — additions only, never restyle/reorder/rewrite existing elements. Landing page included. Read agent-ctx/DESIGN-LOCK.md before touching anything. */
"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Bot, RefreshCw, Send, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { type UserRole } from "@/data/dakOSData";
import { searchKnowledgeBase } from "@/data/examKnowledgeBank";

interface Props { role: UserRole; onXpEarn: (amount: number, reason?: string) => void; onClose?: () => void; initialQuestion?: string; }

interface Message {
  role: "user" | "assistant";
  content: string;
  ts: number;
  actionType?: string;
  aiProvider?: "zai" | "gemini" | "groq" | "openrouter" | "none";
  knowledgeBankHits?: { notes: number; pyqs: number };
  liveWebHits?: number;
  externalApiHits?: number;
}

export default function DakAssistant({ role, onXpEarn, onClose, initialQuestion }: Props) {
  // The chat opens blank — no welcome text, no starter suggestions. The one
  // exception: a question sent from the home screen's DAK AI chips arrives
  // as initialQuestion and is asked immediately, so the answer is already
  // on screen when the chat opens.
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  void role;
  void onXpEarn;

  useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight; }, [messages, loading]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: Message = { role: "user", content: text.trim(), ts: Date.now() };
    setMessages((current) => [...current, userMsg]);
    setInput("");
    setLoading(true);
    try {
      const history = messages.slice(-8).map(({ role: messageRole, content }) => ({ role: messageRole, content }));
      // Answer-style preference from Settings → Workspace (balanced is the default)
      let aiStyle = "balanced";
      try {
        const saved = localStorage.getItem("dakos-ai-style");
        if (saved === "brief" || saved === "balanced" || saved === "detailed" || saved === "exam") aiStyle = saved;
      } catch { /* private mode */ }
      const response = await fetch("/api/study-assistant", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: text, history, role, style: aiStyle }) });
      const data = await response.json();
      if (!response.ok || !data.reply) throw new Error(data.error || "No assistant reply");
      setMessages((current) => [...current, { role: "assistant", content: data.reply, ts: Date.now(), actionType: data.actionType || "general", aiProvider: data.aiProvider, knowledgeBankHits: data.knowledgeBankHits, liveWebHits: data.liveWebHits, externalApiHits: data.externalApiHits }]);
    } catch (error) {
      // Network failed — offline or flaky. Fall back to the exam knowledge
      // bank bundled inside the app: the same notes and PYQs the server
      // layers into its answers, answered locally and honestly labelled.
      console.error("DAK AI request failed:", error);
      const local = searchKnowledgeBase(text);
      if (local.notes.length > 0 || local.pyqs.length > 0) {
        const lines: string[] = [];
        if (local.notes.length > 0) {
          const note = local.notes[0];
          lines.push(`**${note.topic}** — from the DAK 360 study notes (${note.paper})`);
          note.keyPoints.slice(0, 5).forEach((point) => lines.push(`• ${point}`));
          note.rules.slice(0, 2).forEach((r) => lines.push(`**Rule ${r.ruleNumber}** (${r.manual}): ${r.ruleText}`));
          if (note.memoryTrick) lines.push(`Memory hook: ${note.memoryTrick}`);
        }
        if (local.pyqs.length > 0) {
          const pyq = local.pyqs[0];
          lines.push("");
          lines.push(`**PYQ — ${pyq.circle} ${pyq.year}, Q${pyq.questionNumber}:** ${pyq.question}`);
          lines.push(`Answer: ${pyq.options[pyq.correctOptionIndex]} — ${pyq.explanation}`);
        }
        lines.push("");
        lines.push("(Offline knowledge mode — answered on-device from the knowledge bank; the live engines are unreachable.)");
        setMessages((current) => [...current, { role: "assistant", content: lines.join("\n"), ts: Date.now(), actionType: local.notes.length > 0 ? "learning" : "exam", aiProvider: "none", knowledgeBankHits: { notes: local.notes.length, pyqs: local.pyqs.length } }]);
      } else {
        toast({ title: "DAK AI is unreachable", description: "You appear to be offline, and this question is not in the on-device knowledge bank.", variant: "destructive" });
      }
    } finally { setLoading(false); inputRef.current?.focus(); }
  };

  const resetChat = () => setMessages([]);

  // Home-screen seed: ask the chip question the moment the chat mounts.
  const seeded = useRef(false);
  useEffect(() => {
    if (initialQuestion && !seeded.current) {
      seeded.current = true;
      void sendMessage(initialQuestion);
    }
    // mount-only by design — the seed is asked exactly once
  }, []);
  const renderContent = (content: string) => content.split("\n").map((line, i) => { if (!line.trim()) return <div key={i} className="h-2" />; return <p key={i} className="leading-relaxed">{line.split(/(\*\*[^*]+\*\*)/g).map((part, j) => part.startsWith("**") && part.endsWith("**") ? <strong key={j} className="font-bold text-cyan-200">{part.slice(2, -2)}</strong> : <span key={j}>{part}</span>)}</p>; });

  return (
    <div className="flex h-[calc(100vh-6rem)] min-h-[570px] flex-col overflow-hidden rounded-3xl border border-slate-800 bg-[#07111f] text-slate-100 shadow-2xl shadow-slate-950/30">
      <header className="relative shrink-0 overflow-hidden border-b border-slate-800 bg-gradient-to-r from-[#0d203b] via-[#102d51] to-[#27164e] px-4 py-3.5 sm:px-5"><div className="absolute -right-12 -top-16 h-44 w-44 rounded-full border border-cyan-200/10 bg-cyan-300/10" /><div className="relative flex items-center justify-between gap-3"><div className="flex min-w-0 items-center gap-3"><div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-cyan-200/30 bg-cyan-300/10 shadow-lg shadow-cyan-950/40"><Bot className="h-5 w-5 text-cyan-100" /><span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#102d51] bg-emerald-300" /></div><div><div className="flex flex-wrap items-center gap-2"><h1 className="text-base font-black tracking-tight text-white">DAK AI</h1><span className="rounded-full border border-cyan-200/20 bg-cyan-300/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.15em] text-cyan-100">Command chat</span></div><p className="mt-0.5 text-[10px] text-slate-300">Clear answers · assumptions visible · source route when needed</p></div></div><div className="flex shrink-0 items-center gap-1.5"><Button variant="ghost" size="sm" onClick={resetChat} className="h-8 shrink-0 border border-white/10 bg-white/5 px-2.5 text-[10px] text-slate-200 hover:bg-white/10 hover:text-white"><RefreshCw className="mr-1 h-3 w-3" />New chat</Button>{onClose && <Button variant="ghost" size="sm" onClick={onClose} aria-label="Back to dashboard" title="Back to dashboard" className="h-8 shrink-0 gap-1 border border-white/10 bg-white/5 px-2.5 text-[10px] text-slate-200 hover:border-cyan-300/40 hover:bg-cyan-400/10 hover:text-white"><ArrowLeft className="h-3.5 w-3.5" />Back</Button>}</div></div></header>

      <div ref={scrollRef} className="dak-scroll min-h-0 flex-1 space-y-4 overflow-y-auto px-3 py-4 sm:px-5">{messages.map((message, index) => <motion.article key={index} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }} className={`flex gap-2.5 ${message.role === "user" ? "flex-row-reverse" : ""}`}><div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${message.role === "user" ? "border-blue-300/20 bg-blue-500 text-white" : "border-cyan-300/25 bg-cyan-300/10 text-cyan-100"}`}>{message.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}</div><div className={`max-w-[88%] rounded-2xl border p-3 text-xs leading-relaxed shadow-sm sm:max-w-[78%] ${message.role === "user" ? "border-blue-400/20 bg-gradient-to-br from-blue-500 to-indigo-600 text-white" : "border-slate-800 bg-slate-900/65 text-slate-200"}`}>{message.role === "assistant" ? <><div className="space-y-0.5">{renderContent(message.content)}</div>{((message.actionType && message.actionType !== "general") || message.aiProvider) && <div className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-slate-800 pt-2">{message.aiProvider === "zai" && <span className="rounded-full border border-emerald-300/25 bg-emerald-300/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-emerald-200">GLM engine</span>}{message.aiProvider === "gemini" && <span className="rounded-full border border-emerald-300/25 bg-emerald-300/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-emerald-200">Gemini engine</span>}{message.aiProvider === "groq" && <span className="rounded-full border border-emerald-300/25 bg-emerald-300/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-emerald-200">Groq engine</span>}{message.aiProvider === "openrouter" && <span className="rounded-full border border-slate-600 bg-slate-800 px-1.5 py-0.5 text-[8px] text-slate-300">Backup engine</span>}{message.aiProvider === "none" && <span className="rounded-full border border-amber-300/25 bg-amber-300/10 px-1.5 py-0.5 text-[8px] text-amber-200">Offline knowledge mode</span>}{message.actionType && message.actionType !== "general" && <span className="rounded-full border border-cyan-300/15 bg-cyan-300/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-cyan-200">{message.actionType}</span>}</div>}</> : message.content}</div></motion.article>)}{loading && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2.5"><div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-cyan-300/25 bg-cyan-300/10"><Bot className="h-4 w-4 text-cyan-100" /></div><div className="flex items-center gap-1.5 rounded-2xl border border-slate-800 bg-slate-900/65 px-3 py-3"><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-300" /><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-300 [animation-delay:150ms]" /><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-300 [animation-delay:300ms]" /><span className="ml-1 text-[10px] text-slate-400">Thinking through your question</span></div></motion.div>}</div>

      <form onSubmit={(event) => { event.preventDefault(); sendMessage(input); }} className="shrink-0 border-t border-slate-800 bg-slate-950/65 p-3 sm:px-5"><div className="flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/80 p-1.5 shadow-inner shadow-black/20 focus-within:border-cyan-300/45"><input ref={inputRef} type="text" value={input} onChange={(event) => setInput(event.target.value)} aria-label="Type your question" disabled={loading} className="min-w-0 flex-1 bg-transparent px-2.5 py-2 text-sm text-white outline-none placeholder:text-slate-500 disabled:opacity-50" /><Button type="submit" size="icon" disabled={loading || !input.trim()} className="h-9 w-9 shrink-0 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-white shadow-lg shadow-cyan-950/40 hover:from-cyan-300 hover:to-blue-500"><Send className="h-4 w-4" /></Button></div></form>
    </div>
  );
}
