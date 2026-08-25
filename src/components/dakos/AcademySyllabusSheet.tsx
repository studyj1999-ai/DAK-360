import type { AcademyExam, AcademyPaper, AcademyTopic } from "@/lib/academy";

type SyllabusRow = { text: string; marks: string };

const paperThreeStandard: SyllabusRow[] = [
  { text: "Translation of words from English to local language (Multiple choice question)", marks: "15 questions of 1 mark each" },
  { text: "Translation of words from local language to English (Multiple choice question)", marks: "15 questions of 1 mark each" },
  { text: "Letter writing in local language in 40 to 50 words (1 question to be attempted out of 3 options)", marks: "10 marks" },
  { text: "Paragraph / short essay in local language in 40 to 50 words (1 question to be attempted out of 3 options)", marks: "10 marks" },
];

const paperThreeNorthEast: SyllabusRow[] = [
  { text: "Comprehension passage in English with Multiple Choice Questions", marks: "10 questions of 2 marks each" },
  { text: "Letter writing in English (1 question to be attempted out of 3 options)", marks: "15 marks" },
  { text: "Paragraph / short essay in local language (1 question to be attempted out of 3 options)", marks: "15 marks" },
];

function splitItems(text: string) {
  return text.split(";").map((item) => item.trim()).filter(Boolean);
}

function alpha(index: number) {
  return `${String.fromCharCode(97 + index)})`;
}

function PaperHeading({ title, duration, appointmentNote }: { title: string; duration: string; appointmentNote: string }) {
  return <header className="border-b border-slate-800 bg-slate-50 px-3 py-3 text-center dark:border-slate-700 dark:bg-slate-950/35 sm:px-5"><h2 className="text-base font-black uppercase leading-5 sm:text-lg">{title}</h2><p className="text-sm font-bold">(Duration: {duration})</p><p className="mt-1 text-xs font-bold italic sm:text-sm">({appointmentNote})</p></header>;
}

function MarksCell({ children }: { children: React.ReactNode }) {
  return <aside className="flex min-h-full items-center border-b border-r border-slate-800 bg-slate-50 p-3 text-center text-xs font-semibold leading-5 dark:border-slate-700 dark:bg-slate-950/20 sm:p-4 sm:text-sm">{children}</aside>;
}

function QuestionCell({ children }: { children: React.ReactNode }) {
  return <aside className="flex min-h-full items-center justify-center border-b border-l border-slate-800 p-3 text-center text-xs font-bold leading-5 dark:border-slate-700 sm:p-4 sm:text-sm">{children}</aside>;
}

function SourceUnit({ title, children, questions }: { title: string; children: React.ReactNode; questions: string }) {
  return <section className="grid grid-cols-[1fr_5.2rem] border-b border-slate-800 last:border-b-0 dark:border-slate-700 sm:grid-cols-[1fr_7rem]"><div className="p-3 sm:p-4"><h3 className="border-b border-slate-500 pb-0.5 text-sm font-black sm:text-base">{title}</h3>{children}</div><QuestionCell>{questions}</QuestionCell></section>;
}

function AlphaList({ items, productReference = false }: { items: string[]; productReference?: boolean }) {
  return <ol className="mt-2 space-y-1 text-xs leading-5 sm:text-sm">{items.map((item, index) => <li key={`${item}-${index}`} className="grid grid-cols-[1.35rem_1fr] gap-1"><span className="font-bold">{alpha(index)}</span><span>{item}{productReference && index === items.length - 1 && <span className="block font-semibold italic">(Reference: India Post website)</span>}</span></li>)}</ol>;
}

function SourceRows({ rows }: { rows: SyllabusRow[] }) {
  return <div className="border-x border-slate-800 dark:border-slate-700">{rows.map((row, index) => <div key={`${row.text}-${index}`} className="grid grid-cols-[1fr_7rem] border-b border-slate-800 last:border-b-0 dark:border-slate-700 sm:grid-cols-[1fr_9rem]"><p className="p-3 text-xs font-medium leading-5 sm:p-4 sm:text-sm">{row.text}</p><QuestionCell>{row.marks}</QuestionCell></div>)}</div>;
}

function PaperOne({ topics }: { topics: AcademyTopic[] }) {
  const guideTopics = topics.filter((topic) => topic.sourceDocumentId === "po-guide-part-i");
  const guideItems = guideTopics.flatMap((topic) => splitItems(topic.syllabusText));
  const definitions = topics.find((topic) => topic.id === "p1-definitions");
  const awareness = topics.find((topic) => topic.id === "p1-general-awareness");
  const arithmetic = topics.find((topic) => topic.id === "p1-basic-arithmetic");
  return <article className="overflow-hidden rounded-2xl border border-slate-800 bg-white shadow-sm dark:border-slate-700 dark:bg-card"><PaperHeading title="Paper-I: Basic Postal Knowledge and General Awareness" duration="60 Minutes" appointmentNote="For appointment to the posts of MTS / Postman / Mail Guard" /><div className="grid grid-cols-[5.8rem_1fr] sm:grid-cols-[8.5rem_1fr]"><MarksCell><span><strong className="block">Part-A</strong><br />Maximum Marks – 60<br />[30 questions of 2 marks each]</span></MarksCell><div><SourceUnit title="Post Office Guide Part I" questions="23 questions"><AlphaList items={guideItems} productReference /></SourceUnit><SourceUnit title="Postal Manual Volume V" questions="7 questions"><AlphaList items={definitions ? splitItems(definitions.syllabusText) : ["Definitions"]} /></SourceUnit></div></div><div className="grid grid-cols-[5.8rem_1fr] sm:grid-cols-[8.5rem_1fr]"><MarksCell><span><strong className="block">Part-B</strong><br />Maximum Marks – 40<br />[20 questions of 2 marks each]</span></MarksCell><div><SourceUnit title="General Awareness/Knowledge" questions="10 questions"><p className="mt-2 text-xs font-semibold sm:text-sm">Topics to be covered (1 to 3 questions from each topic):</p><AlphaList items={awareness ? splitItems(awareness.syllabusText) : []} /></SourceUnit><SourceUnit title="Basic Arithmetic" questions="10 questions"><p className="mt-2 text-xs font-semibold sm:text-sm">Topics to be covered (1 to 2 questions from each topic):</p><AlphaList items={arithmetic ? splitItems(arithmetic.syllabusText) : []} /></SourceUnit></div></div></article>;
}

