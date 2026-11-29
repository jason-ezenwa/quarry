import { LandingBetaBand } from '@/features/landing/components/landing-beta-band'
import { LandingHeader } from '@/features/landing/components/landing-header'
import { LandingHero } from '@/features/landing/components/landing-hero'
import { LandingShowcase } from '@/features/landing/components/landing-showcase'

export function LandingPage() {
  return (
    <main className="flex min-h-svh flex-col items-center overflow-x-clip">
      <LandingHeader />
      <LandingHero />
      <LandingShowcase />
      <LandingBetaBand />
    </main>
  )
}
