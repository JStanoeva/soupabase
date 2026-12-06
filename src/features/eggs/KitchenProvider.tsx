import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react'
import { KitchenContext, type Kitchen, type Plan } from '../../lib/kitchen-context'
import { Celebration } from './Celebration'
import { useBoopCode } from './useBoopCode'
import { CreateSoupModal } from '../cta/CreateSoupModal'

export function KitchenProvider({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion()
  const [toastText, setToastText] = useState<string | null>(null)
  const [toastId, setToastId] = useState(0)
  const [burst, setBurst] = useState<number | null>(null)
  const [createPlan, setCreatePlan] = useState<Plan | null>(null)
  const toastTimer = useRef<number | undefined>(undefined)
  const burstTimer = useRef<number | undefined>(undefined)

  const toast = useCallback((message: string) => {
    setToastText(message)
    setToastId((n) => n + 1)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToastText(null), 3200)
  }, [])

  const celebrate = useCallback(
    (message = 'BOOP detected. Cheese celebration initiated. 🧀') => {
      toast(message)
      if (reduceMotion) return
      setBurst(Date.now())
      window.clearTimeout(burstTimer.current)
      burstTimer.current = window.setTimeout(() => setBurst(null), 3000)
    },
    [reduceMotion, toast],
  )

  const openCreate = useCallback((plan: Plan = 'Smol Bowl') => setCreatePlan(plan), [])

  useBoopCode(celebrate)

  const kitchen = useMemo<Kitchen>(() => ({ toast, celebrate, openCreate }), [toast, celebrate, openCreate])

  return (
    <KitchenContext.Provider value={kitchen}>
      {children}
      {burst !== null && <Celebration burst={burst} />}
      <CreateSoupModal plan={createPlan} onClose={() => setCreatePlan(null)} />
      <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[80] flex justify-center px-4" role="status" aria-live="polite">
        <AnimatePresence>
          {toastText && (
            <motion.div
              key={toastId}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="rounded-lg border border-line bg-surface-2 px-4 py-3 text-sm text-cream shadow-2xl shadow-black/50"
            >
              {toastText}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </KitchenContext.Provider>
  )
}
