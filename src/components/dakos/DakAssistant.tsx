"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Calculator, FileSearch, Landmark, RefreshCw, Send, ShieldCheck, Sparkles, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { type UserRole } from "@/data/dakOSData";

interface Props { role: UserRole; onXpEarn: (amount: number, reason?: string) => void; }

interface Message {
  role: "user" | "assistant";
  content: string;
  ts: number;
  actionType?: string;
  aiProvider?: "zai" | "gemini" | "groq" | "openrouter" | "none";
  knowledgeBankHits?: { notes: number; pyqs: number };
  liveWebHits?: number;
  externalApiHits?: number;
  memorySources?: string[];
  sourceModes?: string[];
}

export const DAK_AI_QUICK_STARTS = [
  { icon: Sparkles, label: "Explain clearly", prompt: "Explain this in clear steps, with the key point first and a useful next action.", color: "from-cyan-400 to-blue-600", type: "explain" },
  { icon: FileSearch, label: "Find official route", prompt: "Find the relevant official India Post route or source for this question. State what I should verify before acting.", color: "from-violet-400 to-fuchsia-600", type: "official" },
  { icon: Calculator, label: "Work a calculation", prompt: "Help me calculate this step by step. State the formula, inputs, assumptions and result clearly.", color: "from-amber-300 to-orange-600", type: "calculator" },
  { icon: Landmark, label: "Prepare a customer case", prompt: "Help me prepare a customer case. Ask only for the important missing facts, then provide a clear service path and document checklist.", color: "from-emerald-400 to-teal-600", type: "customer" },
];

