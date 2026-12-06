import { motion } from 'motion/react'
import { useMemo } from 'react'
import { CheeseCube } from '../../components/CheeseCube'

/** A short, non-blocking rain of cheese cubes. Pointer events pass straight through. */
export function Celebration({ burst }: { burst: number }) {
  const cubes = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: `${burst}-${i}`,
        left: (i * 37 + burst * 13) % 100,
        size: 18 + ((i * 7) % 22),
        delay: (i % 9) * 0.07,
        drift: ((i % 5) - 2) * 30,
        spin: ((i % 2) * 2 - 1) * (180 + i * 10),
      })),
    [burst],
  )
  return (
    <div className="pointer-events-none fixed inset-0 z-[70] overflow-hidden" aria-hidden="true">
      {cubes.map((c) => (
        <motion.div
          key={c.id}
          className="absolute -top-12"
          style={{ left: `${c.left}%`, width: c.size, height: c.size }}
          initial={{ y: -40, x: 0, rotate: 0, opacity: 1 }}
          animate={{ y: '110vh', x: c.drift, rotate: c.spin, opacity: [1, 1, 0.9] }}
          transition={{ duration: 2.1, delay: c.delay, ease: [0.3, 0.1, 0.6, 1] }}
        >
          <CheeseCube className="h-full w-full" />
        </motion.div>
      ))}
    </div>
  )
}
