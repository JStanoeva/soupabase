import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

/** Easter egg: a shy cheeseling peeking out of the logs panel. It loves smooches. */
export function ShyCheeseling({ onSmooch }: { onSmooch: () => void }) {
  const [smooches, setSmooches] = useState(0)
  const [talking, setTalking] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function smooch() {
    setSmooches((n) => n + 1)
    setTalking(true)
    onSmooch()
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setTalking(false), 1800)
  }

  const blushing = smooches > 0
  return (
    <div className="absolute bottom-0 right-3">
      <AnimatePresence>
        {talking && (
          <motion.p
            initial={{ opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4 }}
            className="absolute bottom-full right-0 mb-1 whitespace-nowrap rounded-md bg-fondue px-2 py-1 font-mono text-[11px] font-semibold text-forest"
          >
            BWEEEEEE! meltitude 100%
          </motion.p>
        )}
      </AnimatePresence>
      <span className="block translate-y-3 opacity-80 transition hover:translate-y-1 hover:opacity-100 focus-within:translate-y-1 focus-within:opacity-100">
      <motion.button
        type="button"
        onClick={smooch}
        aria-label={`Smooch the shy cheeseling${smooches ? ` (smooched ${smooches} times)` : ''}`}
        className="block h-11 w-11 rounded-md"
        animate={talking ? { y: [0, -8, 0], rotate: [0, -8, 6, 0] } : {}}
        transition={{ duration: 0.5 }}
      >
        <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
          <path d="M20 4 36 12.5 20 21 4 12.5Z" fill="#FFD978" />
          <path d="M4 12.5 20 21v15L4 27.5Z" fill="#F5C451" />
          <path d="M36 12.5 20 21v15l16-8.5Z" fill="#D19B2C" />
          <circle cx="10" cy="22" r="1.6" fill="#0D1512" />
          <circle cx="15.5" cy="25" r="1.6" fill="#0D1512" />
          {blushing && (
            <>
              <ellipse cx="8.5" cy="26" rx="1.8" ry="1.1" fill="#ff8fa3" opacity="0.8" />
              <ellipse cx="17" cy="30" rx="1.8" ry="1.1" fill="#ff8fa3" opacity="0.8" />
            </>
          )}
          <path d={blushing ? 'M11 27.5q2 2.2 4 1.2' : 'M11.5 28q1.6.8 3 .3'} stroke="#0D1512" strokeWidth="1.1" fill="none" strokeLinecap="round" />
        </svg>
      </motion.button>
      </span>
    </div>
  )
}
