import { AnimatePresence, motion } from 'motion/react'
import { Check, Loader2, X } from 'lucide-react'
import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { CHEESE_TYPES, type CheeseType } from '../../data/cheeselings'
import type { Plan } from '../../lib/kitchen-context'
import { Button } from '../../components/Button'
import { CheeseCube } from '../../components/CheeseCube'
import { LogoMark } from '../../components/Logo'

interface Props {
  plan: Plan | null
  onClose: () => void
}

const CHEESE_NOTES: Record<CheeseType, string> = {
  Mozzarella: 'Stretchy, fast, melts on contact',
  Gouda: 'Smooth and well-aged',
  Brie: 'Soft rind, strong opinions',
  Cheddar: 'Sharp, battle-tested',
  Swiss: 'Full of holes, all of them intentional',
  Parmesan: 'Grated for horizontal scaling',
  Camembert: 'Runs best at room temperature',
}

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40)
}

export function CreateSoupModal({ plan, onClose }: Props) {
  return <AnimatePresence>{plan && <ModalBody plan={plan} onClose={onClose} />}</AnimatePresence>
}

function ModalBody({ plan, onClose }: { plan: Plan; onClose: () => void }) {
  const titleId = useId()
  const nameId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  const [name, setName] = useState('my-first-soup')
  const [cheese, setCheese] = useState<CheeseType>('Mozzarella')
  const [status, setStatus] = useState<'idle' | 'cooking' | 'done'>('idle')
  const [error, setError] = useState<string | null>(null)
  const slug = slugify(name)

  useEffect(() => {
    returnFocus.current = document.activeElement as HTMLElement | null
    inputRef.current?.focus()
    inputRef.current?.select()
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
      returnFocus.current?.focus?.()
    }
  }, [])

  useEffect(() => {
    if (status !== 'cooking') return
    const t = window.setTimeout(() => setStatus('done'), 1100)
    return () => window.clearTimeout(t)
  }, [status])

  useEffect(() => {
    if (status === 'done') dialogRef.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus()
  }, [status])

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.stopPropagation()
      onClose()
      return
    }
    if (event.key !== 'Tab' || !dialogRef.current) return
    const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
      'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
    )
    const list = Array.from(focusable).filter((el) => el.offsetParent !== null)
    if (list.length === 0) return
    const first = list[0]
    const last = list[list.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (!slug) {
      setError('Every soup needs a name. Even a smol one.')
      inputRef.current?.focus()
      return
    }
    setError(null)
    setStatus('cooking')
  }

  function exploreRecipes() {
    onClose()
    window.setTimeout(() => document.getElementById('recipes')?.scrollIntoView(), 50)
  }

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onKeyDown={onKeyDown}
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 16, opacity: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-line bg-surface p-6 shadow-2xl shadow-black/60 sm:rounded-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-md text-muted hover:bg-surface-2 hover:text-cream"
        >
          <X className="h-5 w-5" />
        </button>

        {status !== 'done' ? (
          <form onSubmit={onSubmit} noValidate>
            <div className="mb-6 flex items-center gap-3">
              <LogoMark className="h-9 w-9" />
              <div>
                <h2 id={titleId} className="text-xl font-semibold">
                  Create a new soup
                </h2>
                <p className="text-sm text-muted">
                  Plan: <span className="text-fondue">{plan}</span> · demo only, nothing is created
                </p>
              </div>
            </div>

            <label htmlFor={nameId} className="mb-2 block text-sm font-medium">
              Soup project name
            </label>
            <input
              ref={inputRef}
              id={nameId}
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={48}
              autoComplete="off"
              aria-invalid={error ? true : undefined}
              aria-describedby={`${nameId}-hint`}
              className="h-12 w-full rounded-md border border-line bg-forest px-3 font-mono text-base text-cream placeholder:text-muted/60 focus:border-soup focus:outline-none"
              placeholder="fromage-fortress"
            />
            <p id={`${nameId}-hint`} className={`mt-2 font-mono text-xs ${error ? 'text-fondue' : 'text-muted'}`}>
              {error ?? `https://${slug || 'your-soup'}.soupabase.melt`}
            </p>

            <fieldset className="mt-6">
              <legend className="mb-3 text-sm font-medium">Preferred cheese type</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {CHEESE_TYPES.map((type) => {
                  const selected = cheese === type
                  return (
                    <label
                      key={type}
                      className={`relative flex min-h-11 cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-mint ${
                        selected ? 'border-soup bg-soup/10 text-cream' : 'border-line text-muted hover:border-soup/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="cheese"
                        value={type}
                        checked={selected}
                        onChange={() => setCheese(type)}
                        className="sr-only"
                      />
                      <span
                        className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border ${selected ? 'border-soup bg-soup' : 'border-line'}`}
                        aria-hidden="true"
                      >
                        {selected && <span className="h-1.5 w-1.5 rounded-full bg-forest" />}
                      </span>
                      {type}
                    </label>
                  )
                })}
              </div>
              <p className="mt-3 text-sm text-muted">{CHEESE_NOTES[cheese]}.</p>
            </fieldset>

            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button variant="secondary" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" disabled={status === 'cooking'}>
                {status === 'cooking' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Simmering…
                  </>
                ) : (
                  'Create soup'
                )}
              </Button>
            </div>
            <p className="sr-only" role="status" aria-live="polite">
              {status === 'cooking' ? 'Simmering your soup.' : ''}
            </p>
          </form>
        ) : (
          <div className="text-center" role="status" aria-live="polite">
            <div className="relative mx-auto mb-6 grid h-24 w-24 place-items-center">
              <motion.div
                initial={{ scale: 0.6, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 14 }}
              >
                <CheeseCube className="h-20 w-20" />
              </motion.div>
              <span className="absolute -right-1 top-1 grid h-8 w-8 place-items-center rounded-full bg-soup text-forest">
                <Check className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
            <h2 id={titleId} className="text-2xl font-semibold">
              Your soup is simmering!
            </h2>
            <p className="mt-2 text-muted">
              <span className="font-mono text-cream">{slug}</span> is ready with a fresh {cheese} base. Meltitude: 100%.
            </p>
            <dl className="mx-auto mt-6 grid max-w-sm grid-cols-[auto_1fr] gap-x-4 gap-y-2 rounded-lg border border-line bg-forest p-4 text-left font-mono text-xs">
              <dt className="text-muted">url</dt>
              <dd className="truncate text-mint">{slug}.soupabase.melt</dd>
              <dt className="text-muted">region</dt>
              <dd>cheese-nebula-1</dd>
              <dt className="text-muted">plan</dt>
              <dd className="text-fondue">{plan}</dd>
              <dt className="text-muted">billing</dt>
              <dd>none, it is fictional soup</dd>
            </dl>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button data-autofocus onClick={exploreRecipes}>
                Explore the recipes
              </Button>
              <Button variant="secondary" onClick={onClose}>
                Back to the kitchen
              </Button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
