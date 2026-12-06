import { Check } from 'lucide-react'
import { SectionHeading } from '../../components/SectionHeading'
import { Reveal } from '../../components/Reveal'
import { Button } from '../../components/Button'
import { FictionNote } from '../../components/FictionNote'
import { useKitchen, type Plan } from '../../lib/kitchen-context'

interface Tier {
  name: Plan
  price: string
  period?: string
  audience: string
  features: string[]
  cta: string
  featured?: boolean
}

const TIERS: Tier[] = [
  {
    name: 'Smol Bowl',
    price: 'Free',
    audience: 'For apprentice cheesemakers.',
    features: ['1 soup project', '500 MB cheese storage', '1,000 monthly smooches', 'Community recipes'],
    cta: 'Start cooking',
  },
  {
    name: 'Fondue Pro',
    price: '$25',
    period: '/month',
    audience: 'For serious full-snack developers.',
    features: ['Unlimited soup projects', '100 GB cheese storage', 'Unlimited smooches', 'Advanced melt analytics', 'Priority fondue support'],
    cta: 'Try the Pro bowl',
    featured: true,
  },
  {
    name: 'Galactic Cauldron',
    price: 'Custom',
    audience: 'For enterprise-scale dairy infrastructure.',
    features: ['Distributed galactic cheese clusters', 'Dedicated cheesemakers', 'Interstellar realtime melting', 'Custom service-level fondue agreements'],
    cta: 'Summon a cheesemaker',
  },
]

export function Pricing() {
  const { openCreate } = useKitchen()
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="section border-t border-line/60">
      <div className="container-soup">
        <SectionHeading id="pricing-title" label="Pricing" title="A bowl for every appetite." align="center">
          Start smol, scale to galactic. Every tier includes the sacred law: one smooch, complete melting.
        </SectionHeading>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {TIERS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06} className="min-w-0">
              <article
                aria-labelledby={`tier-${i}`}
                className={`relative flex h-full flex-col rounded-xl border p-7 ${
                  t.featured ? 'border-soup bg-surface-2' : 'border-line bg-surface'
                }`}
              >
                {t.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-soup px-2.5 py-0.5 text-xs font-semibold text-forest">
                    Most melted
                  </span>
                )}
                <h3 id={`tier-${i}`} className="text-lg font-semibold">
                  {t.name}
                </h3>
                <p className="mt-1 text-sm text-muted">{t.audience}</p>
                <p className="mt-6 flex items-baseline gap-1">
                  <span className="text-5xl font-semibold tracking-tight">{t.price}</span>
                  {t.period && <span className="whitespace-nowrap text-muted">{t.period}</span>}
                </p>
                <p className="mt-1 text-xs text-muted">fictional pricing · not for sale</p>
                <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6 text-sm">
                  {t.features.map((f) => (
                    <li key={f} className="flex gap-2.5">
                      <Check className={`mt-0.5 h-4 w-4 shrink-0 ${t.featured ? 'text-fondue' : 'text-soup'}`} aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button variant={t.featured ? 'primary' : 'secondary'} className="mt-8 w-full" onClick={() => openCreate(t.name)}>
                  {t.cta}
                </Button>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <FictionNote>
            Prices are part of the parody. Soupabase sells no subscriptions, takes no payments, and every button opens a
            demo.
          </FictionNote>
        </div>
      </div>
    </section>
  )
}
