package knowledge

// InitStore loads all knowledge into memory.
// Called once at startup before routes are registered.
func InitStore() {
        s := &Store{
                Chapters: make(map[string]*Chapter),
        }

        loadSyllabus(&s.Syllabus)
        loadChapter01(s)
        loadChapter02(s)
        loadChapter03(s)
        loadChapter04(s)
        loadChapter05(s)
        loadChapter06(s)

        GlobalStore = s
}

func loadSyllabus(s *SyllabusConfig) {
        *s = SyllabusConfig{
                Title:           "MTS / Postman / Mail Guard - Full Exam",
                Description:     "Combined Paper I + Paper II syllabus per 2025 pattern",
                DurationMinutes: 90,
                TotalQuestions:  80,
                TotalMarks:      110,
                NegativeMarking: "0.25 marks per wrong answer",
                Papers: []Paper{
                        {
                                Code: "PAPER_I", Name: "Paper I - Basic Postal Knowledge & General Awareness",
                                Duration: 60, Marks: 60,
                                Sections: []Section{
                                        {
                                                Name: "Part A - Postal Knowledge & Operations", Questions: 30, MarksPerQuestion: 1,
                                                Topics: []string{
                                                        "Organization of the Department", "Types of Post Offices (HO/SO/BO/GPO)",
                                                        "Business Hours & Late Fee", "Payment of Postage (Stamps/Franking/Cash)",
                                                        "Packing, Sealing, Posting Rules", "Methods of Address & PIN Code",
                                                        "Post Boxes and Post Bags", "Letter Box Attendant Duties",
                                                        "Official Postal Articles", "Prohibited Postal Articles",
                                                        "Products: Mails, Banking, Remittances, Insurance, Stamps",
                                                        "Postal Manual Vol V Definitions", "Bag Office System (UBO/DBO/CBO)",
                                                        "Due Mails vs Unusual Mails", "Mail Abstract M.42/M.43",
                                                        "Postal Manual Vol VII Portfolio Contents", "Daily Report M.S.83",
                                                        "Mail Guard / Mail Agent Duties", "Transit Bag Closing Rules",
                                                        "IT Modernization 2.0 (UI/AI/MI, NOC, ECMS, AEPS, Post Bot)",
                                                },
                                        },
                                        {
                                                Name: "Part B - General Awareness & Arithmetic", Questions: 20, MarksPerQuestion: 2,
                                                Topics: []string{
                                                        "Indian Geography (Rivers, Mountains, States/Capitals)",
                                                        "Indian Civics (Fundamental Rights/Duties)",
                                                        "Freedom Struggle", "Indian Culture",
                                                        "BODMAS", "Percentage", "Profit & Loss",
                                                        "Simple Interest", "Average", "Time & Work",
                                                        "Time & Distance", "Unitary Method",
                                                },
                                        },
                                },
                        },
                        {
                                Code: "PAPER_II", Name: "Paper II - Knowledge of Postal Operations (Postman/Mail Guard only)",
                                Duration: 30, Marks: 50,
                                Sections: []Section{
                                        {
                                                Name: "Postal Operations", Questions: 25, MarksPerQuestion: 2,
                                                Topics: []string{
                                                        "Delivery of Mails (Clauses 35-42)", "Refusal and Return of Articles",
                                                        "Insured Articles (Clauses 43-57)", "VPP Articles (Clauses 58-72)",
                                                        "Registered Articles (Clauses 72-82)", "Money Order Service",
                                                        "Speed Post and EMS", "Sorting Procedures (Vol VII)",
                                                        "Transit Bag Operations (Vol VII)", "Mail Guard Duties (Vol VII)",
                                                        "Postman Beat System (Vol VI Part III)", "Delivery Receipts and Returns",
                                                        "Portfolio Contents (Vol VII Rule 22)", "Daily Report M.S.83",
                                                },
                                        },
                                },
                        },
                },
        }
}