export type AcademyExam = {
  id: string;
  code: string;
  title: string;
  subtitle?: string;
  status: "active" | "coming_soon";
  sortOrder: number;
};

export type AcademyPaper = {
  id: string;
  examId: string;
  code: string;
  title: string;
  durationMinutes: number;
  maximumMarks: number;
  questionCount: number;
  eligibilityNote?: string;
  contentStatus: "ready" | "requirements_only";
  sortOrder: number;
};

export type AcademyTopic = {
  id: string;
  paperId: string;
  sectionLabel?: string;
  sourceDocumentId?: string;
  sourceLabel: string;
  sourceSection?: string;
  sourcePageReference?: string;
  title: string;
  syllabusText: string;
  questionAllocation?: string;
  contentStatus: string;
  sortOrder: number;
};

export type StudyMaterial = {
  officialExtract?: string;
  extractSourceReference?: string;
  extractPageReference?: string;
  explanationEn?: string;
  explanationHi?: string;
  explanationHinglish?: string;
  learningObjective?: string;
  keyDefinitions?: string;
  exampleText?: string;
  examFocus?: string;
  quickRevision?: string;
  teachingAidLabel?: string;
  teachingAidText?: string;
  verificationStatus: string;
        contentVersion: number;
};

export type TopicVisualBlueprint = {
        id: string;
        topicId: string;
        sourceDocumentId?: string;
        visualKind: "hierarchy" | "process" | "comparison" | string;
        title: string;
        visualData: string;
        sourceBasis?: string;
        verificationStatus: string;
        sortOrder: number;
};

export type AcademyChapterNote = {
        id: string;
        topicId: string;
        sourceDocumentId: string;
        noteKind: "official_note" | "coaching_note" | "current_detail" | "source_boundary" | string;
        title: string;
        body: string;
        sourceReference?: string;
        sourceUrl?: string;
        verificationStatus: string;
        currentFactsAllowed: boolean;
        effectiveDate?: string;
        contentVersion: number;
        sortOrder: number;
};

export type AcademyQuestion = {
  id: string;
  topicId: string;
  questionKind: "verified_pyq" | "practice" | string;
  questionText: string;
  correctAnswer?: string;
  explanation?: string;
  sourceReference?: string;
  verificationStatus: string;
};

export type TopicDetail = {
        topic: AcademyTopic;
        studyMaterial: StudyMaterial;
        visuals: TopicVisualBlueprint[];
        chapterNotes: AcademyChapterNote[];
        questions: AcademyQuestion[];
};

type ApiEnvelope<T> = { status: string; data: T; message?: string };

// The free Render service can take longer than a few seconds to wake before
// the first Academy request. Keep the source reader available through that
// cold start instead of showing an aborted-request fallback prematurely.
export const ACADEMY_REQUEST_TIMEOUT_MS = 20_000;

async function academyRequest<T>(path: string): Promise<T> {
  const controller = new AbortController();
  const timeout = globalThis.setTimeout(() => controller.abort(), ACADEMY_REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(`/api/v1/academy${path}`, { signal: controller.signal, cache: "no-store" });
    const payload = (await response.json()) as ApiEnvelope<T>;
    if (!response.ok) throw new Error(payload.message || "Academy information is unavailable right now.");
    return payload.data;
  } finally {
    globalThis.clearTimeout(timeout);
  }
}

export const academyApi = {
  listExams: () => academyRequest<AcademyExam[]>("/exams"),
  getExam: (code: string) => academyRequest<{ exam: AcademyExam; papers: AcademyPaper[] }>(`/exams/${code}`),
  getSyllabus: (exam = "MTS_PM_MG", paper?: string) => academyRequest<{ exam: AcademyExam; papers: AcademyPaper[]; topics: AcademyTopic[] }>(`/syllabus?exam=${encodeURIComponent(exam)}${paper ? `&paper=${encodeURIComponent(paper)}` : ""}`),
  getTopic: (id: string) => academyRequest<TopicDetail>(`/topics/${id}`),
  listTopics: (exam = "MTS_PM_MG", paper?: string) =>
    academyRequest<AcademyTopic[]>(`/topics?exam=${encodeURIComponent(exam)}${paper ? `&paper=${encodeURIComponent(paper)}` : ""}`),
  listQuestions: (topicId?: string) =>
    academyRequest<AcademyQuestion[]>(`/questions${topicId ? `?topicId=${encodeURIComponent(topicId)}` : ""}`),
};
