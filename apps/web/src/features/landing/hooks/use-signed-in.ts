import { useEffect, useState } from 'react'
import { hasSession } from '@/lib/auth/session-loaders'

// Unreachable API: treated as signed out.
export function useSignedIn() {
  const [signedIn, setSignedIn] = useState(false)

  useEffect(() => {
    let cancelled = false
    hasSession()
      .then((value) => {
        if (!cancelled) setSignedIn(value)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  return signedIn
}
