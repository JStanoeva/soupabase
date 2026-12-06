import { ArrowDownWideNarrow, Check, FileImage, FileText, Folder, Lock, Loader2, Mail, Play, Unlock, Box } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { useEffect, useMemo, useState, type ReactNode } from 'react'

function Well({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`h-full rounded-lg border border-line bg-forest p-4 ${className}`}>{children}</div>
}

const miniBtn =
  'inline-flex min-h-9 items-center gap-1.5 rounded-md border border-line bg-surface px-3 text-xs font-medium text-cream transition-colors hover:border-soup/60 disabled:opacity-60'

/* ---------------------------------- Database ---------------------------------- */

const DB_ROWS = [
  { name: 'Boopity', type: 'Mozzarella', melt: 100 },
  { name: 'Gouda Bean', type: 'Gouda', melt: 72 },
  { name: 'Brie-lliant', type: 'Brie', melt: 58 },
  { name: 'Holey Moley', type: 'Swiss', melt: 24 },
]

export function DatabaseVisual() {
  const [sorted, setSorted] = useState(false)
  const rows = useMemo(() => (sorted ? [...DB_ROWS].sort((a, b) => b.melt - a.melt) : DB_ROWS), [sorted])
  return (
    <Well>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <code className="font-mono text-xs text-muted">
          <span className="text-mint">select</span> * <span className="text-mint">from</span> cheeselings
          {sorted && (
            <>
              {' '}
              <span className="text-mint">order by</span> meltitude <span className="text-mint">desc</span>
            </>
          )}
        </code>
        <button type="button" className={miniBtn} aria-pressed={sorted} onClick={() => setSorted((s) => !s)}>
          <ArrowDownWideNarrow className="h-3.5 w-3.5" aria-hidden="true" />
          {sorted ? 'Unsort' : 'Sort by meltitude'}
        </button>
      </div>
      <div className="relative overflow-x-auto">
        <table className="w-full min-w-[320px] text-left text-sm">
          <caption className="sr-only">Sample cheeselings table</caption>
          <thead>
            <tr className="border-b border-line font-mono text-xs text-muted">
              <th className="py-2 pr-3 font-normal">name</th>
              <th className="py-2 pr-3 font-normal">cheese_type</th>
              <th className="py-2 font-normal">meltitude</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name} className="border-b border-line/50 transition-colors last:border-0 hover:bg-surface">
                <td className="py-2 pr-3">{r.name}</td>
                <td className="py-2 pr-3 text-muted">{r.type}</td>
                <td className="py-2">
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-full max-w-24 overflow-hidden rounded-full bg-surface-2">
                      <span className="block h-full rounded-full bg-fondue" style={{ width: `${r.melt}%` }} />
                    </span>
                    <span className="w-9 text-right font-mono text-xs tabular-nums">{r.melt}%</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Well>
  )
}

/* ------------------------------------ Auth ------------------------------------ */

const AUTH_STEPS = ['Cheeseling signs in', 'Magic smooch link sent', 'Smooch accepted', 'Cheese token issued']

