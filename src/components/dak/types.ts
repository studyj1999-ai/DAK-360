/* DAK 360 — shared view contracts */

export type View =
  | { name: 'landing' }
  | { name: 'dashboard' }
  | { name: 'academy'; subjectId?: string }
  | { name: 'chapter'; chapterId: string }
  | { name: 'quiz'; subjectId?: string }
  | { name: 'products'; category?: string }
  | { name: 'rates'; tab?: string }
  | { name: 'savings'; schemeId?: string }
  | { name: 'pli' }
  | { name: 'ippb' }
  | { name: 'ai' }
  | { name: 'feed' }

export type Navigate = (view: View) => void
