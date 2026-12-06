import { BookOpen } from 'lucide-react'
import { Button, LinkButton } from '../../components/Button'
import { Reveal } from '../../components/Reveal'
import { useKitchen } from '../../lib/kitchen-context'

function FondueBowl() {
  return (
    <svg viewBox="0 0 320 240" className="h-auto w-full max-w-[340px]" aria-hidden="true">
      <defs>
        <radialGradient id="ctaGlow" cx="0.5" cy="0.45" r="0.5">
          <stop offset="0" stopColor="#F5C451" stopOpacity="0.45" />
          <stop offset="0.55" stopColor="#F5C451" stopOpacity="0.08" />
          <stop offset="1" stopColor="#F5C451" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ctaBowl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3ECF8E" />
          <stop offset="1" stopColor="#1C8558" />
        </linearGradient>
        <radialGradient id="ctaFondue" cx="0.45" cy="0.4" r="0.75">
          <stop offset="0" stopColor="#FFE9A8" />
          <stop offset="0.55" stopColor="#F5C451" />
          <stop offset="1" stopColor="#D19B2C" />
        </radialGradient>
      </defs>
      <ellipse cx="160" cy="120" rx="160" ry="120" fill="url(#ctaGlow)" />
      <g stroke="#F0FAF4" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.45">
        <path className="animate-steam" d="M130 70c-10-13 10-21 0-35s8-21 0-32" />
        <path className="animate-steam [animation-delay:1.1s]" d="M160 64c-10-13 10-21 0-35s8-21 0-32" />
        <path className="animate-steam [animation-delay:2.2s]" d="M190 70c-10-13 10-21 0-35s8-21 0-32" />
      </g>
      <ellipse cx="160" cy="218" rx="78" ry="8" fill="#000" opacity="0.45" />
      <rect x="126" y="196" width="68" height="14" rx="5" fill="#1C8558" />
      <path d="M62 112h196a98 92 0 0 1-196 0Z" fill="url(#ctaBowl)" />
      <path d="M78 140a86 78 0 0 0 40 52" stroke="#82E8B6" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.5" />
      <path d="M168 132 150 162h12l-5 24 20-32h-12z" fill="#0D1512" opacity="0.85" />
      <ellipse cx="160" cy="112" rx="98" ry="19" fill="#2BB57A" />
      <ellipse cx="160" cy="113" rx="88" ry="15" fill="url(#ctaFondue)" />
      <circle cx="128" cy="111" r="4" fill="#FFF1C2" />
      <circle cx="186" cy="116" r="3" fill="#FFF1C2" />
      <path d="M150 99c6-4 14-4 20 0" stroke="#FFF1C2" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.8" />
    </svg>
  )
}

export function FinalCta() {
  const { openCreate } = useKitchen()
  return (
    <section id="cta" aria-labelledby="cta-title" className="relative overflow-hidden border-t border-line/60 py-24 sm:py-32">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black,transparent)]" aria-hidden="true" />
      <Reveal className="container-soup relative grid place-items-center text-center">
        <FondueBowl />
        <h2 id="cta-title" className="mt-8 text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-6xl">
          Your next great app is <span className="text-fondue">simmering.</span>
        </h2>
        <p className="mt-5 max-w-xl text-lg text-muted">Stop configuring infrastructure. Start cooking.</p>
        <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Button onClick={() => openCreate()} className="px-6">
            Create your first soup
          </Button>
          <LinkButton href="#recipes" variant="secondary" className="px-6">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Explore the recipes
          </LinkButton>
        </div>
        <p className="mt-10 font-mono text-xs text-muted/80">
          <span className="text-mint">&lt;div</span> className=<span className="text-fondue">"grid place-items-center"</span>
          <span className="text-mint">&gt;</span> ← this div is centered. You're welcome, Tora.
        </p>
      </Reveal>
    </section>
  )
}
