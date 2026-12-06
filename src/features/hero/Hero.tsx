import { ArrowRight, BookOpen, Terminal } from 'lucide-react'
import { motion } from 'motion/react'
import { Button, LinkButton } from '../../components/Button'
import { CopyButton } from '../../components/CopyButton'
import { useKitchen } from '../../lib/kitchen-context'
import { HeroIllustration } from './HeroIllustration'

const INSTALL = 'npm install @soupabase/soupabase-js'

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export function Hero() {
  const { openCreate } = useKitchen()
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-14 sm:pt-20">
      <div
        className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_30%,black,transparent)]"
        aria-hidden="true"
      />
      <div className="container-soup relative">
        <div className="mx-auto max-w-3xl text-center">
          <motion.a
            {...rise(0)}
            href="#features"
            className="inline-flex min-h-9 items-center gap-2 rounded-full border border-line bg-surface/80 py-1 pl-1.5 pr-3 text-sm text-muted transition-colors hover:border-soup/50 hover:text-cream"
          >
            <span className="rounded-full bg-fondue px-2 py-0.5 text-xs font-semibold text-forest">New</span>
            Introducing the future of edible infrastructure.
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.a>

          <motion.h1
            {...rise(0.08)}
            id="hero-title"
            className="mt-8 text-[2.9rem] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-7xl lg:text-[5.25rem]"
          >
            Build in a weekend.
            <br />
            <span className="text-soup">Melt in a second.</span>
          </motion.h1>

          <motion.p {...rise(0.16)} className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            The open-soup backend platform for full-snack developers. Build, deploy, and melt your applications with every
            ingredient you need — straight out of the bowl.
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button onClick={() => openCreate()} className="px-6">
              Start cooking
            </Button>
            <LinkButton href="#recipes" variant="secondary" className="px-6">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Read the recipes
            </LinkButton>
          </motion.div>

          <motion.div {...rise(0.32)} className="mx-auto mt-8 max-w-md">
            <div className="flex items-center justify-between gap-2 rounded-lg border border-line bg-surface py-1 pl-4 pr-1">
              <code className="flex min-w-0 items-center gap-2 overflow-x-auto whitespace-nowrap py-2 font-mono text-sm">
                <Terminal className="h-4 w-4 shrink-0 text-soup" aria-hidden="true" />
                <span className="text-muted">$</span>
                <span className="text-cream">{INSTALL}</span>
              </code>
              <CopyButton text={INSTALL} label="Copy install command" showMessage={false} />
            </div>
            <p className="mt-2 text-xs text-muted">
              Fictional package for this parody demo. Your node_modules stay soup-free.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 sm:mt-20"
        >
          <HeroIllustration />
        </motion.div>
      </div>
    </section>
  )
}
