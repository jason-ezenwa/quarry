import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { INSTALL_GUIDES } from '../install-app.constants'
import type { InstallGuideDialogProps } from '../install-app.types'

// The steps to install the app where the browser has no install button of its own.
export function InstallGuideDialog({ guide, open, onOpenChange }: InstallGuideDialogProps) {
  const { line, steps } = INSTALL_GUIDES[guide]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Install Quarry</DialogTitle>
          <DialogDescription>{line}</DialogDescription>
        </DialogHeader>
        <ol className="flex list-decimal flex-col gap-2 pl-5 text-reading">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </DialogContent>
    </Dialog>
  )
}
