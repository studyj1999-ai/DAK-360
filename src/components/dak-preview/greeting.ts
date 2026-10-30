'use client'

import { useEffect, useState } from 'react'
import { MoonStar, Sparkles, Sun, Sunrise, Sunset } from 'lucide-react'

/* ═══════════════════════════════════════════════════════════════════
 * Time-aware greetings — the answer to "why always Good morning?"
 *
 * Four time bands, each with its own gradient + icon, and THREE
 * rotating sub-lines per band. The line is picked by
 * (day of year + hour), so:
 *   - the greeting matches the actual time of day
 *   - it changes through the day, not just once
 *   - it feels fresh on a new day without being random on every render
 * Lines carry a light postal flavour — warm, not cringe.
 * ═══════════════════════════════════════════════════════════════════ */

export type BandId = 'morning' | 'afternoon' | 'evening' | 'night'

export interface GreetingBand {
  id: BandId
  title: string
  icon: typeof Sun
  /** banner gradient (tailwind classes) */
  gradient: string
  /** soft glow behind the banner */
  glow: string
  /** icon tile colour */
  tile: string
  subLines: string[]
}

export const GREETING_BANDS: Record<BandId, GreetingBand> = {
  morning: {
    id: 'morning',
    title: 'Good morning',
    icon: Sunrise,
    gradient: 'from-[#F59E0B] via-[#EA580C] to-[#C2410C]',
    glow: 'rgba(245,158,11,0.20)',
    tile: 'from-amber-400 to-orange-500',
    subLines: [
      'A fresh day — like a fresh counter sheet.',
      'First dispatch of the day: your goals.',
      'The mail never waits, and neither do dreams.',
    ],
  },
  afternoon: {
    id: 'afternoon',
    title: 'Good afternoon',
    icon: Sun,
    gradient: 'from-[#0D9488] via-[#0F766E] to-[#065F46]',
    glow: 'rgba(13,148,136,0.20)',
    tile: 'from-teal-400 to-emerald-500',
    subLines: [
      'Half the day sorted — like the morning mail.',
      'Steady hands, steady counter.',
      'The afternoon batch is moving — so are you.',
    ],
  },
  evening: {
    id: 'evening',
    title: 'Good evening',
    icon: Sunset,
    gradient: 'from-[#EA580C] via-[#E11D48] to-[#9F1239]',
    glow: 'rgba(225,29,72,0.18)',
    tile: 'from-orange-400 to-rose-500',
    subLines: [
      'Evening round-up — one chapter closer.',
      "The day's dispatch is done. Yours is next.",
      'Sunset shift: revise what the day taught you.',
    ],
  },
  night: {
    id: 'night',
    title: 'Good night',
    icon: MoonStar,
    gradient: 'from-[#5B21B6] via-[#6D28D9] to-[#4C1D95]',
    glow: 'rgba(124,58,237,0.18)',
    tile: 'from-violet-400 to-fuchsia-500',
    subLines: [
      'Late shift? Revision is a quiet friend.',
      'Stars out, notes out.',
      'One page tonight beats two tomorrow.',
    ],
  },
}

export function bandOfHour(hour: number): BandId {
  if (hour >= 5 && hour < 12) return 'morning'
  if (hour >= 12 && hour < 17) return 'afternoon'
  if (hour >= 17 && hour < 21) return 'evening'
  return 'night'
}

function dayOfYear(d: Date): number {
  return Math.floor((d.getTime() - new Date(d.getFullYear(), 0, 0).getTime()) / 86_400_000)
}

export interface GreetingState {
  band: GreetingBand
  /** e.g. "Good morning, Aspirant" */
  headline: string
  /** the rotating sub-line */
  sub: string
  /** live clock string HH:MM:SS */
  clock: string
  /** e.g. "Thursday, 30 October" */
  dateLabel: string
}

function compute(name: string): GreetingState {
  const now = new Date()
  const band = GREETING_BANDS[bandOfHour(now.getHours())]
  const idx = (dayOfYear(now) + now.getHours()) % band.subLines.length
  return {
    band,
    headline: `${band.title}, ${name}`,
    sub: band.subLines[idx],
    clock: now.toLocaleTimeString('en-IN', { hour12: false }),
    dateLabel: now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }),
  }
}

/** Live clock + honest greeting — re-evaluates every second so the
 * clock ticks and the greeting switches bands exactly on time. */
export function useGreeting(name: string): GreetingState {
  const [state, setState] = useState<GreetingState>(() => compute(name))
  useEffect(() => {
    const t = setInterval(() => setState(compute(name)), 1_000)
    return () => clearInterval(t)
  }, [name])
  return state
}

/* Small helper for the "greeting changes with time" demo chip — lets a
 * reviewer preview what each band looks like without waiting for sunset. */
export const BAND_ORDER: BandId[] = ['morning', 'afternoon', 'evening', 'night']
export { Sparkles }
