import { CaretRightIcon } from '@phosphor-icons/react/dist/csr/CaretRight'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Section, Specimen } from './section.tsx'

export function SurfaceSection() {
  return (
    <Section title="Surfaces" description="Cards, dialogs, tooltips and separators.">
      <div className="flex flex-col gap-6">
        <Specimen label="Card sizes">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Default card</CardTitle>
                <CardDescription>A title, a description and content.</CardDescription>
              </CardHeader>
              <CardContent>Card content sits here.</CardContent>
              <CardFooter>
                <Button size="sm" variant="primary">Action</Button>
              </CardFooter>
            </Card>
            <Card size="sm">
              <CardHeader>
                <CardTitle>Small card</CardTitle>
                <CardDescription>Tighter spacing for dense layouts.</CardDescription>
              </CardHeader>
              <CardContent>Card content sits here.</CardContent>
            </Card>
          </div>
        </Specimen>
        <Specimen label="Link card">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card asChild variant="link" size="sm">
              <button type="button">
                <CardHeader>
                  <CardTitle>Link card</CardTitle>
                  <CardDescription>The whole card is one control.</CardDescription>
                  <CardAction className="self-center">
                    <CaretRightIcon aria-hidden="true" className="size-4 text-icon" />
                  </CardAction>
                </CardHeader>
              </button>
            </Card>
          </div>
        </Specimen>
        <Specimen label="Dialog and tooltip">
          <div className="flex flex-wrap items-center gap-3">
            <Dialog>
              <DialogTrigger asChild>
                <Button>Open dialog</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Delete this item?</DialogTitle>
                  <DialogDescription>This can't be undone.</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button>Cancel</Button>
                  </DialogClose>
                  <Button variant="destructive">Delete</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost">Hover me</Button>
              </TooltipTrigger>
              <TooltipContent>Tooltip content</TooltipContent>
            </Tooltip>
          </div>
        </Specimen>
        <Specimen label="Separator">
          <Separator />
        </Specimen>
      </div>
    </Section>
  )
}
