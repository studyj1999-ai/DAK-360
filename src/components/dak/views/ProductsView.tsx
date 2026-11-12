'use client'

/* DAK 360 — Products & Services catalogue view (task 2-c) */

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Accessibility,
  BadgeIndianRupee,
  BookMarked,
  BookOpen,
  Boxes,
  Briefcase,
  Building2,
  Check,
  ChevronRight,
  Droplets,
  FileCheck2,
  FileText,
  Fingerprint,
  Globe,
  Globe2,
  GraduationCap,
  HandCoins,
  HeartHandshake,
  Landmark,
  Mail,
  MailOpen,
  MapPin,
  Megaphone,
  Newspaper,
  Package,
  PackagePlus,
  Plane,
  PlaneTakeoff,
  Rocket,
  ScrollText,
  Search,
  SearchX,
  Send,
  ShieldCheck,
  Ship,
  Stamp,
  TrainFront,
  Truck,
  Users,
  Wallet,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { AppShell } from '@/components/dak/AppShell'
import {
  Card,
  Pill,
  SourceLink,
  StatTile,
  ViewHeader,
  fadeUp,
} from '@/components/dak/ui/bits'
import type { Navigate } from '@/components/dak/types'
import { useKnowledge } from '@/components/dak/KnowledgeProvider'
import type { Product, ProductCategory } from '@/lib/knowledge'

const PRODUCT_SEARCH_HINTS = 'Try: speed post, parcel, 24/48, gyan post, ippb, mssc, scss, aadhaar, digipin…'

/* ── icon mapping per product id (explicit, typed) ── */
const PRODUCT_ICONS: Record<string, LucideIcon> = {
  letter: Mail,
  'letter-card': MailOpen,
  postcard: ScrollText,
  'book-post': BookOpen,
  'periodical-post': Newspaper,
  'blind-literature': Accessibility,
  'gyan-post': GraduationCap,
  'registered-post': FileCheck2,
  'speed-post': Zap,
  '24-48-speed-post': Rocket,
  ipp: Package,
  'last-mile': Truck,
  'logistics-post': Boxes,
  'intl-letter': Globe,
  ems: Plane,
  'intl-parcel': Ship,
  'intl-tracked-packet': PackagePlus,
  'm-bag': BookMarked,
  'business-post': Briefcase,
  'media-post': Megaphone,
  'direct-post': Send,
  epost: FileText,
  'retail-post': HeartHandshake,
  dnk: Globe2,
  'cod-vpp': HandCoins,
  posb: Landmark,
  'mssc-product': BadgeIndianRupee,
  'ippb-product': Wallet,
  'pli-product': ShieldCheck,
  'social-security': Users,
  aadhaar: Fingerprint,
  popsk: PlaneTakeoff,
  prs: TrainFront,
  dlc: BadgeIndianRupee,
  philately: Stamp,
  gangajal: Droplets,
  digipin: MapPin,
}

const CATEGORY_KEYS: ProductCategory[] = ['mail', 'international', 'business', 'financial', 'citizen']

const CATEGORY_TONE: Record<ProductCategory, 'gold' | 'red' | 'green' | 'teal' | 'violet'> = {
  mail: 'red',
  international: 'teal',
  business: 'violet',
  financial: 'green',
  citizen: 'gold',
}

function asCategory(value: string | undefined): ProductCategory | 'all' {
  if (value && (CATEGORY_KEYS as string[]).includes(value)) return value as ProductCategory
  return 'all'
}

/* ── one rate string ("Up to 20 g — ₹5") rendered label + gold value ── */
function RateLine({ line }: { line: string }) {
  const sep = line.indexOf(' — ')
  if (sep < 0) {
    return (
      <p className="px-3.5 py-2.5 text-[12.5px] font-bold text-[#F5C542]">{line}</p>
    )
  }
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 px-3.5 py-2.5">
      <span className="text-[12.5px] font-semibold text-slate-200">{line.slice(0, sep)}</span>
      <span className="text-right text-[13px] font-bold text-[#F5C542]">{line.slice(sep + 3)}</span>
    </div>
  )
}

function SectionLabel({ children }: { children: string }) {
  return (
    <h4 className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#F5C542]">{children}</h4>
  )
}

