"use client"

import * as React from "react"
import { ChevronDown, LogOut, Settings, UserPlus } from "lucide-react"
import { toast } from "sonner"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { Composer } from "@/components/ui/composer"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetBody, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

// Specimens that need the browser: layers shown open, the prompt box, toasts.

/**
 * A frame that open layers mount into. The transform makes the frame the box that `fixed`
 * children are placed in, so a real dialog or sheet centres inside the specimen, not the screen.
 * Layers here are non-modal and stay open: they are pictures of the open state.
 */
function Stage({ className, dim = false, children }: { className?: string; dim?: boolean; children: (el: HTMLElement) => React.ReactNode }) {
  const [el, setEl] = React.useState<HTMLElement | null>(null)
  return (
    <div ref={setEl} className={cn("relative isolate overflow-hidden rounded-lg border bg-background [transform:translateZ(0)]", className)}>
      {dim && <div aria-hidden className="absolute inset-0 bg-foreground/40" />}
      {el && children(el)}
    </div>
  )
}

const stay = { onOpenAutoFocus: (e: Event) => e.preventDefault(), onInteractOutside: (e: Event) => e.preventDefault(), onEscapeKeyDown: (e: Event) => e.preventDefault() }

export function DialogOpen() {
  return (
    <Stage dim className="h-[340px]">
      {(el) => (
        <Dialog open modal={false}>
          <DialogContent container={el} className="sm:max-w-[440px]" {...stay}>
            <DialogHeader>
              <DialogTitle>Disconnect Photo Library?</DialogTitle>
              <DialogDescription>Spark forgets the 86 items it read from your Favorites album. Your photos stay where they are.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline">Keep it</Button>
              <Button>Disconnect</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </Stage>
  )
}

export function SheetOpen() {
  return (
    <Stage dim className="h-[420px]">
      {(el) => (
        <Sheet open modal={false}>
          <SheetContent container={el} className="w-[320px] sm:max-w-[320px]" {...stay}>
            <SheetHeader>
              <SheetTitle>Free tries</SheetTitle>
              <SheetDescription>No account needed to try the examples or connect your own data.</SheetDescription>
            </SheetHeader>
            <SheetBody className="grid content-start gap-3">
              <p className="type-stat">
                4 <span className="type-body-sm font-normal text-muted-foreground">of 5 free tries left</span>
              </p>
              <p className="type-body-sm text-muted-foreground">A free account adds 100 credits a month and keeps what you make.</p>
            </SheetBody>
            <SheetFooter>
              <Button>Sign up free</Button>
              <Button variant="outline">See plans</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      )}
    </Stage>
  )
}

export function MenuOpen() {
  return (
    <Stage className="flex h-[300px] items-start p-6">
      {(el) => (
        <DropdownMenu open modal={false}>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              Maya Ortiz <ChevronDown />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent container={el} align="start" className="min-w-[220px]" onInteractOutside={(e) => e.preventDefault()} onEscapeKeyDown={(e) => e.preventDefault()} onCloseAutoFocus={(e) => e.preventDefault()}>
            <DropdownMenuLabel>maya@example.com</DropdownMenuLabel>
            <DropdownMenuItem>
              <Settings /> Billing and plan
            </DropdownMenuItem>
            <DropdownMenuItem data-show="highlight">
              <UserPlus /> Invite people
            </DropdownMenuItem>
            <DropdownMenuItem disabled>
              <Settings /> Audit log
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut /> Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </Stage>
  )
}

export function TooltipOpen() {
  return (
    <Stage className="flex h-[120px] items-end justify-center p-6">
      {(el) => (
        <Tooltip open>
          <TooltipTrigger asChild>
            <Button variant="outline" size="icon" aria-label="Settings">
              <Settings />
            </Button>
          </TooltipTrigger>
          <TooltipContent container={el} side="top">
            Billing and plan
          </TooltipContent>
        </Tooltip>
      )}
    </Stage>
  )
}

/** The prompt box in one state. Typing works; sending does nothing here. */
export function ComposerDemo({ id, initial = "", disabled, placeholder, cost }: { id: string; initial?: string; disabled?: boolean; placeholder?: string; cost?: string }) {
  const [value, setValue] = React.useState(initial)
  return (
    <Composer
      id={id}
      value={value}
      onValueChange={setValue}
      onSubmit={() => setValue("")}
      label="What you're looking for"
      placeholder={placeholder}
      disabled={disabled}
      cost={cost}
    />
  )
}

/** Buttons that fire each kind of toast. */
export function ToastDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" size="sm" onClick={() => toast("Link copied")}>
        Plain
      </Button>
      <Button variant="outline" size="sm" onClick={() => toast.success("Photo Library connected", { description: "86 items from Favorites." })}>
        Success
      </Button>
      <Button variant="outline" size="sm" onClick={() => toast.info("Credits reset on Dec 31")}>
        Info
      </Button>
      <Button variant="outline" size="sm" onClick={() => toast.warning("5 credits left this month")}>
        Warning
      </Button>
      <Button variant="outline" size="sm" onClick={() => toast.error("Couldn't reach Garmin", { description: "Try again in a minute." })}>
        Error
      </Button>
      <Button variant="outline" size="sm" onClick={() => toast.loading("Reading 86 items…", { duration: 2500 })}>
        Working
      </Button>
    </div>
  )
}
