import { Button } from '@/components/ui/button'
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useInstallApp } from '../hooks/use-install-app'
import { InstallApp } from './install-app'

// The profile's card for installing the app, left out with its button where the app can't be installed.
export function InstallAppCard() {
  const { available } = useInstallApp()

  if (!available) return null

  return (
    <Card size="sm" role="region" aria-label="Install the app">
      <CardHeader>
        <CardTitle>Install Quarry</CardTitle>
        <CardDescription>Open it from your home screen or dock, like any other app.</CardDescription>
        <CardAction>
          <InstallApp>
            <Button variant="secondary">Install</Button>
          </InstallApp>
        </CardAction>
      </CardHeader>
    </Card>
  )
}
