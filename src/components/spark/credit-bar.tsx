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

const fillByStatus = { ok: "bg-foreground", warning: "bg-warning", exhausted: "bg-destructive" } as const
const countByStatus = { ok: "", warning: "text-warning-strong", exhausted: "text-destructive" } as const

function PanelHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="key-mono border-b pb-2">{children}</h3>
}

/** What a signed-in workspace sees: where the credits stand, where they went, and what to do. */
function MemberPanel({ onGetCredits }: { onGetCredits: (pick: CreditPick) => void }) {
  const { preset, planId, used, total, added, remaining, status } = useDemo()
  const plan = getPlan(planId)
  const advice = creditAdvice(planId, used, total, preset.day)
  // From 80% the recommended action gets the cyan button; before that both stay quiet.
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
            <span className={cn("type-stat", countByStatus[status])}>{fmt(remaining)}</span>
            <span className="type-body-sm text-muted-foreground">credits left</span>
          </p>
          <Meter
            label="This period"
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
                  ? `On pace for about ${fmt(advice.projected)} this month. A ${fmt(advice.pack.credits)}-credit top-up covers it.`
                  : `On pace for about ${fmt(advice.projected)} a month. ${advice.next.name} costs less than topping up.`}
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
                <span className="h-1.5 bg-muted">
                  <i className="block h-full bg-foreground" style={{ width: `${(s.count / max) * 100}%` }} />
                </span>
                <span className="text-right font-mono text-[13px] tabular-nums">{fmt(s.count)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-1">
          <PanelHeading>Recent</PanelHeading>
          <ul>
            {recentActivity.map((r) => (
              <li key={r.title} className="grid grid-cols-[1fr_auto] gap-x-4 border-b py-2.5">
                <span className="truncate type-body-sm">{r.title}</span>
                <span className="font-mono text-[13px] tabular-nums">−1</span>
                <span className="label-mono col-span-2">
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
        <Link href="/pricing#faq" className="label-mono underline underline-offset-[3px] hover:text-foreground">
          How credits work
        </Link>
      </SheetFooter>
    </>
  )
}

/** What a visitor with no account sees: free questions left, and what signing up adds. */
function VisitorPanel() {
  const { used, total, remaining, status } = useDemo()
  return (
    <>
      <SheetHeader>
        <SheetTitle>Free questions</SheetTitle>
        <SheetDescription>No account needed to try the examples.</SheetDescription>
      </SheetHeader>
      <SheetBody className="grid content-start gap-8">
        <div className="grid gap-4">
          <p className="flex items-baseline gap-2.5">
            <span className={cn("type-stat", countByStatus[status])}>{remaining}</span>
            <span className="type-body-sm text-muted-foreground">of {total} free questions left</span>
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
            <li>100 credits every month</li>
            <li>100 GB for your own video, audio, PDFs and spreadsheets</li>
            <li>Your questions and answers saved</li>
          </ul>
        </section>
      </SheetBody>
      <SheetFooter>
        <Button asChild variant={remaining === 0 ? "brand" : "default"}>
          <Link href="/signup?plan=free">Sign up free</Link>
        </Button>
        <p className="label-mono">
          No card needed.{" "}
          <Link href="/pricing" className="underline underline-offset-[3px] hover:text-foreground">
            See plans
          </Link>
        </p>
      </SheetFooter>
    </>
  )
}

/**
 * The credit bar: always in the app's top bar, always showing the exact count.
 * Click it and the credit panel slides in from the right.
 */
export function CreditBar({ className, layout = "bar" }: { className?: string; layout?: "bar" | "block" }) {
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
        aria-label={`${visitor ? "Free questions" : "Credits"}: ${fmt(used)} of ${fmt(total)} used. Open details.`}
        className={cn(
          "cursor-pointer border border-input hover:border-foreground",
          layout === "bar"
            ? "inline-flex h-9 items-center gap-2 px-2.5 sm:gap-3 sm:px-3"
            : "grid w-full gap-2 px-3 py-2.5 text-left",
          className
        )}
      >
        {layout === "bar" ? (
          <>
            <span className="key-mono hidden sm:inline">{visitor ? "Free questions" : "Credits"}</span>
            <span aria-hidden className="relative h-1.5 w-8 bg-muted sm:w-24">
              {added > 0 && (
                <i className="absolute inset-y-0 right-0 bg-(image:--brand-paint)" style={{ width: `${addedPct}%` }} />
              )}
              <i className={cn("absolute inset-y-0 left-0", fillByStatus[status])} style={{ width: `${pct}%` }} />
            </span>
            <span className="font-mono text-[13px] leading-none whitespace-nowrap tabular-nums tracking-mono">
              <span className={countByStatus[status]}>{fmt(used)}</span>
              <span className="text-muted-foreground"> / {fmt(total)}</span>
            </span>
          </>
        ) : (
          <>
            <span className="flex items-baseline justify-between gap-3">
              <span className="key-mono">{visitor ? "Free questions" : "Credits"}</span>
              <span className="font-mono text-[13px] leading-none whitespace-nowrap tabular-nums tracking-mono">
                <span className={countByStatus[status]}>{fmt(used)}</span>
                <span className="text-muted-foreground"> / {fmt(total)}</span>
              </span>
            </span>
            <span aria-hidden className="relative h-1.5 w-full bg-muted">
              {added > 0 && (
                <i className="absolute inset-y-0 right-0 bg-(image:--brand-paint)" style={{ width: `${addedPct}%` }} />
              )}
              <i className={cn("absolute inset-y-0 left-0", fillByStatus[status])} style={{ width: `${pct}%` }} />
            </span>
          </>
        )}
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
