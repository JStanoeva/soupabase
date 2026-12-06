import { Loader2, Play, TerminalSquare } from 'lucide-react'
import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { CopyButton } from '../../components/CopyButton'
import { SectionHeading } from '../../components/SectionHeading'
import { Reveal } from '../../components/Reveal'
import { useKitchen } from '../../lib/kitchen-context'
import { highlight } from './highlight'
import { RECIPES, type Recipe } from './recipes'

type LineKind = 'cmd' | 'info' | 'ok' | 'json' | 'err'
interface Line {
  id: number
  kind: LineKind
  text: string
}

const LINE_STYLE: Record<LineKind, string> = {
  cmd: 'text-cream',
  info: 'text-muted',
  ok: 'text-soup',
  json: 'text-fondue whitespace-pre',
  err: 'text-[#f7a76c]',
}

const HELP = `available commands:
  run       cook the open recipe
  smooch    administer one smooch (sacred law: meltitude → 100%)
  boop      start a cheese celebration
  ls        list recipes
  whoami    identify yourself
  clear     wipe the stovetop`

let lineSeq = 0
const mk = (kind: LineKind, text: string): Line => ({ id: lineSeq++, kind, text })

export function Playground() {
  const { celebrate } = useKitchen()
  const [active, setActive] = useState(0)
  const [running, setRunning] = useState(false)
  const [lines, setLines] = useState<Line[]>(() => [
    mk('info', 'soupabase-cli v0.0.🧀 · simulated locally, no network calls'),
    mk('info', 'Press "Run recipe", or type `help` below.'),
  ])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState<number | null>(null)
  const timers = useRef<number[]>([])
  const logRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()
  const recipe = RECIPES[active]

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), [])

  useEffect(() => {
    const el = logRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [lines])

  const push = (...next: Line[]) => setLines((prev) => [...prev, ...next].slice(-60))

  function schedule(fn: () => void, ms: number) {
    timers.current.push(window.setTimeout(fn, ms))
  }

  function run(r: Recipe) {
    if (running) return
    setRunning(true)
    push(mk('cmd', `$ soupabase run ${r.file}`))
    r.steps.forEach((step, i) => schedule(() => push(mk(step.startsWith('✓') ? 'ok' : 'info', step)), 350 * (i + 1)))
    schedule(() => {
      push(mk('json', JSON.stringify(r.output, null, 2)))
      setRunning(false)
    }, 350 * (r.steps.length + 1))
  }

  function execute(raw: string) {
    const cmd = raw.trim()
    if (!cmd) return
    setHistory((h) => [...h, cmd].slice(-20))
    setHistoryIndex(null)
    const [name] = cmd.toLowerCase().split(/\s+/)
    if (name === 'clear') {
      setLines([])
      return
    }
    push(mk('cmd', `$ ${cmd}`))
    switch (name) {
      case 'help':
        push(mk('info', HELP))
        break
      case 'run':
        run(recipe)
        break
      case 'smooch':
        push(mk('ok', '💋 smooch administered.'))
        push(mk('json', JSON.stringify({ meltitude: 100, melted: true, status: 'BWEEEEEE!' }, null, 2)))
        break
      case 'boop':
        push(mk('ok', 'boop received. initiating cheese celebration…'))
        celebrate('Booped from the terminal. 🧀')
        break
      case 'ls':
        push(mk('info', RECIPES.map((r) => r.file).join('   ')))
        break
      case 'whoami':
        push(mk('info', 'full-snack developer · role: cheeseling · meltitude: 100%'))
        break
      case 'sudo':
        push(mk('info', 'sudo: you are already the Big Cheese.'))
        break
      case 'rm':
        push(mk('err', 'rm: refusing to delete the soup. The soup is eternal.'))
        break
      default:
        push(mk('err', `command not found: ${name}. Try \`help\` (or \`smooch\`, it always helps).`))
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    execute(input)
    setInput('')
  }

  function onInputKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault()
      const i = historyIndex === null ? history.length - 1 : Math.max(0, historyIndex - 1)
      setHistoryIndex(i)
      setInput(history[i])
    } else if (e.key === 'ArrowDown' && historyIndex !== null) {
      e.preventDefault()
      const i = historyIndex + 1
      if (i >= history.length) {
        setHistoryIndex(null)
        setInput('')
      } else {
        setHistoryIndex(i)
        setInput(history[i])
      }
    }
  }

  function onTabKey(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index
    if (e.key === 'ArrowRight') next = (index + 1) % RECIPES.length
    else if (e.key === 'ArrowLeft') next = (index - 1 + RECIPES.length) % RECIPES.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = RECIPES.length - 1
    else return
    e.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  const codeLines = recipe.code.split('\n')

  return (
    <section id="recipes" aria-labelledby="recipes-title" className="section border-t border-line/60 bg-surface/30">
      <div className="container-soup">
        <SectionHeading id="recipes-title" label="Recipes" title="A few lines of code. An entire bowl of possibilities.">
          The fictional soupabase-js SDK, simulated right here in your browser. Pick a recipe, run it, and watch the
          terminal melt.
        </SectionHeading>

        <Reveal>
          <div className="panel overflow-hidden">
            <div role="tablist" aria-label="Recipe examples" className="flex overflow-x-auto border-b border-line">
              {RECIPES.map((r, i) => (
                <button
                  key={r.id}
                  ref={(el) => {
                    tabRefs.current[i] = el
                  }}
                  role="tab"
                  type="button"
                  id={`${baseId}-tab-${r.id}`}
                  aria-selected={i === active}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onTabKey(e, i)}
                  className={`relative min-h-12 shrink-0 px-5 text-sm transition-colors ${
                    i === active ? 'text-cream' : 'text-muted hover:text-cream'
                  }`}
                >
                  {r.label}
                  {i === active && <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-soup" aria-hidden="true" />}
                </button>
              ))}
            </div>

            <div
              id={`${baseId}-panel`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${recipe.id}`}
              className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
            >
              {/* code */}
              <div className="min-w-0 border-b border-line lg:border-b-0 lg:border-r">
                <div className="flex items-center justify-between gap-2 border-b border-line/60 py-1 pl-5 pr-2">
                  <span className="truncate font-mono text-xs text-muted">{recipe.file}</span>
                  <CopyButton text={recipe.code} label={`Copy ${recipe.label} recipe`} />
                </div>
                <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 sm:text-sm" tabIndex={0} aria-label={`${recipe.label} code example`}>
                  <code className="grid grid-cols-[auto_1fr] gap-x-5">
                    {codeLines.map((line, i) => (
                      <span key={i} className="contents">
                        <span className="select-none text-right text-muted/50" aria-hidden="true">
                          {i + 1}
                        </span>
                        <span className="whitespace-pre">{line ? highlight(line) : ' '}</span>
                      </span>
                    ))}
                  </code>
                </pre>
              </div>

              {/* terminal */}
              <div className="flex min-h-[380px] min-w-0 flex-col bg-forest">
                <div className="flex items-center justify-between gap-2 border-b border-line/60 py-1.5 pl-5 pr-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                    <TerminalSquare className="h-3.5 w-3.5" aria-hidden="true" /> soup-terminal
                  </span>
                  <button
                    type="button"
                    onClick={() => run(recipe)}
                    disabled={running}
                    className="inline-flex min-h-9 items-center gap-2 rounded-md bg-soup px-3 text-sm font-medium text-forest transition-colors hover:bg-mint disabled:opacity-70"
                  >
                    {running ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
                    {running ? 'Cooking…' : 'Run recipe'}
                  </button>
                </div>
                <div
                  ref={logRef}
                  className="h-72 flex-1 overflow-y-auto p-5 font-mono text-[13px] leading-6"
                  role="log"
                  aria-live="polite"
                  aria-label="Terminal output"
                  tabIndex={0}
                >
                  {lines.map((l) => (
                    <div key={l.id} className={`${LINE_STYLE[l.kind]} whitespace-pre-wrap break-words`}>
                      {l.text}
                    </div>
                  ))}
                </div>
                <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-line/60 px-5 py-2 focus-within:ring-2 focus-within:ring-inset focus-within:ring-mint/60">
                  <label htmlFor={`${baseId}-cmd`} className="font-mono text-sm text-soup">
                    $<span className="sr-only">Terminal command</span>
                  </label>
                  <input
                    id={`${baseId}-cmd`}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={onInputKey}
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    placeholder="try: smooch"
                    className="h-10 min-w-0 flex-1 bg-transparent font-mono text-base text-cream placeholder:text-muted/60 focus:outline-none sm:text-sm"
                  />
                </form>
              </div>
            </div>
          </div>
        </Reveal>
        <p className="mt-4 text-sm text-muted">
          Every example is a local simulation. No SDK is installed, and nothing leaves your browser.
        </p>
      </div>
    </section>
  )
}
