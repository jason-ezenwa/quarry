import { act, cleanup, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { SIDEBAR_STORAGE_KEY } from '@/components/app-frame/app-frame.constants'
import { DEMO_CROPPED_PARAM, DEMO_TIMING, DEMO_USER } from '@/features/landing/demo/demo.constants'
import { currentUserQueryOptions } from '@/hooks/use-current-user'
import { PATHS } from '@/lib/auth/auth.constants'
import { queryClient } from '@/lib/query-client'
import { renderRoute, signInAs, TEST_USER } from '@/test/integration/render-route'
import { server } from '@/test/integration/server'
import { setViewport } from '@/test/integration/viewport'

const LAST_REPLY = 'Done. Brightwell leads now, and it fits on one page.'

// Plays the demo at `path` to its last reply.
async function playDemo(path: string) {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
  try {
    renderRoute(path)
    await act(() => vi.advanceTimersByTimeAsync(0))
    // One frame at a time, as each frame's timer starts once the one before it has shown.
    for (let frame = 0; frame < 500 && !screen.queryByText(LAST_REPLY); frame++) {
      await act(() => vi.advanceTimersByTimeAsync(DEMO_TIMING.read))
    }
  } finally {
    vi.useRealTimers()
  }
}

describe('Landing demo (integration)', () => {
  const requests: string[] = []
  const record = ({ request }: { request: Request }) => requests.push(request.url)

  beforeEach(() => {
    setViewport('desktop')
    server.events.on('request:start', record)
  })
  afterEach(() => {
    server.events.removeListener('request:start', record)
    requests.length = 0
  })

  it('plays the real session screen on made-up data without asking the API', async () => {
    const router = renderRoute(PATHS.landingDemo)

    expect(await screen.findByRole('heading', { level: 1, name: 'Senior Product Engineer' })).toBeInTheDocument()
    expect(screen.getByText(DEMO_USER.name)).toBeInTheDocument()
    expect(within(screen.getByRole('navigation', { name: 'Recent' })).getByRole('link', { name: /Halden/ })).toHaveAttribute('aria-current', 'page')
    expect(router.state.location.pathname).toBe(PATHS.landingDemo)
    expect(requests).toEqual([])
  })

  it('opens the tailored resume and hides the sidebar, then shows the edit asked for in chat', async () => {
    await playDemo(PATHS.landingDemo)

    const resume = screen.getByLabelText('Resume: Brightwell first, one page')
    const companies = within(resume).getAllByText(/^(Brightwell|Lumen Labs)$/).map((node) => node.textContent)

    expect(screen.getByText(LAST_REPLY)).toBeInTheDocument()
    expect(companies).toEqual(['Brightwell', 'Lumen Labs'])
    expect(screen.queryByRole('complementary', { name: 'Sidebar' })).not.toBeInTheDocument()
    // The visitor's own sidebar choice in the app is left as it was.
    expect(window.localStorage.getItem(SIDEBAR_STORAGE_KEY)).toBeNull()
    expect(requests).toEqual([])
  })

  it('keeps the sidebar when the landing page shows only its left side', async () => {
    await playDemo(`${PATHS.landingDemo}?${DEMO_CROPPED_PARAM}`)

    expect(screen.getByLabelText('Resume: Brightwell first, one page')).toBeInTheDocument()
    expect(screen.getByRole('complementary', { name: 'Sidebar' })).toBeInTheDocument()
  })

  it('leaves the app\'s own cache alone, so a signed-in user sees their own data', async () => {
    renderRoute(PATHS.landingDemo)
    await screen.findByText(DEMO_USER.name)

    expect(queryClient.getQueryData(currentUserQueryOptions.queryKey)).toBeUndefined()
    cleanup()

    signInAs()
    renderRoute(PATHS.home)

    expect(await screen.findByText(TEST_USER.name)).toBeInTheDocument()
    expect(screen.queryByText(DEMO_USER.name)).not.toBeInTheDocument()
  })
})