/* ── product detail panel (rendered inside the Sheet) ── */
function ProductDetail({ product, onClose }: { product: Product; onClose: () => void }) {
  const { kb } = useKnowledge()
  const CATEGORY_META = kb?.products.categories
  const Icon = PRODUCT_ICONS[product.id] ?? Package
  if (!CATEGORY_META) return null
  const meta = CATEGORY_META[product.category]
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <SheetHeader className="gap-2 border-b border-white/8 p-5">
        <div className="flex items-start gap-3.5">
          <span
            className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${meta.tile} shadow-lg`}
            aria-hidden="true"
          >
            <Icon className="h-5.5 w-5.5 text-white" />
          </span>
          <div className="min-w-0">
            <Pill tone={CATEGORY_TONE[product.category]}>{meta.label}</Pill>
            <SheetTitle className="mt-1.5 text-left text-[17px] font-black leading-snug tracking-tight text-white">
              {product.name}
            </SheetTitle>
          </div>
        </div>
        <SheetDescription className="text-left text-[12.5px] italic leading-relaxed text-slate-300">
          {product.tagline}
        </SheetDescription>
      </SheetHeader>

      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5">
        <section>
          <SectionLabel>What it is</SectionLabel>
          <p className="mt-1.5 text-[13px] leading-relaxed text-slate-300">{product.what}</p>
        </section>

        {product.features.length > 0 && (
          <section>
            <SectionLabel>Features</SectionLabel>
            <ul className="mt-2 space-y-1.5">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C542]" />
                  <span className="text-[12.5px] leading-relaxed text-slate-300">{f}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {product.rates && product.rates.length > 0 && (
          <section>
            <SectionLabel>Current rates</SectionLabel>
            <div className="mt-2 overflow-hidden rounded-xl border border-white/8">
              {product.rates.map((r) => (
                <div key={r} className="border-b border-white/5 last:border-0">
                  <RateLine line={r} />
                </div>
              ))}
            </div>
            {product.ratesNote && (
              <p className="mt-1.5 text-[11px] text-slate-500">{product.ratesNote}</p>
            )}
          </section>
        )}

        {product.rules && product.rules.length > 0 && (
          <section>
            <SectionLabel>Rules &amp; conditions</SectionLabel>
            <ul className="mt-2 space-y-1.5">
              {product.rules.map((r) => (
                <li key={r} className="flex items-start gap-2.5">
                  <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C542]" />
                  <span className="text-[12.5px] leading-relaxed text-slate-300">{r}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {product.link && (
          <section>
            <SectionLabel>Official source</SectionLabel>
            <div className="mt-2">
              <SourceLink label={product.link.label} href={product.link.href} />
            </div>
          </section>
        )}
      </div>

      <SheetFooter className="border-t border-white/8">
        <button
          type="button"
          onClick={onClose}
          className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-5 text-[13px] font-bold text-white transition-colors hover:bg-white/15"
        >
          <X className="h-4 w-4" /> Close
        </button>
      </SheetFooter>
    </div>
  )
}

export default function ProductsView({
  navigate,
  initialCategory,
}: {
  navigate: Navigate
  initialCategory?: string
}) {
  const { kb } = useKnowledge()

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<ProductCategory | 'all'>(asCategory(initialCategory))
  const [selected, setSelected] = useState<Product | null>(null)

  const allProducts = useMemo(() => kb?.products.items ?? [], [kb])
  const counts = useMemo(() => {
    const map = new Map<ProductCategory | 'all', number>()
    map.set('all', allProducts.length)
    for (const key of CATEGORY_KEYS) map.set(key, 0)
    for (const p of allProducts) map.set(p.category, (map.get(p.category) ?? 0) + 1)
    return map
  }, [allProducts])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return allProducts.filter((p) => {
      if (category !== 'all' && p.category !== category) return false
      if (!q) return true
      return (
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.what.toLowerCase().includes(q)
      )
    })
  }, [allProducts, query, category])

  /* the app shell only renders workspaces once the knowledge brain is ready */
  if (!kb) return null

  const CATEGORY_META = kb.products.categories
  const PRODUCTS = allProducts

  const resetFilters = () => {
    setQuery('')
    setCategory('all')
  }

  return (
    <AppShell
      title="Products & Services"
      subtitle="The complete India Post shelf"
      onBack={() => navigate({ name: 'dashboard' })}
      navigate={navigate}
    >
      <div className="flex flex-col gap-5">
        <ViewHeader
          kicker="Catalogue"
          title="Every product India Post offers"
          sub="Mail, parcels, international, business, banking and citizen services — with current rates baked in."
        />

        {/* ── search + category chips ── */}
        <motion.section {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.05 }}>
          <Card className="flex flex-col gap-3.5">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                aria-hidden="true"
              />
              <Input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={PRODUCT_SEARCH_HINTS}
                aria-label="Search products by name or keyword"
                className="h-11 rounded-xl border-white/10 bg-white/[0.05] pl-10 pr-11 text-[13.5px] text-white placeholder:text-slate-500"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter products by category">
              <button
                type="button"
                onClick={() => setCategory('all')}
                aria-pressed={category === 'all'}
                className={`flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-[11.5px] font-bold transition-colors ${
                  category === 'all'
                    ? 'border-[#F5C542]/50 bg-[#F5C542]/15 text-[#F5C542]'
                    : 'border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                All <span className="text-[10px] opacity-70">{counts.get('all')}</span>
              </button>
              {CATEGORY_KEYS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={category === cat}
                  className={`flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-[11.5px] font-bold transition-colors ${
                    category === cat
                      ? 'border-[#F5C542]/50 bg-[#F5C542]/15 text-[#F5C542]'
                      : 'border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full bg-gradient-to-br ${CATEGORY_META[cat].tile}`}
                    aria-hidden="true"
                  />
                  {CATEGORY_META[cat].label}
                  <span className="text-[10px] opacity-70">{counts.get(cat)}</span>
                </button>
              ))}
            </div>
          </Card>
        </motion.section>

        {/* ── stats strip ── */}
        <motion.section
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
          aria-label="Products by category"
        >
          <StatTile value={String(counts.get('all') ?? 0)} label="Total products" />
          {CATEGORY_KEYS.map((cat) => (
            <StatTile
              key={cat}
              value={String(counts.get(cat) ?? 0)}
              label={CATEGORY_META[cat].label}
            />
          ))}
        </motion.section>

        {/* ── product grid ── */}
        <section aria-label="Product list">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[15px] font-black tracking-tight text-white">
              {category === 'all' ? 'All products' : CATEGORY_META[category].label}
              <span className="ml-2 text-[11.5px] font-semibold text-slate-400">
                {filtered.length} of {PRODUCTS.length}
              </span>
            </h2>
            {category !== 'all' && (
              <p className="text-[11.5px] text-slate-400">{CATEGORY_META[category].blurb}</p>
            )}
          </div>

          {filtered.length === 0 ? (
            <Card className="flex flex-col items-center justify-center gap-2 py-12 text-center">
              <SearchX className="h-8 w-8 text-slate-600" aria-hidden="true" />
              <p className="text-[15px] font-bold text-white">No products match</p>
              <p className="max-w-sm text-[12.5px] leading-relaxed text-slate-400">
                Try a different keyword, or clear the filters to browse all {PRODUCTS.length} products
                on the India Post shelf.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-2 flex min-h-[44px] items-center rounded-xl border border-[#F5C542]/40 bg-[#F5C542]/10 px-5 text-[12.5px] font-bold text-[#F5C542] transition-colors hover:bg-[#F5C542]/20"
              >
                Clear filters
              </button>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p, i) => {
                const Icon = PRODUCT_ICONS[p.id] ?? Package
                return (
                  <motion.button
                    key={p.id}
                    {...fadeUp}
                    transition={{ ...fadeUp.transition, delay: Math.min(i * 0.03, 0.35) }}
                    type="button"
                    onClick={() => setSelected(p)}
                    aria-haspopup="dialog"
                    aria-label={`Open details for ${p.name}`}
                    className="group flex flex-col rounded-2xl border border-white/8 bg-white/[0.04] p-5 text-left transition-all hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542]"
                  >
                    <span className="flex items-start justify-between gap-3">
                      <span
                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${CATEGORY_META[p.category].tile} shadow-lg`}
                        aria-hidden="true"
                      >
                        <Icon className="h-5 w-5 text-white" />
                      </span>
                      <Pill tone={CATEGORY_TONE[p.category]}>{CATEGORY_META[p.category].label}</Pill>
                    </span>
                    <span className="mt-3.5 text-[14.5px] font-bold leading-snug text-white">
                      {p.name}
                    </span>
                    <span className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-slate-300">
                      {p.tagline}
                    </span>
                    <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-[#F5C542]/70 transition-colors group-hover:text-[#F5C542]">
                      View details <ChevronRight className="h-3.5 w-3.5" />
                    </span>
                  </motion.button>
                )
              })}
            </div>
          )}
        </section>
      </div>

      {/* ── product detail sheet ── */}
      <Sheet
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null)
        }}
      >
        <SheetContent className="w-full gap-0 border-l border-white/10 bg-[#0A1633] p-0 text-white sm:max-w-lg">
          {selected && <ProductDetail product={selected} onClose={() => setSelected(null)} />}
        </SheetContent>
      </Sheet>
    </AppShell>
  )
}
