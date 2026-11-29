import { LandingBetaBand } from '@/features/landing/components/landing-beta-band'
import { LandingHeader } from '@/features/landing/components/landing-header'
import { LandingHero } from '@/features/landing/components/landing-hero'
import { LandingShowcase } from '@/features/landing/components/landing-showcase'
import { useRedirectSignedIn } from '@/features/landing/hooks/use-redirect-signed-in'
import { useSignedIn } from '@/features/landing/hooks/use-signed-in'

function LandingContent({ signedIn }: { signedIn: boolean }) {
  return (
    <main className="flex min-h-svh flex-col items-center overflow-x-clip">
      <LandingHeader signedIn={signedIn} />
      <LandingHero signedIn={signedIn} />
      <LandingShowcase />
      {signedIn ? null : <LandingBetaBand />}
    </main>
  )
}

export function LandingPage() {
  useRedirectSignedIn()

  return <LandingContent signedIn={false} />
}

// The same page for a signed-in user, with a way back into the app.
export function SitePage() {
  return <LandingContent signedIn={useSignedIn()} />
}
