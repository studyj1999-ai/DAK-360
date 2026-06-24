"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ListChecks, Loader2, Copy, CheckCheck, FileText, Calendar, User, Briefcase } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type GenType = "email" | "duty";

export default function OfficeGenerator() {
  const [type, setType] = useState<GenType>("email");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);

  // Email form state
  const [emailTo, setEmailTo] = useState("");
  const [emailSubject, setEmailSubject] = useState("");
  const [emailContext, setEmailContext] = useState("");

  // Duty list form state
  const [dutyUnit, setDutyUnit] = useState("");
  const [dutyStaff, setDutyStaff] = useState("");
  const [dutyPeriod, setDutyPeriod] = useState("");
  const [dutyTasks, setDutyTasks] = useState("");

  const generate = async () => {
    setLoading(true);
    setResult("");
    try {
      let prompt = "";
      if (type === "email") {
        if (!emailTo || !emailSubject || !emailContext) {
          setResult("Please fill all fields: To, Subject, Context");
          setLoading(false);
          return;
        }
        prompt = `Draft an official India Post department email with these details:
TO: ${emailTo}
SUBJECT: ${emailSubject}
CONTEXT: ${emailContext}

Format: Official government email with proper salutation (Dear Sir/Madam or Dear [Name]), body paragraphs, and closing (Yours faithfully, [Name], [Designation], [Office]). Keep it formal, concise, and professional. Reference relevant postal rules or circulars if applicable.`;
      } else {
        if (!dutyUnit || !dutyStaff || !dutyPeriod) {
          setResult("Please fill all fields: Unit, Staff, Period");
          setLoading(false);
          return;
        }
        prompt = `Generate a weekly duty roster for India Post with these details:
UNIT/OFFICE: ${dutyUnit}
STAFF: ${dutyStaff}
PERIOD: ${dutyPeriod}
SPECIFIC TASKS: ${dutyTasks || "Standard postal operations"}

Format as a table with columns: Day | Staff Name | Shift | Duties. Include 7 days (Monday-Sunday). Distribute tasks fairly. Reference Postal Manual Vol VII for RMS duties or Vol VI for postman duties where relevant.`;
      }

      const res = await fetch("/api/study-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: prompt, role: "EMPLOYEE" }),
      });
      const data = await res.json();
      setResult(data.response || "No response generated");
    } catch (e: unknown) {
      setResult(`Error: ${e instanceof Error ? e.message : "generation failed"}`);
    } finally {
      setLoading(false);
    }
  };

  const copy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-3">
      {/* Type selector */}
      <div className="flex gap-1.5">
        <Button
          variant={type === "email" ? "default" : "outline"}
          size="sm"
          onClick={() => { setType("email"); setResult(""); }}
          className="text-xs h-8"
        >
          <Mail className="h-3.5 w-3.5 mr-1" /> Email Generator
        </Button>
        <Button
          variant={type === "duty" ? "default" : "outline"}
          size="sm"
          onClick={() => { setType("duty"); setResult(""); }}
          className="text-xs h-8"
        >
          <ListChecks className="h-3.5 w-3.5 mr-1" /> Duty List Generator
        </Button>
      </div>

      {/* Form */}
      <Card className="p-3">
        {type === "email" ? (
          <div className="space-y-2">
            <div>
              <Label className="text-[10px]">To (Recipient)</Label>
              <Input value={emailTo} onChange={(e) => setEmailTo(e.target.value)} placeholder="e.g. The Sub-Postmaster, Nagpur HO" className="h-8 text-xs" />
            </div>
            <div>
              <Label className="text-[10px]">Subject</Label>
              <Input value={emailSubject} onChange={(e) => setEmailSubject(e.target.value)} placeholder="e.g. SB Account Closure — Request for approval" className="h-8 text-xs" />
            </div>
            <div>
              <Label className="text-[10px]">Context / What to convey</Label>
              <textarea value={emailContext} onChange={(e) => setEmailContext(e.target.value)} placeholder="Describe what the email is about..." className="w-full h-20 p-2 text-xs rounded-md border border-border bg-background resize-none" />
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <div>
              <Label className="text-[10px]">Unit / Office</Label>
              <Input value={dutyUnit} onChange={(e) => setDutyUnit(e.target.value)} placeholder="e.g. Nagpur RMS Set No. 3" className="h-8 text-xs" />
            </div>
            <div>
              <Label className="text-[10px]">Staff (names/comma separated)</Label>
              <Input value={dutyStaff} onChange={(e) => setDutyStaff(e.target.value)} placeholder="e.g. Ramesh, Suresh, Priya, Anil" className="h-8 text-xs" />
            </div>
            <div>
              <Label className="text-[10px]">Period</Label>
              <Input value={dutyPeriod} onChange={(e) => setDutyPeriod(e.target.value)} placeholder="e.g. Week of 25 Jun - 1 Jul 2026" className="h-8 text-xs" />
            </div>
            <div>
              <Label className="text-[10px]">Specific Tasks (optional)</Label>
              <textarea value={dutyTasks} onChange={(e) => setDutyTasks(e.target.value)} placeholder="e.g. Mail sorting, dispatch, delivery, counter duty..." className="w-full h-16 p-2 text-xs rounded-md border border-border bg-background resize-none" />
            </div>
          </div>
        )}
        <Button className="w-full mt-3 h-8 text-xs" onClick={generate} disabled={loading}>
          {loading ? <><Loader2 className="h-3.5 w-3.5 mr-1 animate-spin" /> Generating...</> : <><FileText className="h-3.5 w-3.5 mr-1" /> Generate {type === "email" ? "Email" : "Duty Roster"}</>}
        </Button>
      </Card>

      {/* Result */}
      {result && (
        <Card className="p-3">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-xs">Generated {type === "email" ? "Email" : "Duty Roster"}</h3>
            <Button size="sm" variant="outline" className="h-6 text-[10px]" onClick={copy}>
              {copied ? <><CheckCheck className="h-3 w-3 mr-0.5" /> Copied</> : <><Copy className="h-3 w-3 mr-0.5" /> Copy</>}
            </Button>
          </div>
          <div className="p-2 rounded-md bg-muted/30 border border-border">
            <pre className="text-xs whitespace-pre-wrap font-sans leading-relaxed">{result}</pre>
          </div>
        </Card>
      )}
    </div>
  );
}
