import { MotionConfig } from 'motion/react'
import { KitchenProvider } from './features/eggs/KitchenProvider'
import { Navbar } from './features/nav/Navbar'
import { Hero } from './features/hero/Hero'
import { TrustStrip } from './features/trust/TrustStrip'
import { FeatureGrid } from './features/features/FeatureGrid'
import { Playground } from './features/playground/Playground'
import { DashboardPreview } from './features/dashboard/DashboardPreview'
import { Performance } from './features/performance/Performance'
import { Community } from './features/community/Community'
import { Pricing } from './features/pricing/Pricing'
import { Testimonials } from './features/testimonials/Testimonials'
import { FinalCta } from './features/cta/FinalCta'
import { Footer } from './features/footer/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <KitchenProvider>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-soup focus:px-4 focus:py-2 focus:text-forest"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">
          <Hero />
          <TrustStrip />
          <FeatureGrid />
          <Playground />
          <DashboardPreview />
          <Performance />
          <Community />
          <Pricing />
          <Testimonials />
          <FinalCta />
        </main>
        <Footer />
      </KitchenProvider>
    </MotionConfig>
  )
}