export default function DakAssistant({ role, onXpEarn }: Props) {
  const [messages, setMessages] = useState<Message[]>([{ role: "assistant", content: `**Namaste — I am DAK AI.**\n\nAsk one clear question and I will give a direct answer, show the important assumptions, and point you to the right official route when verification is needed.\n\nI can help with postal services, customer cases, calculations, policy guidance, official information and your available DAK 360 workspaces.`, ts: Date.now(), actionType: "general" }]);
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
      const response = await fetch("/api/study-assistant", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: text, history, role }) });
      const data = await response.json();
      if (!response.ok || !data.reply) throw new Error(data.error || "No assistant reply");
      setMessages((current) => [...current, { role: "assistant", content: data.reply, ts: Date.now(), actionType: data.actionType || "general", aiProvider: data.aiProvider, knowledgeBankHits: data.knowledgeBankHits, liveWebHits: data.liveWebHits, externalApiHits: data.externalApiHits, memorySources: data.memorySources, sourceModes: data.sourceModes }]);
    } catch (error) {
      console.error("DAK AI request failed:", error);
      toast({ title: "DAK AI is unavailable right now", description: "Please try your question again in a moment.", variant: "destructive" });
    } finally { setLoading(false); inputRef.current?.focus(); }
  };

  const resetChat = () => setMessages([{ role: "assistant", content: "**New conversation ready.**\n\nTell me what you need to understand, calculate, find or prepare.", ts: Date.now(), actionType: "general" }]);
  const renderContent = (content: string) => content.split("\n").map((line, i) => { if (!line.trim()) return <div key={i} className="h-2" />; return <p key={i} className="leading-relaxed">{line.split(/(\*\*[^*]+\*\*)/g).map((part, j) => part.startsWith("**") && part.endsWith("**") ? <strong key={j} className="font-bold text-cyan-200">{part.slice(2, -2)}</strong> : <span key={j}>{part}</span>)}</p>; });

  return (
    <div className="flex h-[calc(100vh-6rem)] min-h-[570px] flex-col overflow-hidden rounded-3xl border border-slate-800 bg-[#07111f] text-slate-100 shadow-2xl shadow-slate-950/30">
      <header className="relative shrink-0 overflow-hidden border-b border-slate-800 bg-gradient-to-r from-[#0d203b] via-[#102d51] to-[#27164e] px-4 py-3.5 sm:px-5"><div className="absolute -right-12 -top-16 h-44 w-44 rounded-full border border-cyan-200/10 bg-cyan-300/10" /><div className="relative flex items-center justify-between gap-3"><div className="flex min-w-0 items-center gap-3"><div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-cyan-200/30 bg-cyan-300/10 shadow-lg shadow-cyan-950/40"><Bot className="h-5 w-5 text-cyan-100" /><span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#102d51] bg-emerald-300" /></div><div><div className="flex flex-wrap items-center gap-2"><h1 className="text-base font-black tracking-tight text-white">DAK AI</h1><span className="rounded-full border border-cyan-200/20 bg-cyan-300/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.15em] text-cyan-100">Command chat</span></div><p className="mt-0.5 text-[10px] text-slate-300">Clear answers · assumptions visible · source route when needed</p></div></div><Button variant="ghost" size="sm" onClick={resetChat} className="h-8 shrink-0 border border-white/10 bg-white/5 px-2.5 text-[10px] text-slate-200 hover:bg-white/10 hover:text-white"><RefreshCw className="mr-1 h-3 w-3" />New chat</Button></div></header>

      <AnimatePresence>{messages.length <= 1 && !input && <motion.section initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.2 }} className="shrink-0 border-b border-slate-800 bg-slate-950/35 p-3 sm:p-4"><div className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400"><Sparkles className="h-3.5 w-3.5 text-cyan-300" />Start a focused conversation</div><div className="grid gap-1.5 sm:grid-cols-2 xl:grid-cols-4">{DAK_AI_QUICK_STARTS.map((card) => { const Icon = card.icon; return <button key={card.label} type="button" onClick={() => sendMessage(card.prompt)} className="group flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/55 p-2.5 text-left transition-all hover:border-cyan-300/35 hover:bg-slate-800/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"><span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${card.color}`}><Icon className="h-3.5 w-3.5 text-white" /></span><span><span className="block text-[10px] font-bold text-slate-100">{card.label}</span><span className="mt-0.5 block text-[9px] leading-3 text-slate-400">Open a guided prompt</span></span></button>; })}</div></motion.section>}</AnimatePresence>

      <div ref={scrollRef} className="dak-scroll min-h-0 flex-1 space-y-4 overflow-y-auto px-3 py-4 sm:px-5">{messages.map((message, index) => <motion.article key={index} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }} className={`flex gap-2.5 ${message.role === "user" ? "flex-row-reverse" : ""}`}><div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${message.role === "user" ? "border-blue-300/20 bg-blue-500 text-white" : "border-cyan-300/25 bg-cyan-300/10 text-cyan-100"}`}>{message.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}</div><div className={`max-w-[88%] rounded-2xl border p-3 text-xs leading-relaxed shadow-sm sm:max-w-[78%] ${message.role === "user" ? "border-blue-400/20 bg-gradient-to-br from-blue-500 to-indigo-600 text-white" : "border-slate-800 bg-slate-900/65 text-slate-200"}`}>{message.role === "assistant" ? <><div className="space-y-0.5">{renderContent(message.content)}</div>{((message.actionType && message.actionType !== "general") || message.aiProvider) && <div className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-slate-800 pt-2">{message.aiProvider === "zai" && <span className="rounded-full border border-emerald-300/25 bg-emerald-300/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-emerald-200">GLM engine</span>}{message.aiProvider === "gemini" && <span className="rounded-full border border-emerald-300/25 bg-emerald-300/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-emerald-200">Gemini engine</span>}{message.aiProvider === "groq" && <span className="rounded-full border border-emerald-300/25 bg-emerald-300/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-emerald-200">Groq engine</span>}{message.aiProvider === "openrouter" && <span className="rounded-full border border-slate-600 bg-slate-800 px-1.5 py-0.5 text-[8px] text-slate-300">Backup engine</span>}{message.aiProvider === "none" && <span className="rounded-full border border-amber-300/25 bg-amber-300/10 px-1.5 py-0.5 text-[8px] text-amber-200">Offline knowledge mode</span>}{message.actionType && message.actionType !== "general" && <span className="rounded-full border border-cyan-300/15 bg-cyan-300/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-cyan-200">{message.actionType}</span>}{message.sourceModes?.map((mode) => <span key={mode} className="rounded-full border border-slate-700 bg-slate-800 px-1.5 py-0.5 text-[8px] text-slate-300">{mode}</span>)}</div>}{message.memorySources && message.memorySources.length > 0 && <div className="mt-2 border-t border-slate-800 pt-2"><p className="mb-1 text-[8px] font-bold uppercase tracking-wide text-slate-500">Sources used</p><div className="flex flex-wrap gap-1">{message.memorySources.slice(0, 4).map((source, sourceIndex) => <span key={sourceIndex} className="max-w-[180px] truncate rounded-full border border-slate-700 bg-slate-800 px-1.5 py-0.5 text-[8px] text-slate-300">{source}</span>)}</div></div>}</> : message.content}</div></motion.article>)}{loading && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2.5"><div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-cyan-300/25 bg-cyan-300/10"><Bot className="h-4 w-4 text-cyan-100" /></div><div className="flex items-center gap-1.5 rounded-2xl border border-slate-800 bg-slate-900/65 px-3 py-3"><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-300" /><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-300 [animation-delay:150ms]" /><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-300 [animation-delay:300ms]" /><span className="ml-1 text-[10px] text-slate-400">Thinking through your question</span></div></motion.div>}</div>

      <form onSubmit={(event) => { event.preventDefault(); sendMessage(input); }} className="shrink-0 border-t border-slate-800 bg-slate-950/65 p-3 sm:px-5"><div className="flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/80 p-1.5 shadow-inner shadow-black/20 focus-within:border-cyan-300/45"><input ref={inputRef} type="text" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask DAK AI anything…" disabled={loading} className="min-w-0 flex-1 bg-transparent px-2.5 py-2 text-sm text-white outline-none placeholder:text-slate-500 disabled:opacity-50" /><Button type="submit" size="icon" disabled={loading || !input.trim()} className="h-9 w-9 shrink-0 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-white shadow-lg shadow-cyan-950/40 hover:from-cyan-300 hover:to-blue-500"><Send className="h-4 w-4" /></Button></div><p className="mt-1.5 flex items-center gap-1.5 px-1 text-[9px] text-slate-500"><ShieldCheck className="h-3 w-3 text-emerald-300/80" />For consequential decisions, DAK AI identifies assumptions and the official route for verification.</p></form>
    </div>
  );
}
