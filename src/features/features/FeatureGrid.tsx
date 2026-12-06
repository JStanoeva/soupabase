import { Check, type LucideIcon, Brain, Database, Globe2, HardDrive, Radio, ShieldCheck } from 'lucide-react'
import type { ReactNode } from 'react'
import { SectionHeading } from '../../components/SectionHeading'
import { Reveal } from '../../components/Reveal'
import { AiVisual, AuthVisual, DatabaseVisual, EdgeVisual, RealtimeVisual, StorageVisual } from './FeatureVisuals'

interface Feature {
  id: string
  icon: LucideIcon
  title: string
  tagline: string
  points: string[]
  visual: ReactNode
  span: string
}

const FEATURES: Feature[] = [
  {
    id: 'database',
    icon: Database,
    title: 'PostgreSwissQL Database',
    tagline: 'A relational dairybase for all your chweese.',
    points: ['Relational cheese tables', 'Automatic soup APIs', 'ACID-compliant fondue transactions', 'Infinite fictional chweese scalability'],
    visual: <DatabaseVisual />,
    span: 'lg:col-span-7',
  },
  {
    id: 'auth',
    icon: ShieldCheck,
    title: 'Soupabase Auth',
    tagline: 'Authenticate your cheeselings securely.',
    points: ['Email and password', 'Magic smooch links', 'Social logins', 'Rind-Level Security (RLS)'],
    visual: <AuthVisual />,
    span: 'lg:col-span-5',
  },
  {
    id: 'realtime',
    icon: Radio,
    title: 'Realtime Melt',
    tagline: 'Watch your chweese melt in real time.',
    points: ['Live database subscriptions', 'Broadcast smooches', 'Cheeseling presence', 'Instant meltitude synchronization'],
    visual: <RealtimeVisual />,
    span: 'lg:col-span-5',
  },
  {
    id: 'storage',
    icon: HardDrive,
    title: 'Bucket Storage',
    tagline: 'Store your chweese in actual buckets.',
    points: ['Cheese-compatible object storage', 'Image transformations', 'Private and public buckets', 'CDN-powered cheese delivery'],
    visual: <StorageVisual />,
    span: 'lg:col-span-7',
  },
  {
    id: 'fonductions',
    icon: Globe2,
    title: 'Edge Fonductions',
    tagline: 'Run your logic closer to the chweese.',
    points: ['Serverless fonductions', 'Global fondue distribution', 'TypeSwiss support', 'Low-latency melting'],
    visual: <EdgeVisual />,
    span: 'lg:col-span-6',
  },
  {
    id: 'ai',
    icon: Brain,
    title: 'AI Chweese',
    tagline: 'Intelligence, cultivated organically.',
    points: ['Cheese embeddings', 'Vector soup search', 'Cheeseling inference', 'Reinforcement Learning from Human Smooches (RLHS)'],
    visual: <AiVisual />,
    span: 'lg:col-span-6',
  },
]

export function FeatureGrid() {
  return (
    <section id="features" aria-labelledby="features-title" className="section">
      <div className="container-soup">
        <SectionHeading id="features-title" label="Product" title="Everything you need. One delicious backend.">
          Six ingredients, one bowl. Start with a dairybase, add auth and storage, and stir in realtime when the chweese
          starts moving.
        </SectionHeading>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {FEATURES.map((f, i) => (
            <Reveal key={f.id} delay={(i % 2) * 0.06} className={`${f.span} min-w-0`}>
              <article id={f.id} aria-labelledby={`${f.id}-title`} className="panel group flex h-full scroll-mt-24 flex-col overflow-hidden transition-colors hover:border-soup/40">
                <div className="p-6 pb-0 sm:p-7 sm:pb-0">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-md border border-line bg-forest text-soup">
                      <f.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <h3 id={`${f.id}-title`} className="text-lg font-semibold">
                      {f.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-muted">{f.tagline}</p>
                  <ul className="mt-4 grid gap-x-4 gap-y-1.5 text-sm sm:grid-cols-2">
                    {f.points.map((p) => (
                      <li key={p} className="flex gap-2 text-cream/90">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-soup" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex-1 p-3 pt-0 sm:p-4 sm:pt-0">{f.visual}</div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
