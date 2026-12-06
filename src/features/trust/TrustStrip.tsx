import type { ReactNode } from 'react'

/** Original wordmarks for fictional Cheese Republic organisations. */
const MARKS: { name: string; node: ReactNode }[] = [
  {
    name: 'Stellarmelt Dairy & Intelligence',
    node: (
      <span className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <path d="M12 2l2.3 6.5L21 9l-5.3 4.2L17.6 20 12 16.2 6.4 20l1.9-6.8L3 9l6.7-.5z" fill="currentColor" />
          <path d="M8 20.5c1.4-1.2 2.6-1.2 4 0s2.6 1.2 4 0" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </svg>
        <span className="leading-none">
          <span className="block text-[15px] font-semibold tracking-tight">Stellarmelt</span>
          <span className="block text-[10px] uppercase tracking-[0.18em] opacity-80">Dairy & Intelligence</span>
        </span>
      </span>
    ),
  },
  {
    name: 'Cheese Republic',
    node: (
      <span className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <path d="M3 18h18l-1.5-10-4.5 4-3-6-3 6-4.5-4z" fill="currentColor" />
          <circle cx="9" cy="15" r="1.3" className="fill-forest" />
          <circle cx="14.5" cy="14.2" r="1" className="fill-forest" />
        </svg>
        <span className="text-[17px] font-bold italic tracking-tight">Cheese Republic</span>
      </span>
    ),
  },
  {
    name: 'Royal Intelligence Laboratory',
    node: (
      <span className="flex items-center gap-2">
        <span className="grid h-7 w-9 place-items-center rounded-sm border-2 border-current font-mono text-[11px] font-bold">RIL</span>
        <span className="text-[13px] font-medium leading-tight">
          Royal Intelligence
          <br />
          Laboratory
        </span>
      </span>
    ),
  },
  {
    name: 'Mozzarella Labs',
    node: (
      <span className="flex items-center gap-1.5">
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="12" r="4" fill="currentColor" />
        </svg>
        <span className="text-[17px] font-light tracking-tight">
          mozzarella<span className="font-semibold">labs</span>
        </span>
      </span>
    ),
  },
  {
    name: 'Fondue Foundation',
    node: (
      <span className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <path d="M4 10h16l-1.5 7a3 3 0 0 1-3 2.4h-7a3 3 0 0 1-3-2.4z" fill="currentColor" />
          <path d="M14 3l-3 7M18 4l-4 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <span className="font-mono text-[15px] font-semibold">fondue.foundation</span>
      </span>
    ),
  },
]

export function TrustStrip() {
  return (
    <section aria-labelledby="trust-title" className="border-y border-line/60 bg-surface/40 py-12">
      <div className="container-soup">
        <h2 id="trust-title" className="text-center text-sm text-muted">
          Trusted by the finest cheesemakers in the Meltiverse.
        </h2>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
          {MARKS.map((m) => (
            <li key={m.name} className="text-muted/80 transition-colors hover:text-cream" title={m.name}>
              <span className="sr-only">{m.name}</span>
              <span aria-hidden="true">{m.node}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center text-xs text-muted/70">All organisations shown are fictional residents of the Cheese Republic.</p>
      </div>
    </section>
  )
}
