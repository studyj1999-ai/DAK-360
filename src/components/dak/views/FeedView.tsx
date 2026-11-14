'use client'

/* DAK 360 — Official notifications feed view (task 2-c) */

import { motion } from 'framer-motion'
import { Calendar } from 'lucide-react'
import { AppShell } from '@/components/dak/AppShell'
import { Card, Pill, SourceLink, ViewHeader, fadeUp } from '@/components/dak/ui/bits'
import { useKnowledge } from '@/components/dak/KnowledgeProvider'
import type { Navigate } from '@/components/dak/types'
import { feedSorted } from '@/lib/knowledge'
import type { FeedItem } from '@/lib/knowledge'

const TAG_TONE: Record<FeedItem['tag'], 'gold' | 'red' | 'green' | 'teal' | 'violet'> = {
  Tariff: 'red',
  Banking: 'green',
  Insurance: 'gold',
  Product: 'teal',
  Notification: 'violet',
}

export default function FeedView({ navigate }: { navigate: Navigate }) {
  const { kb } = useKnowledge()
  const items = feedSorted(kb?.feed.items ?? [])

  return (
    <AppShell
      title="Notifications"
      subtitle="Official feed · verified updates"
      onBack={() => navigate({ name: 'dashboard' })}
      navigate={navigate}
    >
      <div className="flex flex-col gap-5">
        <ViewHeader
          kicker="Official feed"
          title="What changed, and when"
          sub="Tariff revisions, bonus declarations and product launches — each item traced to its official source."
          right={<Pill tone="green">{items.length} sourced updates</Pill>}
        />

        <div className="flex flex-col gap-4">
          {items.map((item, i) => (
            <motion.article
              key={item.id}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: Math.min(i * 0.06, 0.42) }}
            >
              <Card>
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <Pill tone={TAG_TONE[item.tag]}>{item.tag}</Pill>
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
                    <Calendar className="h-3.5 w-3.5 text-[#F5C542]" aria-hidden="true" />
                    <time>{item.date}</time>
                  </p>
                </div>
                <h2 className="mt-3 text-[15px] font-black leading-snug tracking-tight text-white">
                  {item.title}
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-300">{item.summary}</p>
                {item.link && (
                  <div className="mt-3.5">
                    <SourceLink label={item.link.label} href={item.link.href} />
                  </div>
                )}
              </Card>
            </motion.article>
          ))}
        </div>

        <p className="mt-1 text-center text-[10.5px] leading-relaxed text-slate-500">
          DAK-360 summarises official publications; the live source always prevails.
        </p>
      </div>
    </AppShell>
  )
}
