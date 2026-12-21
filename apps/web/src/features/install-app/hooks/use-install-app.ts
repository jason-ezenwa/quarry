import { useState, useSyncExternalStore } from 'react'
import { installGuideFor } from '../install-app.utils'
import { installState, showInstallPrompt, subscribeToInstallState } from '../install-prompt'

// Whether the app can be installed here, and starting it: the browser's own prompt where there is one,
// otherwise the guide with the steps.
export function useInstallApp() {
  const { prompt, installed } = useSyncExternalStore(subscribeToInstallState, installState)
  const [guideOpen, setGuideOpen] = useState(false)
  const guide = installGuideFor(navigator)

  const startInstall = () => {
    if (prompt) void showInstallPrompt()
    else setGuideOpen(true)
  }

  return { available: !installed && (prompt !== null || guide !== null), guide, guideOpen, setGuideOpen, startInstall }
}
