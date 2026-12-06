import { GitFork, GitMerge, GitPullRequest, Package, Scale, Star, Users, Check, type LucideIcon } from 'lucide-react'
import { useMemo, useState } from 'react'
import { SectionHeading } from '../../components/SectionHeading'
import { Reveal } from '../../components/Reveal'
import { Button } from '../../components/Button'
import { useKitchen } from '../../lib/kitchen-context'

const PILLARS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: GitFork, title: 'GitTub recipetories', text: 'Every recipe is public, forkable, and lightly seasoned.' },
  { icon: GitPullRequest, title: 'Spoon requests', text: 'Propose a change, get a taste test, merge when it melts.' },
  { icon: Users, title: 'Community recipes', text: 'Starters, templates and side dishes from cheesemakers everywhere.' },
  { icon: Package, title: 'Snackage management', text: 'Install, update and nibble dependencies responsibly.' },
  { icon: GitMerge, title: 'Melt conflict resolution', text: 'When two cheeses edit one line, we fondue them together.' },
  { icon: Scale, title: 'MIT license', text: 'Melt Into Tora. Free to use, share and smooch.' },
]

interface FeedItem {
  id: number
  who: string
  action: string
  target: string
  when: string
}

const FEED: FeedItem[] = [
  { id: 1, who: 'curdius-maximus', action: 'opened spoon request', target: '#1212 Add raclette adapter', when: '4m' },
  { id: 2, who: 'cheeseling-2-smol', action: 'published snackage', target: '@soupabase/nibble 2.0', when: '22m' },
  { id: 3, who: 'professor-chweese', action: 'resolved a melt conflict in', target: 'fondue/core.ts', when: '1h' },
  { id: 4, who: 'boopinka', action: 'reviewed', target: '#1209 with "meow" (approved)', when: '2h' },
]

/** Deterministic pseudo-random contribution levels, so every visit melts the same. */
function contributionLevels(): number[] {
  let seed = 1212
  return Array.from({ length: 7 * 30 }, (_, i) => {
    seed = (seed * 9301 + 49297) % 233280
    const r = seed / 233280
    const weekBoost = Math.sin(i / 18) * 0.25
    const v = r + weekBoost
    return v > 0.95 ? 4 : v > 0.75 ? 3 : v > 0.5 ? 2 : v > 0.3 ? 1 : 0
  })
}

const LEVEL_COLORS = ['#22352b', '#1f4a36', '#2a8a5e', '#3ECF8E', '#F5C451']

export function Community() {
  const { celebrate } = useKitchen()
  const levels = useMemo(() => contributionLevels(), [])
  const [joined, setJoined] = useState(false)
  const feed: FeedItem[] = joined ? [{ id: 0, who: 'you', action: 'joined', target: 'the open-soup movement 🧀', when: 'now' }, ...FEED] : FEED

  return (
    <section id="community" aria-labelledby="community-title" className="section border-t border-line/60 bg-surface/30">
      <div className="container-soup">
        <SectionHeading id="community-title" label="Open soup" title="Better infrastructure starts with a better recipe.">
          Soupabase is cooked in the open on GitTub, by a community of cheesemakers who believe every backend deserves a
          warm bowl.
        </SectionHeading>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <Reveal>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
              {PILLARS.map((p) => (
                <li key={p.title}>
                  <p.icon className="h-5 w-5 text-soup" aria-hidden="true" />
                  <h3 className="mt-3 font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{p.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button
                onClick={() => {
                  if (!joined) {
                    setJoined(true)
                    celebrate('Welcome to the open-soup movement! 🧀')
                  }
                }}
                aria-pressed={joined}
                className="px-6"
              >
                {joined ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" /> You joined the movement
                  </>
                ) : (
                  'Join the open-soup movement'
                )}
              </Button>
              <span className="inline-flex items-center gap-1.5 font-mono text-sm text-muted">
                <Star className="h-4 w-4 text-fondue" aria-hidden="true" />
                {joined ? '12,121' : '12,120'} stars
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="panel min-w-0 overflow-hidden">
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <p className="font-mono text-sm">
                soupabase<span className="text-muted">/</span>soupabase
              </p>
              <span className="font-mono text-xs text-muted">2,847 spoon requests this year</span>
            </div>
            <div className="px-5 py-5">
              <div
                className="grid grid-flow-col grid-rows-7 gap-[3px]"
                style={{ gridTemplateColumns: 'repeat(30, minmax(0, 1fr))' }}
                role="img"
                aria-label="Contribution graph: steady daily commits over the last 30 weeks"
              >
                {levels.map((lvl, i) => (
                  <span key={i} className="aspect-square rounded-[2px]" style={{ background: LEVEL_COLORS[lvl] }} />
                ))}
              </div>
              <div className="mt-3 flex items-center justify-end gap-1.5 text-xs text-muted">
                less
                {LEVEL_COLORS.map((c) => (
                  <span key={c} className="h-3 w-3 rounded-[2px] border border-line/60" style={{ background: c }} aria-hidden="true" />
                ))}
                more cheese
              </div>
            </div>
            <ul className="divide-y divide-line/60 border-t border-line" aria-live="polite">
              {feed.map((f) => (
                <li key={f.id} className="flex items-start gap-3 px-5 py-3 text-sm">
                  <span className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full font-mono text-[11px] ${f.who === 'you' ? 'bg-fondue text-forest' : 'bg-surface-2 text-mint'}`}>
                    {f.who.slice(0, 2)}
                  </span>
                  <p className="min-w-0 flex-1">
                    <span className="font-medium">{f.who}</span> <span className="text-muted">{f.action}</span>{' '}
                    <span className="break-words font-mono text-[13px] text-cream">{f.target}</span>
                  </p>
                  <span className="shrink-0 font-mono text-xs text-muted">{f.when}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