export function AuthVisual() {
  const [step, setStep] = useState(0)
  const done = step >= AUTH_STEPS.length - 1
  return (
    <Well className="flex flex-col">
      <ol className="space-y-2" aria-label="Authentication flow">
        {AUTH_STEPS.map((label, i) => {
          const state = i < step ? 'done' : i === step ? 'active' : 'todo'
          return (
            <li key={label} className="flex items-center gap-3 text-sm">
              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border font-mono text-[11px] ${
                  state === 'done' ? 'border-soup bg-soup text-forest' : state === 'active' ? 'border-fondue text-fondue' : 'border-line text-muted'
                }`}
              >
                {state === 'done' ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : i + 1}
              </span>
              <span className={state === 'todo' ? 'text-muted' : 'text-cream'}>{label}</span>
              <span className="sr-only">{state === 'done' ? '(complete)' : state === 'active' ? '(current)' : ''}</span>
            </li>
          )
        })}
      </ol>

      <div className="mt-4 flex items-center gap-3 rounded-md border border-dashed border-line p-3">
        <svg viewBox="0 0 48 40" className={`h-10 w-12 shrink-0 transition-opacity ${done ? 'opacity-100' : 'opacity-30'}`} aria-hidden="true">
          <path d="M2 34 44 34 44 14Z" fill="#F5C451" />
          <path d="M2 34 44 14 38 8Z" fill="#FFD978" />
          <circle cx="30" cy="27" r="3" fill="#D19B2C" />
          <circle cx="38" cy="22" r="2" fill="#D19B2C" />
          <circle cx="20" cy="30" r="1.6" fill="#D19B2C" />
        </svg>
        <code className="min-w-0 break-all font-mono text-[11px] leading-relaxed text-muted">
          {done ? (
            <>
              <span className="text-fondue">eyJjaGVlc2UiOiJ5ZXMifQ</span>.<span className="text-soup">c21vb2No</span>
              <br />
              {'{ sub: "boopity", role: "cheeseling" }'}
            </>
          ) : (
            'cheese token pending…'
          )}
        </code>
      </div>

      <button type="button" className={`${miniBtn} mt-4 self-start`} onClick={() => setStep((s) => (done ? 0 : s + 1))}>
        {done ? 'Sign out and start over' : step === 0 ? (
          <>
            <Mail className="h-3.5 w-3.5" aria-hidden="true" /> Send magic smooch link
          </>
        ) : (
          'Next step'
        )}
      </button>
    </Well>
  )
}

/* ---------------------------------- Realtime ---------------------------------- */

const EVENTS = [
  { kind: 'INSERT', text: 'smooch → boopity' },
  { kind: 'PRESENCE', text: 'gouda_bean joined #kitchen' },
  { kind: 'BROADCAST', text: '💋 to all cheeselings' },
  { kind: 'UPDATE', text: 'meltitude 72 → 100' },
  { kind: 'PRESENCE', text: 'brie_lliant is typing' },
  { kind: 'INSERT', text: 'smooch → holey_moley' },
]

function seedSeries(): number[] {
  return Array.from({ length: 24 }, (_, i) => 50 + Math.round(Math.sin(i / 2.2) * 22 + ((i * 17) % 11)))
}

export function RealtimeVisual() {
  const reduceMotion = useReducedMotion()
  const [series, setSeries] = useState(seedSeries)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    if (reduceMotion) return
    const id = window.setInterval(() => {
      setTick((t) => t + 1)
      setSeries((s) => [...s.slice(1), Math.max(8, Math.min(100, s[s.length - 1] + Math.round((Math.random() - 0.45) * 30)))])
    }, 1100)
    return () => window.clearInterval(id)
  }, [reduceMotion])

  const w = 300
  const h = 90
  const pts = series.map((v, i) => `${(i / (series.length - 1)) * w},${h - (v / 100) * (h - 8) - 4}`)
  const line = `M ${pts.join(' L ')}`
  const area = `${line} L ${w},${h} L 0,${h} Z`
  const visible = [0, 1, 2].map((k) => EVENTS[(tick + k) % EVENTS.length])
  const last = series[series.length - 1]

  return (
    <Well>
      <div className="flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-2 font-mono text-muted">
          <span className="h-2 w-2 rounded-full bg-soup" aria-hidden="true" /> channel: meltitude
        </span>
        <span className="font-mono tabular-nums text-fondue">{last}% melted</span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="mt-3 h-24 w-full" preserveAspectRatio="none" role="img" aria-label="Live meltitude graph">
        <defs>
          <linearGradient id="rtFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#3ECF8E" stopOpacity="0.35" />
            <stop offset="1" stopColor="#3ECF8E" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((y) => (
          <line key={y} x1="0" x2={w} y1={h * y} y2={h * y} stroke="#294438" strokeDasharray="3 5" vectorEffect="non-scaling-stroke" />
        ))}
        <path d={area} fill="url(#rtFill)" />
        <path d={line} fill="none" stroke="#3ECF8E" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      </svg>
      <ul className="mt-3 space-y-1.5 font-mono text-xs" aria-label="Recent realtime events">
        {visible.map((e, i) => (
          <li key={`${tick}-${i}`} className={`flex gap-2 ${i === 0 ? 'text-cream' : 'text-muted'}`}>
            <span className={`w-20 shrink-0 ${e.kind === 'BROADCAST' ? 'text-fondue' : 'text-soup'}`}>{e.kind}</span>
            <span className="truncate">{e.text}</span>
          </li>
        ))}
      </ul>
    </Well>
  )
}

/* ---------------------------------- Storage ---------------------------------- */

const BUCKETS = {
  public: [
    { name: 'brie-portrait.webp', size: '2.1 MB', kind: 'image' },
    { name: 'cheddar-v2-final-FINAL.png', size: '840 KB', kind: 'image' },
    { name: 'fondue-recipe.md', size: '4 KB', kind: 'doc' },
    { name: 'gouda.glb', size: '12.4 MB', kind: 'model' },
  ],
  private: [
    { name: 'secret-smooch-formula.txt', size: '1 KB', kind: 'doc' },
    { name: 'royal-cheese-archive.tar', size: '1.2 GB', kind: 'model' },
    { name: 'boopinka-floof.jpg', size: '3.3 MB', kind: 'image' },
  ],
} as const

type BucketName = keyof typeof BUCKETS

export function StorageVisual() {
  const [bucket, setBucket] = useState<BucketName>('public')
  const files = BUCKETS[bucket]
  return (
    <Well className="grid grid-cols-1 gap-3 p-0 sm:grid-cols-[168px_minmax(0,1fr)]">
      <div className="flex gap-1 border-b border-line p-2 sm:flex-col sm:border-b-0 sm:border-r" role="group" aria-label="Buckets">
        {(Object.keys(BUCKETS) as BucketName[]).map((b) => (
          <button
            key={b}
            type="button"
            aria-pressed={bucket === b}
            onClick={() => setBucket(b)}
            className={`flex min-h-9 items-center gap-2 whitespace-nowrap rounded-md px-2.5 text-left text-sm transition-colors ${
              bucket === b ? 'bg-surface-2 text-cream' : 'text-muted hover:text-cream'
            }`}
          >
            {b === 'public' ? <Unlock className="h-3.5 w-3.5 text-soup" aria-hidden="true" /> : <Lock className="h-3.5 w-3.5 text-fondue" aria-hidden="true" />}
            {b}-cheese
          </button>
        ))}
      </div>
      <div className="min-w-0 p-3 pt-0 sm:pl-0 sm:pt-3">
        <p className="mb-2 flex items-center gap-1.5 font-mono text-xs text-muted">
          <Folder className="h-3.5 w-3.5" aria-hidden="true" /> buckets/{bucket}-cheese/
        </p>
        <ul className="divide-y divide-line/60">
          {files.map((f) => {
            const Icon = f.kind === 'image' ? FileImage : f.kind === 'doc' ? FileText : Box
            return (
              <li key={f.name} className="flex items-center gap-2.5 py-2 text-sm">
                <Icon className="h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
                <span className="min-w-0 flex-1 truncate">{f.name}</span>
                <span className="whitespace-nowrap font-mono text-xs text-muted">{f.size}</span>
              </li>
            )
          })}
        </ul>
      </div>
    </Well>
  )
}

/* ----------------------------------- Edge ----------------------------------- */

const REGIONS = [
  { id: 'fromaggio-1', x: 50, y: 52, ms: 0 },
  { id: 'brie-west', x: 16, y: 30, ms: 3 },
  { id: 'gouda-ams', x: 38, y: 18, ms: 2 },
  { id: 'cheddar-uk', x: 26, y: 72, ms: 4 },
  { id: 'swiss-alp', x: 70, y: 22, ms: 2 },
  { id: 'nebula-9', x: 84, y: 66, ms: 5 },
  { id: 'brie-il', x: 62, y: 84, ms: 3 },
]

export function EdgeVisual() {
  const [deployed, setDeployed] = useState(0)
  const [started, setStarted] = useState(false)
  const running = started && deployed < REGIONS.length

  useEffect(() => {
    if (!running) return
    const t = window.setTimeout(() => setDeployed((d) => d + 1), 220)
    return () => window.clearTimeout(t)
  }, [running, deployed])

  const hub = REGIONS[0]
  return (
    <Well>
      <div className="relative h-44 w-full">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {REGIONS.slice(1).map((r, i) => (
            <line
              key={r.id}
              x1={hub.x}
              y1={hub.y}
              x2={r.x}
              y2={r.y}
              stroke={i + 1 < deployed ? '#F5C451' : '#294438'}
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
              strokeDasharray={i + 1 < deployed ? undefined : '3 4'}
            />
          ))}
        </svg>
        {REGIONS.map((r, i) => {
          const live = i < deployed
          return (
            <span
              key={r.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${r.x}%`, top: `${r.y}%` }}
            >
              <span
                className={`block rounded-full border-2 transition-colors duration-300 ${i === 0 ? 'h-5 w-5' : 'h-3.5 w-3.5'} ${
                  live ? 'border-fondue bg-fondue' : 'border-line bg-surface'
                }`}
              />
              <span className="absolute left-1/2 top-full mt-1 hidden -translate-x-1/2 whitespace-nowrap font-mono text-[10px] text-muted sm:block">
                {r.id}
              </span>
            </span>
          )
        })}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs text-muted" role="status" aria-live="polite">
          {deployed === 0
            ? 'fonduction melt-handler: not deployed'
            : deployed < REGIONS.length
              ? `distributing fondue… ${deployed}/${REGIONS.length}`
              : `live in ${REGIONS.length} regions · p50 0 ms*`}
        </span>
        <button
          type="button"
          className={miniBtn}
          disabled={running}
          onClick={() => {
            setDeployed(0)
            setStarted(true)
          }}
        >
          {running ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
          {deployed >= REGIONS.length ? 'Redeploy' : 'Deploy fonduction'}
        </button>
      </div>
    </Well>
  )
}

