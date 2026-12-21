import { Button } from '@/components/ui/button'
import { InstallApp } from './install-app'

// The landing hero's second action, after the waitlist and invite actions.
export function InstallAppButton() {
  return (
    <InstallApp>
      <Button variant="secondary" size="xl">
        Install Quarry
      </Button>
    </InstallApp>
  )
}
