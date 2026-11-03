'use client'

import { useCallback, useState } from 'react'
import LandingPreview from '@/components/dak-preview/LandingPreview'
import DashboardView from '@/components/dak/views/DashboardView'
import AcademyView from '@/components/dak/views/AcademyView'
import ChapterReaderView from '@/components/dak/views/ChapterReaderView'
import QuizView from '@/components/dak/views/QuizView'
import ProductsView from '@/components/dak/views/ProductsView'
import RatesView from '@/components/dak/views/RatesView'
import SavingsView from '@/components/dak/views/SavingsView'
import PliView from '@/components/dak/views/PliView'
import IppbView from '@/components/dak/views/IppbView'
import AiChatView from '@/components/dak/views/AiChatView'
import FeedView from '@/components/dak/views/FeedView'
import { KnowledgeProvider, useKnowledge } from '@/components/dak/KnowledgeProvider'
import { useProgress } from '@/hooks/useProgress'
import type { View } from '@/components/dak/types'

/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — single-route app shell.
 * Landing ⇄ dashboard ⇄ every workspace, all inside `/`.
 * All knowledge content is fetched from the backend (/api/knowledge)
 * by the KnowledgeProvider and consumed by the views.
 * ═══════════════════════════════════════════════════════════════════ */

export default function Home() {
  return (
    <KnowledgeProvider>
      <Shell />
    </KnowledgeProvider>
  )
}

function KnowledgeSplash({ error, retry }: { error: string | null; retry: () => void }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#faf7f2] px-6 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#C8102E] to-[#E4572E] text-2xl font-black text-white shadow-lg">
        360
      </div>
      <p className="text-lg font-bold tracking-tight text-neutral-900">
        {error ? 'Could not reach the knowledge base' : 'Loading the verified knowledge base…'}
      </p>
      <p className="max-w-sm text-sm text-neutral-500">
        {error
          ? 'Check your connection and try again — DAK 360 never shows rates it cannot verify.'
          : 'Latest India Post rates, rules and study material are being fetched from the server.'}
      </p>
      {error && (
        <button
          onClick={retry}
          className="mt-1 rounded-full bg-[#C8102E] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a80d26]"
        >
          Retry
        </button>
      )}
    </main>
  )
}

function Shell() {
  const [view, setView] = useState<View>({ name: 'landing' })
  const { kb, ready, error, reload } = useKnowledge()
  const progress = useProgress(kb?.study.chapters ?? [])

  const navigate = useCallback((next: View) => {
    setView(next)
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
  }, [])

  // The landing page needs no knowledge data.
  if (view.name === 'landing') {
    return <LandingPreview onEnter={() => navigate({ name: 'dashboard' })} />
  }

  // Every workspace needs the knowledge brain; show a loader until ready.
  if (!ready || !kb) {
    return <KnowledgeSplash error={error} retry={reload} />
  }

  switch (view.name) {
    case 'dashboard':
      return <DashboardView navigate={navigate} progress={progress} />

    case 'academy':
      return (
        <AcademyView
          navigate={navigate}
          initialSubject={'subjectId' in view ? view.subjectId : undefined}
          progress={progress}
        />
      )

    case 'chapter':
      return (
        <ChapterReaderView
          chapterId={'chapterId' in view ? view.chapterId : ''}
          navigate={navigate}
          progress={progress}
        />
      )

    case 'quiz':
      return (
        <QuizView
          navigate={navigate}
          initialSubject={'subjectId' in view ? view.subjectId : undefined}
          progress={progress}
        />
      )

    case 'products':
      return (
        <ProductsView
          navigate={navigate}
          initialCategory={'category' in view ? view.category : undefined}
        />
      )

    case 'rates':
      return <RatesView navigate={navigate} initialTab={'tab' in view ? view.tab : undefined} />

    case 'savings':
      return (
        <SavingsView
          navigate={navigate}
          initialSchemeId={'schemeId' in view ? view.schemeId : undefined}
        />
      )

    case 'pli':
      return <PliView navigate={navigate} />

    case 'ippb':
      return <IppbView navigate={navigate} />

    case 'ai':
      return <AiChatView navigate={navigate} />

    case 'feed':
      return <FeedView navigate={navigate} />

    default:
      return <LandingPreview onEnter={() => navigate({ name: 'dashboard' })} />
  }
}
