"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  BookOpen,
  FileText,
  ChevronRight,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

type View = "home" | "exam-select" | "syllabus" | "materials" | "pyq" | "topic";

interface Props {
  onNavigate?: (section: string) => void;
}

export default function AcademyHome({ onNavigate }: Props) {
  const [currentView, setCurrentView] = useState<View>("home");
  const [selectedExam, setSelectedExam] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const exams = [
    {
      id: "mts-postman-mailguard",
      name: "MTS + POSTMAN + MAIL GUARD",
      badge: "COMMON EXAM",
      description: "Unified exam for Multiple Tasking Staff, Postman, and Mail Guard",
      papers: [
        { id: "common-1", name: "Common Paper I", description: "Postal Knowledge + General Awareness + Arithmetic" },
      ],
    },
  ];

  const syllabus = [
    {
      section: "BASIC POSTAL KNOWLEDGE",
      topics: [
        { id: "01", num: "01", name: "Organization of the Department", difficulty: "Medium" },
        { id: "02", num: "02", name: "Types of Post Offices", difficulty: "Easy" },
        { id: "03", num: "03", name: "Business Hours", difficulty: "Easy" },
        { id: "04", num: "04", name: "Payment of Postage, Stamps & Stationery", difficulty: "Medium" },
        { id: "05", num: "05", name: "Packing, Sealing & Posting", difficulty: "Medium" },
        { id: "06", num: "06", name: "Methods of Address", difficulty: "Easy" },
        { id: "07", num: "07", name: "Post Boxes & Post Bags", difficulty: "Easy" },
        { id: "08", num: "08", name: "Duties of Letter Box Peon", difficulty: "Medium" },
        { id: "09", num: "09", name: "Official Postal Articles", difficulty: "Hard" },
        { id: "10", num: "10", name: "Prohibited Postal Articles", difficulty: "Hard" },
        { id: "11", num: "11", name: "Products & Services", difficulty: "Medium" },
      ],
    },
    {
      section: "POSTAL MANUAL VOLUME V",
      topics: [
        { id: "12", num: "12", name: "Definitions", difficulty: "Easy" },
      ],
    },
    {
      section: "GENERAL AWARENESS",
      topics: [
        { id: "13", num: "13", name: "Indian Geography", difficulty: "Medium" },
        { id: "14", num: "14", name: "Civics", difficulty: "Medium" },
        { id: "15", num: "15", name: "General Knowledge", difficulty: "Medium" },
        { id: "16", num: "16", name: "Indian Culture & Freedom Struggle", difficulty: "Hard" },
        { id: "17", num: "17", name: "Ethics & Moral Study", difficulty: "Medium" },
      ],
    },
    {
      section: "BASIC ARITHMETIC",
      topics: [
        { id: "18", num: "18", name: "BODMAS", difficulty: "Easy" },
        { id: "19", num: "19", name: "Percentage", difficulty: "Medium" },
        { id: "20", num: "20", name: "Profit & Loss", difficulty: "Hard" },
        { id: "21", num: "21", name: "Simple Interest", difficulty: "Medium" },
        { id: "22", num: "22", name: "Average", difficulty: "Easy" },
        { id: "23", num: "23", name: "Time & Work", difficulty: "Hard" },
        { id: "24", num: "24", name: "Time & Distance", difficulty: "Hard" },
        { id: "25", num: "25", name: "Unitary Method", difficulty: "Medium" },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <AnimatePresence mode="wait">
        {/* HOME VIEW */}
        {currentView === "home" && (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={() => setCurrentView("exam-select")}
                className="group p-6 bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20 border-2 border-red-200 dark:border-red-900/50 rounded-2xl hover:border-red-500 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="h-12 w-12 rounded-xl bg-red-100 dark:bg-red-950/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <GraduationCap className="h-6 w-6 text-red-600" />
                  </div>
                  <ChevronRight className="h-5 w-5 text-red-600 group-hover:translate-x-1 transition-transform" />
                </div>
                <h3 className="font-bold text-lg mb-1">Study Materials</h3>
                <p className="text-sm text-muted-foreground">Learn topics from official syllabus</p>
              </button>

              <button
                onClick={() => setCurrentView("pyq")}
                className="group p-6 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/20 dark:to-amber-950/20 border-2 border-orange-200 dark:border-orange-900/50 rounded-2xl hover:border-orange-500 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="h-12 w-12 rounded-xl bg-orange-100 dark:bg-orange-950/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FileText className="h-6 w-6 text-orange-600" />
                  </div>
                  <ChevronRight className="h-5 w-5 text-orange-600 group-hover:translate-x-1 transition-transform" />
                </div>
                <h3 className="font-bold text-lg mb-1">Past Year Questions</h3>
                <p className="text-sm text-muted-foreground">Practice with real exam papers</p>
              </button>

              <button
                onClick={() => setCurrentView("syllabus")}
                className="group p-6 bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-950/20 dark:to-yellow-950/20 border-2 border-amber-200 dark:border-amber-900/50 rounded-2xl hover:border-amber-500 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="h-12 w-12 rounded-xl bg-amber-100 dark:bg-amber-950/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <BookOpen className="h-6 w-6 text-amber-600" />
                  </div>
                  <ChevronRight className="h-5 w-5 text-amber-600 group-hover:translate-x-1 transition-transform" />
                </div>
                <h3 className="font-bold text-lg mb-1">Syllabus</h3>
                <p className="text-sm text-muted-foreground">View all topics in order</p>
              </button>
            </div>

            <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-1">Current Focus</h4>
                  <p className="text-sm text-blue-700 dark:text-blue-200">
                    MTS + POSTMAN + MAIL GUARD — Common Paper I
                  </p>
                  <p className="text-xs text-blue-600 dark:text-blue-300 mt-2">
                    25 topics across Postal Knowledge, General Awareness, and Arithmetic
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* SYLLABUS VIEW */}
        {currentView === "syllabus" && (
          <motion.div
            key="syllabus"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <button
              onClick={() => setCurrentView("home")}
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Academy
            </button>

            <div>
              <h2 className="text-2xl font-bold mb-2">COMMON PAPER I</h2>
              <p className="text-muted-foreground">MTS + POSTMAN + MAIL GUARD</p>
            </div>

            <div className="space-y-8">
              {syllabus.map((section, idx) => (
                <motion.div
                  key={section.section}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="space-y-3"
                >
                  <h3 className="text-lg font-bold text-foreground uppercase tracking-wide">{section.section}</h3>
                  <div className="space-y-2">
                    {section.topics.map((topic) => (
                      <button
                        key={topic.id}
                        onClick={() => {
                          setSelectedTopic(topic.id);
                          setCurrentView("topic");
                        }}
                        className="w-full p-4 text-left bg-card border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-all group"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 flex-1">
                            <div className="text-sm font-mono font-bold text-primary w-8">{topic.num}</div>
                            <div className="flex-1">
                              <h4 className="font-semibold group-hover:text-primary transition-colors">{topic.name}</h4>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span
                              className={`text-xs font-medium px-2 py-1 rounded ${
                                topic.difficulty === "Easy"
                                  ? "bg-green-100 text-green-700 dark:bg-green-950/30 dark:text-green-300"
                                  : topic.difficulty === "Medium"
                                    ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-950/30 dark:text-yellow-300"
                                    : "bg-red-100 text-red-700 dark:bg-red-950/30 dark:text-red-300"
                              }`}
                            >
                              {topic.difficulty}
                            </span>
                            <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* TOPIC VIEW */}
        {currentView === "topic" && selectedTopic && (
          <StudyTopicPage
            topicId={selectedTopic}
            syllabus={syllabus}
            onBack={() => setCurrentView("syllabus")}
          />
        )}

        {/* PYQ VIEW */}
        {currentView === "pyq" && (
          <motion.div
            key="pyq"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <button
              onClick={() => setCurrentView("home")}
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Academy
            </button>

            <div>
              <h2 className="text-2xl font-bold mb-2">Past Year Questions</h2>
              <p className="text-muted-foreground">MTS + POSTMAN + MAIL GUARD</p>
            </div>

            <div className="bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-900/50 rounded-xl p-4">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                PYQ module coming soon. Real past year questions will be organized by topic for focused practice.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * STUDY TOPIC PAGE — Independent study page for each topic
 * ─────────────────────────────────────────────────────────────────���─── */

interface StudyTopicPageProps {
  topicId: string;
  syllabus: any[];
  onBack: () => void;
}

function StudyTopicPage({ topicId, syllabus, onBack }: StudyTopicPageProps) {
  // Find the topic in syllabus
  const topic = syllabus
    .flatMap((section) => section.topics)
    .find((t) => t.id === topicId);

  if (!topic) return null;

  // Get study content from data (will be fetched from API later)
  const studyContent = getStudyContent(topicId);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground mb-4 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Study Materials
        </button>

        <div>
          <div className="text-sm text-muted-foreground mb-1">
            Topic {topic.num} •{" "}
            <span
              className={
                topic.difficulty === "Easy"
                  ? "text-green-600"
                  : topic.difficulty === "Medium"
                    ? "text-yellow-600"
                    : "text-red-600"
              }
            >
              {topic.difficulty}
            </span>
          </div>
          <h1 className="text-3xl font-bold mb-2">{topic.name}</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Study Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Introduction */}
          <section className="bg-card border border-border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">Introduction</h2>
            <p className="text-foreground leading-relaxed">{studyContent.introduction}</p>
          </section>

          {/* Key Concepts */}
          <section className="bg-card border border-border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">Key Concepts</h2>
            <div className="space-y-4">
              {studyContent.keyConcepts.map((concept, idx) => (
                <div key={idx} className="bg-muted/50 p-4 rounded-lg">
                  <h3 className="font-semibold text-primary mb-2">{concept.title}</h3>
                  <p className="text-sm text-foreground">{concept.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Detailed Explanation */}
          <section className="bg-card border border-border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">Detailed Explanation</h2>
            <div className="space-y-4 text-foreground">
              {studyContent.explanation.map((para, idx) => (
                <p key={idx} className="leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </section>

          {/* Examples */}
          <section className="bg-card border border-border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">Examples</h2>
            <div className="space-y-4">
              {studyContent.examples.map((example, idx) => (
                <div key={idx} className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Example {idx + 1}:</h3>
                  <p className="text-sm text-blue-800 dark:text-blue-200">{example}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Important Points */}
          <section className="bg-card border border-border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">Important Points (Exam Focus)</h2>
            <div className="space-y-2">
              {studyContent.importantPoints.map((point, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">
                    ✓
                  </div>
                  <p className="text-foreground text-sm pt-0.5">{point}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Common Confusions */}
          <section className="bg-card border border-border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">Common Confusions & Clarifications</h2>
            <div className="space-y-4">
              {studyContent.commonConfusions.map((confusion, idx) => (
                <div key={idx} className="bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900/50 p-4 rounded-lg">
                  <h3 className="font-semibold text-orange-900 dark:text-orange-100 mb-2">❌ Confusion:</h3>
                  <p className="text-sm text-orange-800 dark:text-orange-200 mb-3">{confusion.confusion}</p>
                  <h3 className="font-semibold text-green-900 dark:text-green-100 mb-2">✓ Clarification:</h3>
                  <p className="text-sm text-green-800 dark:text-green-200">{confusion.clarification}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Quick Revision */}
          <section className="bg-card border border-border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">Quick Revision (Summary)</h2>
            <div className="bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900/50 p-4 rounded-lg space-y-2">
              {studyContent.quickRevision.map((point, idx) => (
                <p key={idx} className="text-sm text-purple-900 dark:text-purple-100">
                  • {point}
                </p>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Sidebar */}
        <div className="space-y-4">
          {/* Official Source */}
          <div className="bg-card border border-border rounded-xl p-4 sticky top-4">
            <h3 className="font-bold text-sm mb-3 uppercase text-muted-foreground">Official Source</h3>
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-xs text-muted-foreground">Document</span>
                <p className="font-medium text-foreground">Post Office Guide Part I</p>
              </div>
              <div>
                <span className="text-xs text-muted-foreground">Chapter</span>
                <p className="font-medium text-foreground">Postal Operations</p>
              </div>
              <div>
                <span className="text-xs text-muted-foreground">Section</span>
                <p className="font-medium text-foreground">2.1 - Basic Services</p>
              </div>
              <div>
                <span className="text-xs text-muted-foreground">Page</span>
                <p className="font-medium text-foreground">45-52</p>
              </div>
              <button className="w-full mt-3 px-3 py-2 bg-primary/10 text-primary rounded-lg text-xs font-medium hover:bg-primary/20 transition-colors">
                View Official Document
              </button>
            </div>
          </div>

          {/* Related PYQs */}
          <div className="bg-card border border-border rounded-xl p-4">
            <h3 className="font-bold text-sm mb-3 uppercase text-muted-foreground">Related PYQs</h3>
            <p className="text-xs text-muted-foreground">5 questions from past exams</p>
            <button className="w-full mt-3 px-3 py-2 bg-orange-50 dark:bg-orange-950/20 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-900/50 rounded-lg text-xs font-medium hover:bg-orange-100 dark:hover:bg-orange-950/40 transition-colors">
              Practice PYQs
            </button>
          </div>

          {/* Bookmark */}
          <div className="bg-card border border-border rounded-xl p-4">
            <button className="w-full px-3 py-2 bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900/50 rounded-lg text-xs font-medium hover:bg-blue-100 dark:hover:bg-blue-950/40 transition-colors">
              ⭐ Bookmark Topic
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ────────────────────────────────��────────────────────────────────────
 * STUDY CONTENT DATA — Will be moved to backend API
 * ───────────────────────────────────────────────────────────────────── */

function getStudyContent(topicId: string) {
  const contents: Record<string, any> = {
    "01": {
      introduction:
        "The Department of Posts is one of the oldest postal systems in the world, dating back to 1854. It operates under the Ministry of Communications, Government of India. Understanding the organizational structure is fundamental to comprehending how postal services are delivered across the country.",

      keyConcepts: [
        {
          title: "Directorate of Posts",
          description: "The apex body responsible for policy and oversight of all postal services",
        },
        {
          title: "Regional Circles",
          description: "Administrative divisions that oversee postal operations within their jurisdiction",
        },
        {
          title: "Postal Divisions",
          description: "Sub-units under circles responsible for managing post offices",
        },
        {
          title: "Post Offices",
          description: "The basic unit where services are delivered to customers",
        },
      ],

      explanation: [
        "The organizational hierarchy starts from the Department of Posts at the top, which frames policies and guidelines for the entire postal network. Below this are Regional Circles, typically one for each state or major region.",
        "Each circle is headed by a Chief Postmaster General (CPMG) who reports to the Department of Posts. Circles are further divided into divisions, each headed by a Postmaster.",
        "At the grassroots level are individual Post Offices, classified based on their revenue, location, and functions. The largest category includes Head Post Offices (HPOs), Sub Post Offices (SPOs), and Branch Post Offices (BPOs).",
        "Each post office is staffed with postal employees of various cadres including Postmasters, Postal Assistants, Mail Guards, and Multiple Tasking Staff (MTS) employees.",
        "This hierarchical structure ensures efficient delivery of services, accountability, and implementation of departmental policies across the vast postal network.",
      ],

      examples: [
        "The Delhi Circle covers all postal operations in Delhi, with HPOs in major areas and BPOs in residential areas serving local customers.",
        "A village in Maharashtra may have a small SPO that connects to the divisional office in the district, which reports to the Maharashtra Circle.",
        "Large metro cities have multiple divisions to handle the volume of mail and services, while rural areas may have fewer divisions covering larger geographic areas.",
      ],

      importantPoints: [
        "The Department of Posts is under the Ministry of Communications (DoT), Government of India",
        "India is divided into multiple Postal Circles (typically 23-25), each headed by a Chief Postmaster General",
        "Circles are subdivided into Divisions, headed by Postmasters",
        "Three main types of post offices: Head Post Office (HPO), Sub Post Office (SPO), Branch Post Office (BPO)",
        "Postal services are provided through the All India Post (AIP) and specialized services like Speed Post",
        "The organizational structure ensures service reach to even remote areas",
      ],

      commonConfusions: [
        {
          confusion: "All post offices are the same size and provide the same services",
          clarification:
            "Post offices are classified as HPO, SPO, or BPO based on revenue and location. HPOs handle significantly more mail and provide more services than smaller SPOs.",
        },
        {
          confusion: "The Department of Posts reports directly to the Prime Minister",
          clarification:
            "The Department of Posts operates under the Ministry of Communications (DoT), which is a ministry-level organization.",
        },
        {
          confusion: "Each state has only one Postal Circle",
          clarification:
            "Larger states like Maharashtra, Karnataka, and Uttar Pradesh have multiple circles to manage operations effectively.",
        },
      ],

      quickRevision: [
        "Department of Posts → Regional Circles → Postal Divisions → Individual Post Offices",
        "Chief Postmaster General heads each Circle; Postmaster heads each Division",
        "Three types: HPO (Head), SPO (Sub), BPO (Branch) based on size and revenue",
        "24+ Circles cover all of India; reach extends to rural and remote areas",
        "Hierarchical structure ensures accountability and policy implementation",
      ],
    },

    "02": {
      introduction:
        "India Post operates through a carefully classified network of post offices designed to serve different geographical areas and customer bases. Understanding the types of post offices is essential for postal employees as each type has distinct responsibilities, facilities, and service offerings.",

      keyConcepts: [
        {
          title: "Head Post Office (HPO)",
          description: "Large postal centers in cities handling significant mail volume and offering comprehensive services",
        },
        {
          title: "Sub Post Office (SPO)",
          description: "Medium-sized offices serving towns and residential areas with moderate service demand",
        },
        {
          title: "Branch Post Office (BPO)",
          description: "Smaller offices in villages and neighborhoods offering limited but essential postal services",
        },
        {
          title: "Satellite Offices",
          description: "Temporary or small outreach centers extending postal services to underserved areas",
        },
      ],

      explanation: [
        "Head Post Offices (HPOs) are established in major cities and serve as central postal hubs. They handle the largest volume of mail, provide all available postal services including specialized services like Speed Post, and serve as the reporting center for other offices in their division.",
        "Sub Post Offices (SPOs) are typically located in towns and urban residential areas. They handle moderate mail volume and provide most services available at HPOs, though they may have fewer advanced facilities.",
        "Branch Post Offices (BPOs) are the most numerous category, located in villages and neighborhoods. They offer basic postal services and are designed to bring postal reach to the grassroots level.",
        "Classification of post offices is based on factors like revenue earned, area served, population density, and mail volume. The government may upgrade or downgrade a post office based on performance.",
        "Each type of post office is staffed appropriately. HPOs have larger staff with specialized roles, while BPOs may operate with minimal staff.",
      ],

      examples: [
        "Delhi GPO (General Post Office) is one of the oldest and largest HPOs in India, handling millions of mail pieces daily",
        "A post office in Connaught Place, Delhi serves as an SPO handling services for a large urban area with high commercial activity",
        "A village post office in rural Punjab serves about 100-200 households, providing basic mail services and financial services",
      ],

      importantPoints: [
        "HPO (Head Post Office): Major cities, handles highest mail volume, provides all services",
        "SPO (Sub Post Office): Towns, handles moderate mail volume, provides most services",
        "BPO (Branch Post Office): Villages and neighborhoods, offers basic essential services",
        "Classification based on revenue, population, area coverage, and mail volume",
        "Post offices can be upgraded or downgraded based on performance",
        "Different types have different operational hours; HPOs typically open longer hours",
      ],

      commonConfusions: [
        {
          confusion: "All post offices have the same services and facilities",
          clarification:
            "Services vary by type. HPOs offer comprehensive services including advanced services, while BPOs offer essential services only.",
        },
        {
          confusion: "A post office's type is permanent and never changes",
          clarification:
            "Post offices can be upgraded to a higher category or downgraded based on revenue and service metrics.",
        },
        {
          confusion: "BPOs are less important than HPOs",
          clarification:
            "BPOs are crucial for reaching remote and rural areas, ensuring universal postal access as per government policy.",
        },
      ],

      quickRevision: [
        "Three main types: HPO (major cities), SPO (towns), BPO (villages)",
        "HPO: Highest volume, all services, large staff",
        "SPO: Medium volume, most services, medium staff",
        "BPO: Lower volume, basic services, minimal staff",
        "Classification based on revenue, mail volume, and area served",
        "Types can change based on performance metrics",
      ],
    },

    "03": {
      introduction:
        "Business hours of post offices are standardized yet flexible to meet local needs and regulatory requirements. Understanding operational hours is important for both staff scheduling and customer service planning.",

      keyConcepts: [
        {
          title: "Standard Timings",
          description: "Regular business hours established by the Department of Posts",
        },
        {
          title: "Variations by Type",
          description: "Different post office types may have different operational hours",
        },
        {
          title: "Weekend & Holiday Closures",
          description: "Post offices remain closed on specified weekends and national holidays",
        },
        {
          title: "Extended Hours in Cities",
          description: "Some HPOs in metro cities extend hours for customer convenience",
        },
      ],

      explanation: [
        "The standard business hours for most post offices are from 10:00 AM to 5:00 PM on working days. However, these can vary based on the type of post office and local requirements.",
        "Head Post Offices in major cities often have extended hours, opening as early as 8:00 AM and closing as late as 7:00 PM or even later.",
        "Sub Post Offices typically follow standard hours, though some busy ones may open earlier or close later based on customer demand.",
        "Branch Post Offices may have shorter hours, often from 10:00 AM to 4:00 PM, especially in less populated areas.",
        "Post offices remain closed on all national holidays and gazetted holidays specific to each region. Typically, Sunday is a universal holiday.",
        "Some post offices have special arrangements for specific services like passport verification or financial services during extended hours.",
      ],

      examples: [
        "Delhi GPO operates from 8:00 AM to 8:00 PM for most services to accommodate business needs",
        "A typical SPO in Mumbai operates from 9:30 AM to 5:30 PM",
        "A village BPO operates from 10:00 AM to 3:00 PM",
      ],

      importantPoints: [
        "Standard working hours: 10:00 AM to 5:00 PM (varies by office type)",
        "HPOs in metro cities may have extended hours",
        "SPOs typically follow standard hours with possible variations",
        "BPOs may have reduced hours",
        "Post offices closed on Sundays and national holidays",
        "Regional holidays may affect specific office closures",
        "Some services may have separate operating hours",
      ],

      commonConfusions: [
        {
          confusion: "All post offices operate exactly 10 AM to 5 PM",
          clarification:
            "Timings vary by office type and city. Metro HPOs often have extended hours while rural BPOs have shorter hours.",
        },
        {
          confusion: "Post offices never close on weekends",
          clarification:
            "Most post offices are closed on Sundays and national holidays, though some major HPOs may partially operate.",
        },
      ],

      quickRevision: [
        "Standard hours: 10 AM to 5 PM (Monday to Friday/Saturday)",
        "HPOs: Often 8 AM to 7 PM or extended",
        "SPOs: 9:30 AM to 5:30 PM approximately",
        "BPOs: 10 AM to 3-4 PM",
        "Closed on Sundays and national holidays",
        "Extended hours in major cities for special services",
      ],
    },
  };

  return (
    contents[topicId] || {
      introduction: "Content loading...",
      keyConcepts: [],
      explanation: ["This content will be fetched from the backend API."],
      examples: [],
      importantPoints: [],
      commonConfusions: [],
      quickRevision: [],
    }
  );
}
