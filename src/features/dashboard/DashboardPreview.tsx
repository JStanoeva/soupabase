import { motion, useReducedMotion } from 'motion/react'
import {
  BarChart3,
  ChevronsUpDown,
  GitBranch,
  HardDrive,
  Heart,
  LayoutDashboard,
  Radio,
  ScrollText,
  Search,
  Table2,
  type LucideIcon,
} from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'
import { INITIAL_CHEESELINGS, type Cheeseling } from '../../data/cheeselings'
import { SectionHeading } from '../../components/SectionHeading'
import { Reveal } from '../../components/Reveal'
import { LogoMark } from '../../components/Logo'
import { ShyCheeseling } from './ShyCheeseling'

type PanelKey = 'overview' | 'table' | 'realtime' | 'storage' | 'analytics' | 'logs'

const NAV: { key: PanelKey; label: string; icon: LucideIcon }[] = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard },
  { key: 'table', label: 'Table editor', icon: Table2 },
  { key: 'realtime', label: 'Realtime', icon: Radio },
  { key: 'storage', label: 'Storage', icon: HardDrive },
  { key: 'analytics', label: 'Analytics', icon: BarChart3 },
  { key: 'logs', label: 'Fondue logs', icon: ScrollText },
]

interface LogEntry {
  id: number
  time: string
  level: 'INFO' | 'MELT' | 'WARN'
  text: string
}

interface Activity {
  id: number
  who: string
  text: string
}

const INITIAL_LOGS: LogEntry[] = [
  { id: 1, time: '11:58:02', level: 'INFO', text: 'fonduction melt-handler deployed to 7 regions' },
  { id: 2, time: '11:58:40', level: 'WARN', text: 'cheeseling holey_moley meltitude below 25%' },
  { id: 3, time: '11:59:13', level: 'MELT', text: 'boopity reached 100% meltitude (again)' },
]

const INITIAL_ACTIVITY: Activity[] = [
  { id: 1, who: 'Sir Cheddarley', text: 'broadcast a smooch to #kitchen' },
  { id: 2, who: 'Boopity', text: 'is present in #kitchen' },
  { id: 3, who: 'Gouda Bean', text: 'subscribed to meltitude' },
]

const HOURS = [18, 26, 22, 34, 41, 38, 52, 47, 60, 58, 71, 64]

function now() {
  return new Date().toLocaleTimeString('en-GB', { hour12: false })
}

let seq = 100

