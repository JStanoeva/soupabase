import { motion, useAnimationControls } from 'motion/react'
import { Menu, Star, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { LogoMark } from '../../components/Logo'
import { CheeseCube } from '../../components/CheeseCube'
import { Button } from '../../components/Button'
import { NAV_LINKS } from '../../data/navigation'
import { useKitchen } from '../../lib/kitchen-context'

export function Navbar() {
  const { openCreate } = useKitchen()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const cube = useAnimationControls()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function bounceCube() {
    void cube.start({
      y: [0, -22, 0, -8, 0],
      rotate: [0, -25, 10, -5, 0],
      transition: { duration: 0.8, ease: 'easeOut' },
    })
  }

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || open ? 'border-line bg-forest/95 backdrop-blur-sm' : 'border-transparent bg-forest/0'
      }`}
    >
      <nav className="container-soup flex h-16 items-center justify-between gap-4" aria-label="Main">
        <a href="#top" onClick={bounceCube} className="group relative flex items-center gap-2 rounded-md py-1" aria-label="soupabase home">
          <span className="relative">
            <LogoMark className="h-7 w-7" />
            <motion.span animate={cube} className="absolute -right-2 -top-2 block h-3.5 w-3.5" aria-hidden="true">
              <CheeseCube className="h-full w-full" holes={false} />
            </motion.span>
          </span>
          <span className="text-[1.2rem] font-semibold tracking-tight">soupabase</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-3 text-[0.95rem] text-muted transition-colors hover:text-cream">
                {link.label}
                {link.label === 'GitTub' && (
                  <span className="inline-flex items-center gap-1 rounded border border-line px-1.5 py-0.5 font-mono text-xs text-muted">
                    <Star className="h-3 w-3 text-fondue" aria-hidden="true" />
                    12.12k
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button className="max-[359px]:hidden" onClick={() => openCreate()}>
            Start cooking
          </Button>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-md text-cream hover:bg-surface md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" hidden={!open} className="border-t border-line md:hidden">
        <ul className="container-soup flex flex-col py-3">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center justify-between rounded-md px-2 text-lg text-cream hover:bg-surface"
              >
                {link.label}
                {link.label === 'GitTub' && <span className="font-mono text-xs text-muted">★ 12.12k</span>}
              </a>
            </li>
          ))}
          <li className="mt-3">
            <Button
              className="w-full"
              onClick={() => {
                setOpen(false)
                openCreate()
              }}
            >
              Start cooking
            </Button>
          </li>
        </ul>
      </div>
    </header>
  )
}
