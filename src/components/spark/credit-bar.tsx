"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "cn"
import { useDemo } from "@/components/spark/demo-provider"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Meter } from "@/components/ui/meter"
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { breakdown, creditAdvice, projection, recentActivity, RESET_LABEL, type CreditPick } from "@/lib/demo"
import { getPlan } from "@/lib/plans"

const fmt = (n: number) => n.toLocaleString("en-US")

// Brand orange while there is room; the status colors take over from 80% (yellow) and at the limit (red).
const fillByStatus = { ok: "bg-brand", warning: "bg-warning", exhausted: "bg-destructive" } as const

function PanelHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="type-heading-sm">{children}</h3>
}

/** What a signed-in workspace sees: where the credits stand, where they went, and what to do. */
function MemberPanel({ onGetCredits }: { onGetCredits: (pick: CreditPick) => void }) {
  const { preset, planId, used, total, added, remaining, status } = useDemo()
  const plan = getPlan(planId)
  const advice = creditAdvice(planId, used, total, preset.day)
  // From 80% the recommended action gets the brand button; before that both stay quiet.
  const lead = status === "ok" ? null : advice.pick === "topup" ? "topup" : "upgrade"
  const split = breakdown(used)
  const max = Math.max(...split.map((s) => s.count), 1)

  return (
    <>
      <SheetHeader>
        <SheetTitle>Credits</SheetTitle>
        <SheetDescription>
          {plan.name} plan · {plan.creditsLabel} · resets {RESET_LABEL}
        </SheetDescription>
      </SheetHeader>
      <SheetBody className="grid content-start gap-8">
        <div className="grid gap-4">
          <p className="flex items-baseline gap-2.5">
            <span className="type-stat">{fmt(remaining)}</span>
            <span className="type-body-sm text-muted-foreground">credits left</span>
          </p>
          <Meter
            label="This week"
            used={used}
            total={total}
            added={added}
            ticks={added === 0}
            hint={
              added > 0
                ? `${fmt(added)} top-up credits added. They keep for 12 months.`
                : projection(used, total, preset.day)
            }
          />
        </div>

        {status === "exhausted" && (
          <Alert variant="destructive">
            <AlertTitle>You&apos;re out of credits</AlertTitle>
            <AlertDescription>
              <p>
                Your files and past answers are safe. New searches, answers and research runs are paused until{" "}
                {RESET_LABEL}, or until you add credits.
              </p>
            </AlertDescription>
          </Alert>
        )}
        {status === "warning" && (
          <Alert variant="warning">
            <AlertTitle>{Math.round((used / total) * 100)}% used</AlertTitle>
            <AlertDescription>
              <p>
                {advice.pick === "topup"
                  ? `On pace for about ${fmt(advice.projected)} this week. A ${fmt(advice.pack.credits)}-credit top-up covers it.`
                  : `On pace for about ${fmt(advice.projected)} a week. ${advice.next.name} costs less than topping up.`}
              </p>
            </AlertDescription>
          </Alert>
        )}

        <section className="grid gap-3">
          <PanelHeading>Where they went</PanelHeading>
          <ul className="grid gap-2.5">
            {split.map((s) => (
              <li key={s.label} className="grid grid-cols-[110px_1fr_48px] items-center gap-3 type-body-sm">
                <span>{s.label}</span>
                <span className="h-1.5 overflow-hidden rounded-round bg-muted">
                  <i className="block h-full rounded-round bg-brand" style={{ width: `${(s.count / max) * 100}%` }} />
                </span>
                <span className="text-right text-[length:var(--text-caption)] tabular-nums">{fmt(s.count)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-1">
          <PanelHeading>Recent</PanelHeading>
          <ul>
            {recentActivity.map((r) => (
              <li key={r.title} className="grid grid-cols-[1fr_auto] gap-x-4 border-b py-2.5 last:border-b-0">
                <span className="truncate type-body-sm">{r.title}</span>
                <span className="text-[length:var(--text-caption)] tabular-nums">−1</span>
                <span className="type-label col-span-2">
                  {r.type} · {r.when}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <Meter label="Storage" used={38} total={100} unit="GB" />
      </SheetBody>
      <SheetFooter>
        <div className="grid grid-cols-2 gap-2">
          <Button variant={lead === "topup" ? "brand" : "outline"} onClick={() => onGetCredits("topup")}>
            Top up
          </Button>
          <Button variant={lead === "upgrade" ? "brand" : "outline"} onClick={() => onGetCredits("monthly")}>
            Upgrade plan
          </Button>
        </div>
        <Link href="/pricing#faq" className="type-label underline hover:text-foreground">
          How credits work
        </Link>
      </SheetFooter>
    </>
  )
}

/** What a visitor with no account sees: free tries left, and what signing up adds. */
function VisitorPanel() {
  const { used, total, remaining } = useDemo()
  return (
    <>
      <SheetHeader>
        <SheetTitle>Free tries</SheetTitle>
        <SheetDescription>No account needed to try the examples or connect your own data.</SheetDescription>
      </SheetHeader>
      <SheetBody className="grid content-start gap-8">
        <div className="grid gap-4">
          <p className="flex items-baseline gap-2.5">
            <span className="type-stat">{remaining}</span>
            <span className="type-body-sm text-muted-foreground">of {total} free tries left</span>
          </p>
          <Meter
            label="This visit"
            used={used}
            total={total}
            hint="Saved answers on an example are free. Each new question uses one."
          />
        </div>
        <section className="grid gap-3">
          <PanelHeading>With a free account</PanelHeading>
          <ul className="grid gap-2 type-body-sm">
            <li>{getPlan("free").credits} credits every week</li>
            <li>100 GB for your own video, audio, PDFs and spreadsheets</li>
            <li>Your questions and answers saved</li>
          </ul>
        </section>
      </SheetBody>
      <SheetFooter>
        <Button asChild variant={remaining === 0 ? "brand" : "default"}>
          <Link href="/signup?plan=free">Sign up free</Link>
        </Button>
        <p className="type-label">
          No card needed.{" "}
          <Link href="/pricing" className="underline hover:text-foreground">
            See plans
          </Link>
        </p>
      </SheetFooter>
    </>
  )
}

/**
 * The credit bar: always in the app's top bar, showing the share used as a percentage (brand orange,
 * yellow from 80%, red at 100%). The exact count lives one click away: the bar opens the credit
 * panel, which leads with the number of credits left.
 */
export function CreditBar({ className }: { className?: string }) {
  const { preset, used, total, added, status, openCredits } = useDemo()
  const [open, setOpen] = React.useState(false)
  const visitor = preset.mode === "anonymous"
  const pct = Math.min(100, (used / total) * 100)
  const addedPct = Math.min(100, (added / total) * 100)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        data-slot="credit-bar"
        data-status={status}
        aria-label={`${visitor ? "Free tries" : "Credits"}: ${Math.round(pct)}% used. Open details.`}
        className={cn(
          "inline-flex h-9 cursor-pointer items-center gap-2 rounded-md border border-edge bg-control px-2.5 shadow-control transition-[background-color,translate] duration-150 hover:bg-accent active:translate-y-(--control-press) sm:gap-3 sm:px-3",
          className
        )}
      >
        <span className="hidden type-ui text-muted-foreground sm:inline">{visitor ? "Free tries" : "Credits"}</span>
        <span aria-hidden className="relative h-1.5 w-8 overflow-hidden rounded-round bg-accent sm:w-24">
          {added > 0 && (
            <i className="absolute inset-y-0 right-0 bg-brand-soft" style={{ width: `${addedPct}%` }} />
          )}
          <i className={cn("absolute inset-y-0 left-0", fillByStatus[status])} style={{ width: `${pct}%` }} />
        </span>
        <span className="type-ui whitespace-nowrap tabular-nums">
          {Math.round(pct)}%
        </span>
      </SheetTrigger>
      <SheetContent>
        {visitor ? (
          <VisitorPanel />
        ) : (
          <MemberPanel
            onGetCredits={(pick) => {
              setOpen(false)
              openCredits(pick)
            }}
          />
        )}
      </SheetContent>
    </Sheet>
  )
}