function PaperTwo({ topics }: { topics: AcademyTopic[] }) {
  const sourceGroups = [
    ["Post Office Guide Part I", topics.find((topic) => topic.id === "p2-delivery-mails"), "5 questions"],
    ["Postal Manual Volume VI – Part III", topics.find((topic) => topic.id === "p2-head-postman"), "10 questions"],
    ["Postal Manual Vol. VII", topics.find((topic) => topic.id === "p2-rms-mail-guard"), "10 questions"],
  ] as const;
  return <article className="overflow-hidden rounded-2xl border border-slate-800 bg-white shadow-sm dark:border-slate-700 dark:bg-card"><PaperHeading title="Paper-II: Knowledge of Postal Operations" duration="30 Minutes" appointmentNote="For appointment to the posts of Postman / Mail Guard only" /><div className="grid grid-cols-[5.8rem_1fr] sm:grid-cols-[8.5rem_1fr]"><MarksCell><span>Maximum Marks – 50<br />[25 questions of 2 marks each]</span></MarksCell><div>{sourceGroups.map(([label, topic, questions]) => <SourceUnit key={label} title={label} questions={questions}><AlphaList items={topic ? splitItems(topic.syllabusText) : []} /></SourceUnit>)}</div></div></article>;
}

function PaperThree() {
  return <article className="space-y-4 overflow-hidden rounded-2xl border border-slate-800 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-card sm:p-4"><section className="overflow-hidden border border-slate-800 dark:border-slate-700"><PaperHeading title="Paper-III: Knowledge of Local Language" duration="60 Minutes" appointmentNote="For appointment to the posts of MTS / Postman / Mail Guard; for all Circles excluding the Postal / RMS Divisions covering Arunachal Pradesh, Nagaland and Meghalaya of North-East Circle" /><div className="grid grid-cols-[5.8rem_1fr] sm:grid-cols-[8.5rem_1fr]"><MarksCell>Maximum Marks – 50</MarksCell><SourceRows rows={paperThreeStandard} /></div></section><section className="overflow-hidden border border-slate-800 dark:border-slate-700"><PaperHeading title="Paper-III: Knowledge of Local Language" duration="60 Minutes" appointmentNote="For appointment to the posts of MTS / Postman / Mail Guard; for Postal / RMS Divisions covering Arunachal Pradesh, Nagaland and Meghalaya of North-East Circle" /><div className="grid grid-cols-[5.8rem_1fr] sm:grid-cols-[8.5rem_1fr]"><MarksCell>Maximum Marks – 50</MarksCell><SourceRows rows={paperThreeNorthEast} /></div></section></article>;
}

function PaperFour() {
  return <article className="overflow-hidden rounded-2xl border border-slate-800 bg-white shadow-sm dark:border-slate-700 dark:bg-card"><PaperHeading title="Paper-IV: Data Entry Skill Test" duration="15 Minutes" appointmentNote="For appointment to the posts of Postman / Mail Guard only" /><div className="grid grid-cols-[5.8rem_1fr] sm:grid-cols-[8.5rem_1fr]"><MarksCell>Maximum Marks – 25</MarksCell><p className="border-b border-l border-slate-800 p-4 text-center text-sm font-semibold leading-6 dark:border-slate-700">Skill test of data entry for 15 minutes on computer.<br />[Data entry of 600 key depressions (±5%)]</p></div></article>;
}

export function AcademySyllabusSheet({ exam, papers, topics }: { exam: AcademyExam; papers: AcademyPaper[]; topics: AcademyTopic[] }) {
  const paper = (code: string) => papers.find((entry) => entry.code === code);
  const paperTopics = (entry?: AcademyPaper) => entry ? topics.filter((topic) => topic.paperId === entry.id).sort((a, b) => a.sortOrder - b.sortOrder) : [];
  const paperI = paper("PAPER_I");
  const paperII = paper("PAPER_II");
  return <section className="overflow-hidden rounded-[1.5rem] border-2 border-red-800 bg-[#fffef9] shadow-xl dark:border-red-700 dark:bg-slate-950"><header className="border-b-4 border-red-800 bg-gradient-to-r from-red-50 via-white to-red-50 px-4 py-4 text-center dark:border-red-700 dark:from-red-950/35 dark:via-slate-950 dark:to-red-950/35 sm:px-7 sm:py-5"><p className="text-xs font-black uppercase tracking-[0.12em] text-red-800 dark:text-red-300">III. Syllabus of Examination</p><h1 className="mt-1 text-xl font-black sm:text-2xl">{exam.title}</h1></header><div className="space-y-4 p-3 sm:p-5">{paperI && <PaperOne topics={paperTopics(paperI)} />}{paperII && <PaperTwo topics={paperTopics(paperII)} />}<PaperThree /><PaperFour /></div></section>;
}
