import { CaretRightIcon } from '@phosphor-icons/react/dist/csr/CaretRight'
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useInstallApp } from '../hooks/use-install-app'
import { InstallApp } from './install-app'

// The profile's card for installing the app: the whole card starts the install. Left out where the app can't be installed.
export function InstallAppCard() {
  const { available } = useInstallApp()

  if (!available) return null

  return (
    <InstallApp>
      <Card asChild variant="link" size="sm">
        <button type="button">
          <CardHeader>
            <CardTitle>Install Quarry</CardTitle>
            <CardDescription>Open it like any other app</CardDescription>
            <CardAction className="self-center">
              <CaretRightIcon aria-hidden="true" className="size-4 text-icon" />
            </CardAction>
          </CardHeader>
        </button>
      </Card>
    </InstallApp>
  )
}
