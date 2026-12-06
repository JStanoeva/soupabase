import { ArrowUp } from 'lucide-react'
import { Wordmark } from '../../components/Logo'
import { useKitchen } from '../../lib/kitchen-context'

type Item = { label: string; href: string } | { label: string; action: 'create' | 'boop' | 'equation' }

const GROUPS: { title: string; items: Item[] }[] = [
  {
    title: 'Product',
    items: [
      { label: 'PostgreSwissQL', href: '#database' },
      { label: 'Auth', href: '#auth' },
      { label: 'Realtime Melt', href: '#realtime' },
      { label: 'Bucket Storage', href: '#storage' },
      { label: 'Edge Fonductions', href: '#fonductions' },
      { label: 'AI Chweese', href: '#ai' },
    ],
  },
  {
    title: 'Developers',
    items: [
      { label: 'Recipes', href: '#recipes' },
      { label: 'Kitchen console', href: '#dashboard' },
      { label: 'Performance', href: '#performance' },
      { label: 'Create a soup', action: 'create' },
    ],
  },
  {
    title: 'Resources',
    items: [
      { label: 'Pricing', href: '#pricing' },
      { label: 'Testimonials', href: '#testimonials' },
      { label: 'Literal Mozzarella Model', href: '#performance' },
    ],
  },
  {
    title: 'Community',
    items: [
      { label: 'GitTub', href: '#community' },
      { label: 'Spoon requests', href: '#community' },
      { label: 'Join the movement', href: '#community' },
    ],
  },
  {
    title: 'Cheese Republic',
    items: [
      { label: 'Parmesan Palace', href: '#top' },
      { label: 'Cheesification Equation', action: 'equation' },
      { label: 'Boop the cheese', action: 'boop' },
    ],
  },
]

const linkClass = 'inline-flex min-h-8 items-center text-sm text-muted transition-colors hover:text-cream'

export function Footer() {
  const { openCreate, celebrate, toast } = useKitchen()

  function run(action: 'create' | 'boop' | 'equation') {
    if (action === 'create') openCreate()
    else if (action === 'boop') celebrate('Boop! The cheese has been booped. 🧀')
    else toast('C = (L × S²) / W · solved November 15, 2025. The world became cheese.')
  }

  return (
    <footer className="border-t border-line bg-surface/40" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        Footer
      </h2>
      <div className="container-soup grid grid-cols-2 gap-10 py-16 sm:grid-cols-3 lg:grid-cols-[1.4fr_repeat(5,minmax(0,1fr))]">
        <div className="col-span-2 sm:col-span-3 lg:col-span-1">
          <Wordmark />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">Made with chweese, code, and cosmic smooches.</p>
          <a href="#top" className={`${linkClass} mt-4 gap-1.5`}>
            <ArrowUp className="h-4 w-4" aria-hidden="true" /> Back to the top of the bowl
          </a>
        </div>
        {GROUPS.map((g) => (
          <nav key={g.title} aria-label={g.title}>
            <h3 className="text-sm font-medium text-cream">{g.title}</h3>
            <ul className="mt-3 space-y-1">
              {g.items.map((item) => (
                <li key={item.label}>
                  {'href' in item ? (
                    <a href={item.href} className={linkClass}>
                      {item.label}
                    </a>
                  ) : (
                    <button type="button" onClick={() => run(item.action)} className={`${linkClass} text-left`}>
                      {item.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="container-soup flex flex-col gap-2 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Stellarmelt Dairy &amp; Intelligence.</p>
          <p>Soupabase is a fictional developer-platform parody. Not affiliated with Supabase.</p>
        </div>
      </div>
    </footer>
  )
}
