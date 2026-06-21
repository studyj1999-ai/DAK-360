/**
 * PHASE 4: DAK Platform
 * Static Backend Data Store for India Post Knowledge Base, Exam Materials, and Logistics Data
 */

export interface PostalManual {
  id: string;
  title: string;
  description: string;
  url?: string;
  sections: string[];
}

export interface PostalExamMaterial {
  examName: string;
  eligibility: string;
  syllabus: {
    paper: string;
    topics: string[];
  }[];
  videoResources: {
    title: string;
    channel: string;
    url: string;
    topic: string;
  }[];
}

export const IndiaPostDataStore = {
  /**
   * Core Postal Manuals and Regulations
   */
  manuals: [
    {
      id: "po_guide_part_1",
      title: "PO Guide Part I",
      description: "Rules relating to the inland post, types of letters, parcels, prohibited articles, etc.",
      sections: ["Control", "General Regulations", "Letters", "Parcels", "Registration", "Insurance"]
    },
    {
      id: "po_guide_part_2",
      title: "PO Guide Part II",
      description: "Rules relating to the foreign post.",
      sections: ["Foreign Post Definitions", "Letter Post", "Parcel Post", "Customs Control"]
    },
    {
      id: "postal_manual_vol_v",
      title: "Postal Manual Volume V",
      description: "General regulations regarding the working of Post Offices.",
      sections: ["Definitions", "Miscellaneous Rules", "Mails", "Investigation"]
    },
    {
      id: "postal_manual_vol_vi",
      title: "Postal Manual Volume VI (Parts I, II, III)",
      description: "Detailed rules relating to the working of Head, Sub and Branch Post Offices.",
      sections: ["Money Orders", "Savings Bank", "Cash Certificates", "Mails Handling"]
    },
    {
      id: "postal_manual_vol_vii",
      title: "Postal Manual Volume VII",
      description: "Rules relating to RMS (Railway Mail Service).",
      sections: ["RMS Working", "Sorting", "Transit Sections", "Mail Offices"]
    },
    {
      id: "it_modernization",
      title: "IT Modernization Project 2.0",
      description: "Framework and operating procedures for digital postal services (CSI, DARPAN, etc.).",
      sections: ["Core System Integrator (CSI)", "Data Centre (DC) and DR", "DARPAN (Rural ICT)"]
    }
  ] as PostalManual[],

  /**
   * Departmental Examinations (e.g., LDC, Inspector, GDS to PA/SA)
   */
  exams: [
    {
      examName: "GDS to PA / SA (Postal Assistant / Sorting Assistant)",
      eligibility: "Gramin Dak Sevak (GDS) with a minimum of 5 years of regular engagement.",
      syllabus: [
        {
          paper: "Paper-I (Basic Postal Knowledge and General Awareness)",
          topics: [
            "PO Guide Part I",
            "Postal Manual Volume V",
            "IT Modernization Project",
            "General Knowledge (Geography, Civics, General Science, Current Affairs)",
            "Basic Arithmetic"
          ]
        },
        {
          paper: "Paper-II (Language Test)",
          topics: [
            "Translation from English to Local Language",
            "Translation from Local Language to English",
            "Letter Writing",
            "Paragraph/Short Essay"
          ]
        },
        {
          paper: "Paper-III (Data Entry Skill Test - DEST)",
          topics: ["Computer keystroke speed test (15 mins)"]
        }
      ],
      videoResources: [
        {
          title: "PO Guide Part 1 - Complete Crash Course for PA/SA Exam",
          channel: "Postal Study Classes",
          url: "https://www.youtube.com/results?search_query=PO+Guide+Part+1+Postal+Exam",
          topic: "PO Guide Part I"
        },
        {
          title: "IT Modernization Project Complete Details for Departmental Exam",
          channel: "India Post Exam Prep",
          url: "https://www.youtube.com/results?search_query=India+Post+IT+Modernization+Project",
          topic: "IT Modernization Project"
        },
        {
          title: "Volume V Definitions - GDS to Postman/PA Exam",
          channel: "Postal Network",
          url: "https://www.youtube.com/results?search_query=Postal+Manual+Volume+V",
          topic: "Postal Manual Volume V"
        },
        {
          title: "General Knowledge Top 100 MCQs for Postal Exams",
          channel: "Smart GDS Study",
          url: "https://www.youtube.com/results?search_query=General+Knowledge+MCQs+Postal+Exams",
          topic: "General Awareness"
        }
      ]
    },
    {
      examName: "Inspector of Posts (IP)",
      eligibility: "Officials working in PA/SA, LSG, HSG II, HSG I with relevant years of service.",
      syllabus: [
        {
          paper: "Paper I",
          topics: ["PO Guide Part I & II", "Postal Manual Volume V", "Postal Manual Volume VI", "Branch Post Office Rules"]
        },
        {
          paper: "Paper II",
          topics: ["Postal Manual Volume VII", "Postal Manual Volume VIII", "Foreign Post Manual"]
        }
      ],
      videoResources: [
        {
          title: "Inspector of Posts (IPO) Exam Preparation Strategy",
          channel: "Postal Exams Hub",
          url: "https://www.youtube.com/results?search_query=Inspector+of+Posts+IPO+Exam+Preparation",
          topic: "General Strategy"
        },
        {
          title: "Foreign Post Manual (PO Guide Part 2) MCQs for IPO Exam",
          channel: "Learn India Post",
          url: "https://www.youtube.com/results?search_query=Foreign+Post+Manual+PO+Guide+Part+2+IPO+Exam",
          topic: "PO Guide Part II"
        }
      ]
    }
  ] as PostalExamMaterial[],

  /**
   * India Post Payments Bank (IPPB) Integration Specs
   */
  ippbData: {
    services: [
      "Digital Savings Account",
      "Domestic Money Transfer (DMT)",
      "Direct Benefit Transfer (DBT)",
      "Aadhaar Enabled Payment System (AePS)",
      "Doorstep Banking"
    ],
    agentGuidelines: "All Gramin Dak Sevaks (GDS) act as IPPB endpoints via micro-ATMs and biometric devices."
  }
};