export function DashboardPreview() {
  const reduceMotion = useReducedMotion()
  const [rows, setRows] = useState<Cheeseling[]>(INITIAL_CHEESELINGS)
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS)
  const [activity, setActivity] = useState<Activity[]>(INITIAL_ACTIVITY)
  const [hours, setHours] = useState(HOURS)
  const [justMelted, setJustMelted] = useState<number | null>(null)
  const [focus, setFocus] = useState<PanelKey>('overview')
  const panels = useRef<Partial<Record<PanelKey, HTMLElement | null>>>({})

  const totalSmooches = rows.reduce((sum, r) => sum + r.smooches, 0)
  const avgMelt = Math.round(rows.reduce((sum, r) => sum + r.meltitude, 0) / rows.length)

  function addLog(level: LogEntry['level'], text: string) {
    setLogs((l) => [...l, { id: seq++, time: now(), level, text }].slice(-6))
  }

  function smooch(id: number) {
    const target = rows.find((r) => r.id === id)
    if (!target) return
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, smooches: r.smooches + 1, meltitude: 100 } : r)))
    setHours((h) => [...h.slice(0, -1), Math.min(100, h[h.length - 1] + 6)])
    setActivity((a) => [{ id: seq++, who: 'You', text: `smooched ${target.name}` }, ...a].slice(0, 5))
    addLog('MELT', `smooch administered to ${target.name} · meltitude ${target.meltitude} → 100`)
    setJustMelted(id)
    window.setTimeout(() => setJustMelted((j) => (j === id ? null : j)), 1600)
  }

  function goTo(key: PanelKey) {
    setFocus(key)
    panels.current[key]?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' })
  }

  const register = (key: PanelKey) => (el: HTMLElement | null) => {
    panels.current[key] = el
  }

  const ring = (key: PanelKey) => (focus === key ? 'border-soup/70 ring-1 ring-soup/40' : 'border-line')

  return (
    <section id="dashboard" aria-labelledby="dashboard-title" className="section">
      <div className="container-soup">
        <SectionHeading id="dashboard-title" label="Developers" title="A kitchen console for your entire backend.">
          Tables, cheeselings, smooches and fondue logs in one place. Go on, smooch a cheeseling. One smooch causes
          complete melting. It is the law.
        </SectionHeading>

        <Reveal>
          <div className="overflow-hidden rounded-xl border border-line bg-forest shadow-2xl shadow-black/40">
            {/* top bar */}
            <div className="flex items-center gap-3 border-b border-line bg-surface px-4 py-2.5 text-sm">
              <LogoMark className="h-6 w-6 shrink-0" steam={false} />
              <span className="text-muted">/</span>
              <span className="inline-flex items-center gap-1 font-medium">
                fromaggio-prime <ChevronsUpDown className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
              </span>
              <span className="hidden items-center gap-1 rounded border border-line px-1.5 py-0.5 font-mono text-xs text-muted sm:inline-flex">
                <GitBranch className="h-3 w-3" aria-hidden="true" /> main
              </span>
              <span className="ml-auto hidden items-center gap-2 rounded-md border border-line bg-forest px-2.5 py-1 text-xs text-muted md:inline-flex">
                <Search className="h-3.5 w-3.5" aria-hidden="true" /> Search the pantry…
                <span className="kbd">⌘K</span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[200px_minmax(0,1fr)]">
              {/* sidebar */}
              <nav aria-label="Dashboard" className="border-b border-line bg-surface/60 md:border-b-0 md:border-r">
                <ul className="flex gap-1 overflow-x-auto p-2 md:flex-col md:p-3">
                  {NAV.map((item) => (
                    <li key={item.key} className="shrink-0">
                      <button
                        type="button"
                        onClick={() => goTo(item.key)}
                        aria-current={focus === item.key ? 'true' : undefined}
                        className={`flex min-h-10 w-full items-center gap-2.5 rounded-md px-3 text-sm transition-colors ${
                          focus === item.key ? 'bg-surface-2 text-cream' : 'text-muted hover:text-cream'
                        }`}
                      >
                        <item.icon className={`h-4 w-4 ${focus === item.key ? 'text-soup' : ''}`} aria-hidden="true" />
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* main */}
              <div className="min-w-0 space-y-4 p-4 sm:p-6">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold">Project overview</h3>
                    <p className="text-sm text-muted">cheese-nebula-1 · PostgreSwissQL 17.🧀</p>
                  </div>
                  <span className="rounded-full border border-soup/40 bg-soup/10 px-2.5 py-1 font-mono text-xs text-soup">production</span>
                </div>

                {/* stats */}
                <div ref={register('overview')} className="grid scroll-mt-28 grid-cols-2 gap-3 lg:grid-cols-4">
                  <Stat label="Active cheeselings" value={String(rows.length)} hint="all present in #kitchen" focused={focus === 'overview'} />
                  <Stat label="Smooches today" value={totalSmooches.toLocaleString('en-US')} hint="+ every one you give" focused={focus === 'overview'} />
                  <Stat label="Avg meltitude" value={`${avgMelt}%`} hint="target: 100%" focused={focus === 'overview'} accent />
                  <div ref={register('storage')} className={`rounded-lg border bg-surface p-4 transition-colors ${ring('storage')}`}>
                    <p className="text-xs text-muted">Storage usage</p>
                    <p className="mt-1 text-xl font-semibold tabular-nums">
                      4.2 <span className="text-sm font-normal text-muted">/ 8 GB</span>
                    </p>
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-2" role="img" aria-label="52% of storage used">
                      <div className="h-full w-[52%] rounded-full bg-fondue" />
                    </div>
                  </div>
                </div>

                {/* table editor */}
                <Panel refCb={register('table')} className={ring('table')} title="Table editor" meta="public.cheeselings · 6 rows">
                  <div className="relative overflow-x-auto">
                    <table className="w-full min-w-[720px] text-left text-sm">
                      <caption className="sr-only">cheeselings table. Use the smooch button to melt a cheeseling.</caption>
                      <thead>
                        <tr className="border-b border-line font-mono text-xs text-muted">
                          {['id', 'name', 'cheese_type', 'smooches', 'meltitude', 'created_at'].map((c) => (
                            <th key={c} scope="col" className={`px-4 py-2.5 font-normal ${c === 'smooches' || c === 'id' ? 'text-right' : ''}`}>
                              {c}
                            </th>
                          ))}
                          <th scope="col" className="px-4 py-2.5 font-normal">
                            <span className="sr-only">Actions</span>
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((r) => {
                          const melted = r.meltitude === 100
                          return (
                            <tr key={r.id} className={`border-b border-line/50 transition-colors last:border-0 ${justMelted === r.id ? 'bg-fondue/10' : 'hover:bg-surface-2/60'}`}>
                              <td className="px-4 py-2.5 text-right font-mono text-xs text-muted">{r.id}</td>
                              <td className="whitespace-nowrap px-4 py-2.5 font-medium">{r.name}</td>
                              <td className="px-4 py-2.5 text-muted">{r.cheese_type}</td>
                              <td className="px-4 py-2.5 text-right font-mono tabular-nums">{r.smooches.toLocaleString('en-US')}</td>
                              <td className="px-4 py-2.5">
                                <span className="flex items-center gap-2.5">
                                  <span className="h-1.5 w-24 overflow-hidden rounded-full bg-surface-2">
                                    <span
                                      className={`block h-full rounded-full transition-[width] duration-700 ease-out ${melted ? 'bg-fondue' : 'bg-soup'}`}
                                      style={{ width: `${r.meltitude}%` }}
                                    />
                                  </span>
                                  <span className={`w-10 text-right font-mono text-xs tabular-nums ${melted ? 'text-fondue' : ''}`}>{r.meltitude}%</span>
                                </span>
                              </td>
                              <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs text-muted">{r.created_at}</td>
                              <td className="px-4 py-2 text-right">
                                <button
                                  type="button"
                                  onClick={() => smooch(r.id)}
                                  aria-label={`Smooch ${r.name}`}
                                  className="inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-md border border-line px-2.5 text-xs text-cream transition-colors hover:border-fondue/70 hover:text-fondue"
                                >
                                  <Heart className={`h-3.5 w-3.5 ${justMelted === r.id ? 'fill-fondue text-fondue' : ''}`} aria-hidden="true" />
                                  Smooch
                                </button>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                </Panel>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                  <Panel refCb={register('analytics')} className={ring('analytics')} title="Meltitude analytics" meta="last 12 hours">
                    <div className="flex h-40 items-end gap-1.5 px-4 pb-3 pt-5" role="img" aria-label={`Meltitude per hour, latest ${hours[hours.length - 1]}%`}>
                      {hours.map((v, i) => (
                        <div key={i} className="flex h-full flex-1 flex-col justify-end">
                          <motion.div
                            className={`w-full rounded-t-sm ${i === hours.length - 1 ? 'bg-fondue' : 'bg-soup/70'}`}
                            animate={{ height: `${v}%` }}
                            transition={{ duration: 0.5 }}
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between border-t border-line/60 px-4 py-2 font-mono text-[11px] text-muted">
                      <span>00:00</span>
                      <span>06:00</span>
                      <span>now</span>
                    </div>
                  </Panel>

                  <Panel refCb={register('realtime')} className={ring('realtime')} title="Realtime smooch activity" meta="live">
                    <ul className="divide-y divide-line/50" aria-live="polite">
                      {activity.slice(0, 4).map((a) => (
                        <li key={a.id} className="flex items-center gap-3 px-4 py-2.5 text-sm">
                          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-surface-2 font-mono text-[11px] text-fondue">
                            {a.who.slice(0, 2)}
                          </span>
                          <span className="min-w-0">
                            <span className="font-medium">{a.who}</span> <span className="text-muted">{a.text}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </Panel>
                </div>

                <Panel refCb={register('logs')} className={`relative ${ring('logs')}`} title="Recent fondue logs" meta="tail -f">
                  <ul className="space-y-1 px-4 py-3 pr-16 font-mono text-xs">
                    {logs.map((l) => (
                      <li key={l.id} className="flex gap-3">
                        <span className="shrink-0 text-muted">{l.time}</span>
                        <span className={`w-10 shrink-0 ${l.level === 'MELT' ? 'text-fondue' : l.level === 'WARN' ? 'text-[#f7a76c]' : 'text-soup'}`}>{l.level}</span>
                        <span className="min-w-0 break-words">{l.text}</span>
                      </li>
                    ))}
                  </ul>
                  <ShyCheeseling onSmooch={() => addLog('MELT', 'a shy cheeseling was smooched · BWEEEEEE!')} />
                </Panel>
              </div>
            </div>
          </div>
        </Reveal>
        <p className="mt-4 text-sm text-muted">A demo console with sample data. Smooches are stored nowhere except in our hearts.</p>
      </div>
    </section>
  )
}

function Stat({ label, value, hint, accent, focused }: { label: string; value: string; hint: string; accent?: boolean; focused: boolean }) {
  return (
    <div className={`rounded-lg border bg-surface p-4 transition-colors ${focused ? 'border-soup/70' : 'border-line'}`}>
      <p className="text-xs text-muted">{label}</p>
      <p className={`mt-1 text-xl font-semibold tabular-nums ${accent ? 'text-fondue' : ''}`}>{value}</p>
      <p className="mt-1 text-xs text-muted">{hint}</p>
    </div>
  )
}

function Panel({
  title,
  meta,
  children,
  className = '',
  refCb,
}: {
  title: string
  meta: string
  children: ReactNode
  className?: string
  refCb: (el: HTMLElement | null) => void
}) {
  return (
    <section ref={refCb} aria-label={title} className={`min-w-0 scroll-mt-28 overflow-hidden rounded-lg border bg-surface transition-colors ${className}`}>
      <header className="flex items-center justify-between gap-2 border-b border-line/60 px-4 py-2.5">
        <h4 className="text-sm font-medium">{title}</h4>
        <span className="font-mono text-xs text-muted">{meta}</span>
      </header>
      {children}
    </section>
  )
}
