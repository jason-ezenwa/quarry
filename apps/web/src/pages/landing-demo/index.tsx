import { QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { demoFrames } from '@/features/landing/demo/demo-script'
import { DEMO_CROPPED_PARAM, DEMO_SESSION, DEMO_TURNS } from '@/features/landing/demo/demo.constants'
import { createDemoQueryClient } from '@/features/landing/demo/demo-query-client'
import { useDemoChat } from '@/features/landing/demo/hooks/use-demo-chat'
import { SessionScreen } from '@/features/sessions/components/session-view'
import { AppFrameLayout } from '@/layouts/app-layout'

const FRAMES = demoFrames(DEMO_TURNS)

const keepOpen = () => {}

// The real app frame on made-up data, which the landing page shows in a scaled-down frame.
export function LandingDemoLayout() {
  const [client] = useState(createDemoQueryClient)
  // Starts open whatever the visitor chose in the app, and the demo's own toggling isn't remembered.
  const [sidebarOpen, setSidebarOpen] = useState(true)
  // Shown cropped to its left side, hiding the sidebar would slide the chat out of view.
  const cropped = useSearchParams()[0].has(DEMO_CROPPED_PARAM)

  return (
    <QueryClientProvider client={client}>
      <AppFrameLayout sidebarOpen={sidebarOpen} setSidebarOpen={cropped ? keepOpen : setSidebarOpen} />
    </QueryClientProvider>
  )
}

// A session page playing a scripted conversation.
export function LandingDemoPage() {
  return <SessionScreen session={DEMO_SESSION} chat={useDemoChat(FRAMES)} />
}
