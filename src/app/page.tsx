import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { Problem } from '@/components/problem'
import { HowItWorks } from '@/components/solution'
import { Platform } from '@/components/platform'
import { Integrations } from '@/components/how-it-works'
import { CareersSection } from '@/components/careers-section'
import { CTA } from '@/components/cta'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Problem />
      <HowItWorks />
      <Platform />
      <Integrations />
      <CareersSection />
      <CTA />
      <Footer />
    </main>
  )
}
