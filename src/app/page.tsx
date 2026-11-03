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
import { useProgress } from '@/hooks/useProgress'
import type { View } from '@/components/dak/types'

/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — single-route app shell.
 * Landing ⇄ dashboard ⇄ every workspace, all inside `/`.
 * ═══════════════════════════════════════════════════════════════════ */

export default function Home() {
  const [view, setView] = useState<View>({ name: 'landing' })
  const progress = useProgress()

  const navigate = useCallback((next: View) => {
    setView(next)
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
  }, [])

  switch (view.name) {
    case 'landing':
      return <LandingPreview onEnter={() => navigate({ name: 'dashboard' })} />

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
