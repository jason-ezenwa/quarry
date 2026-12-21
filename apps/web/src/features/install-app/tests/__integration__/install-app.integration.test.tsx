import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { renderRoute, signInAs } from '@/test/integration/render-route'
import { listenForInstallPrompt } from '../../install-prompt'

const IPHONE_SAFARI =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Mobile/15E148 Safari/604.1'

// What Chromium sends when the app can be installed.
function offerInstall() {
  const prompt = vi.fn().mockResolvedValue(undefined)
  const event = Object.assign(new Event('beforeinstallprompt', { cancelable: true }), {
    prompt,
    userChoice: Promise.resolve({ outcome: 'accepted' }),
  })
  window.dispatchEvent(event)
  return prompt
}

describe('Installing the app (integration)', () => {
  beforeEach(() => listenForInstallPrompt())
  afterEach(() => vi.restoreAllMocks())

  it('opens the browser install prompt from Profile, which can be shown once', async () => {
    signInAs()
    renderRoute('/profile')
    const prompt = offerInstall()

    const card = await screen.findByRole('region', { name: 'Install the app' })
    await userEvent.click(within(card).getByRole('button', { name: 'Install' }))
    expect(prompt).toHaveBeenCalledOnce()

    await vi.waitFor(() => expect(screen.queryByRole('region', { name: 'Install the app' })).not.toBeInTheDocument())
  })

  it('offers the install from the landing page to visitors', async () => {
    renderRoute('/')
    const prompt = offerInstall()

    await userEvent.click(await screen.findByRole('button', { name: 'Install Quarry' }))
    expect(prompt).toHaveBeenCalledOnce()
  })

  it('shows the Add to Home Screen steps on an iPhone', async () => {
    vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue(IPHONE_SAFARI)
    signInAs()
    renderRoute('/profile')

    const card = await screen.findByRole('region', { name: 'Install the app' })
    await userEvent.click(within(card).getByRole('button', { name: 'Install' }))

    expect(await screen.findByRole('dialog', { name: 'Install Quarry' })).toBeInTheDocument()
    expect(screen.getByText('Scroll down and tap Add to Home Screen.')).toBeInTheDocument()
  })

  it('leaves the card out where the app cannot be installed', async () => {
    signInAs()
    renderRoute('/profile')

    expect(await screen.findByRole('region', { name: 'Account' })).toBeInTheDocument()
    expect(screen.queryByRole('region', { name: 'Install the app' })).not.toBeInTheDocument()
  })
})