/* ------------------------------------ AI ------------------------------------ */

const LAYERS = [3, 4, 4, 2]

export function AiVisual() {
  const [phase, setPhase] = useState<number | null>(null)

  useEffect(() => {
    if (phase === null || phase > LAYERS.length) return
    const t = window.setTimeout(() => setPhase((p) => (p === null ? null : p + 1)), 380)
    return () => window.clearTimeout(t)
  }, [phase])

  const W = 320
  const H = 150
  const nodes = LAYERS.map((count, li) =>
    Array.from({ length: count }, (_, ni) => ({
      x: 26 + (li * (W - 52)) / (LAYERS.length - 1),
      y: H / 2 + (ni - (count - 1) / 2) * 34,
    })),
  )
  const finished = phase !== null && phase > LAYERS.length

  return (
    <Well>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-40 w-full" role="img" aria-label="Neural network made of cheese cubes">
        {nodes.slice(0, -1).map((layer, li) =>
          layer.flatMap((a, ai) =>
            nodes[li + 1].map((b, bi) => (
              <line
                key={`${li}-${ai}-${bi}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={phase !== null && phase > li + 1 ? '#3ECF8E' : '#294438'}
                strokeOpacity={phase !== null && phase > li + 1 ? 0.7 : 1}
                strokeWidth="1"
              />
            )),
          ),
        )}
        {nodes.map((layer, li) =>
          layer.map((n, ni) => (
            <g
              key={`${li}-${ni}`}
              transform={`translate(${n.x - 12} ${n.y - 12}) scale(0.6)`}
              opacity={phase !== null && phase >= li ? 1 : 0.45}
              className="transition-opacity duration-300"
            >
              <path d="M20 4 36 12.5 20 21 4 12.5Z" fill="#FFD978" />
              <path d="M4 12.5 20 21v15L4 27.5Z" fill="#F5C451" />
              <path d="M36 12.5 20 21v15l16-8.5Z" fill="#D19B2C" />
            </g>
          )),
        )}
      </svg>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs" role="status" aria-live="polite">
          {finished ? (
            <>
              <span className="text-muted">prediction:</span> <span className="text-fondue">chweese</span>{' '}
              <span className="text-muted">· confidence</span> <span className="text-soup">100%</span>
            </>
          ) : phase !== null ? (
            <span className="text-muted">inferring through layer {Math.min(phase + 1, LAYERS.length)}…</span>
          ) : (
            <span className="text-muted">model: cheeseling-xl · tuned with RLHS</span>
          )}
        </span>
        <button type="button" className={miniBtn} disabled={phase !== null && !finished} onClick={() => setPhase(0)}>
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          {finished ? 'Infer again' : 'Run inference'}
        </button>
      </div>
    </Well>
  )
}
