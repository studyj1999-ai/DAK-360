'use client'

import { useState } from 'react'
import LandingPreview from '@/components/dak-preview/LandingPreview'
import DashboardPreview from '@/components/dak-preview/DashboardPreview'

/* DAK 360 preview shell — landing ⇄ dashboard in one route. */
export default function Home() {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing')

  return view === 'landing' ? (
    <LandingPreview onEnter={() => setView('dashboard')} />
  ) : (
    <DashboardPreview onBack={() => setView('landing')} />
  )
}
