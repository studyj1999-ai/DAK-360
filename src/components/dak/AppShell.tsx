'use client'

/* DAK 360 — AppShell: header + sticky slim footer for in-app views */

import { ArrowLeft, Stamp } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Navigate } from './types'

export function AppShell({
  title,
  subtitle,
  onBack,
  navigate,
  children,
}: {
  title: string
  subtitle?: string
  onBack: () => void
  navigate: Navigate
  children: ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#061029] text-white">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#061029]/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-2.5 px-4 sm:px-6">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to dashboard"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate({ name: 'dashboard' })}
            className="flex min-w-0 items-center gap-2.5 text-left"
            aria-label="DAK 360 home"
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#C8102E] to-[#8f0b20] shadow-lg">
              <Stamp className="h-4 w-4 text-[#F5C542]" />
            </span>
            <span className="min-w-0 leading-none">
              <span className="block truncate text-[14px] font-black tracking-tight">{title}</span>
              {subtitle && (
                <span className="mt-0.5 block truncate text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  {subtitle}
                </span>
              )}
            </span>
          </button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-10 pt-5 sm:px-6">{children}</main>

      <footer className="mt-auto border-t border-white/8 bg-[#050D20]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-3.5 text-center sm:px-6">
          <p className="text-[10.5px] font-semibold text-slate-500">
            DAK 360 · rates verified 3 Nov 2026 · independent study companion — not affiliated with India Post
          </p>
          <button
            type="button"
            onClick={() => navigate({ name: 'landing' })}
            className="text-[10.5px] font-bold text-[#F5C542]/80 transition-colors hover:text-[#F5C542]"
          >
            About DAK-360
          </button>
        </div>
      </footer>
    </div>
  )
}
