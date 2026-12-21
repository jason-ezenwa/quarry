import { SignOutIcon } from '@phosphor-icons/react/dist/csr/SignOut'
import { Card, CardAction, CardHeader, CardTitle } from '@/components/ui/card'
import { useSignOut } from '@/hooks/use-sign-out'

// The last card on Profile. The sidebar's account menu signs out too.
export function SignOutCard() {
  const signOut = useSignOut()

  return (
    <Card asChild variant="link" size="sm">
      <button type="button" onClick={signOut}>
        <CardHeader>
          <CardTitle>Sign out</CardTitle>
          <CardAction className="self-center">
            <SignOutIcon aria-hidden="true" className="size-4 text-icon" />
          </CardAction>
        </CardHeader>
      </button>
    </Card>
  )
}
