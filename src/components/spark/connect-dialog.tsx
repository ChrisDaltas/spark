"use client"

import Link from "next/link"
import { Check } from "lucide-react"
import { useDemo } from "@/components/spark/demo-provider"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { getPlan, plans, priceNow, usd } from "@/lib/plans"

/**
 * What a developer tool's button ("Create", "Install", "Set up") is about to do.
 * `locked`: the plan in hand doesn't include it; `note` then says which plan does.
 */
export type ConnectTarget = { title: string; what: string; locked?: boolean; note?: string; href?: string }

/**
 * The dialog behind a developer tool's button on the home panel's Developer tab: what the plan
 * in hand includes, and where more comes from. These need an account (a key belongs to one).
 * Personal sources connect free with no account: see `SourceDialog`.
 */
export function ConnectDialog({ target, onClose }: { target: ConnectTarget | null; onClose: () => void }) {
  const { preset, planId } = useDemo()
  const visitor = preset.mode === "anonymous"
  const plan = getPlan(visitor ? "free" : planId)
  const next = plans[plans.findIndex((p) => p.id === plan.id) + 1]
  const includes = [...plan.features, plan.credits ? `${plan.credits.toLocaleString("en-US")} credits a week` : plan.creditsLabel]
  // The next plan at what it costs today, so this line and the billing page quote one price.
  const nextNow = next?.monthly != null ? priceNow(next) : null
  const more =
    target?.note ??
    (next && nextNow && next.credits
      ? `Need more? ${next.name} is ${usd(nextNow.charged)} a month${nextNow.off ? " on introductory pricing" : ""} and includes ${next.credits.toLocaleString("en-US")} credits a week.`
      : "Need more? Talk to us about Enterprise.")
  const plansHref = visitor ? "/pricing" : "/spark/billing"
  return (
    <Dialog open={target !== null} onOpenChange={(o) => !o && onClose()}>
      {target && (
        <DialogContent className="sm:max-w-110">
          <DialogHeader>
            <DialogTitle>{target.title}</DialogTitle>
            <DialogDescription>{target.what}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 rounded-lg border bg-muted p-4">
            <p className="type-body-sm font-medium">{visitor ? "On the Free plan" : `On your ${plan.name} plan`}</p>
            <ul className="grid gap-2">
              {includes.map((line) => (
                <li key={line} className="flex gap-2 type-body-sm">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <p className="type-body-sm text-muted-foreground">{more}</p>
          <DialogFooter>
            {target.locked ? (
              <Button asChild variant="brand">
                <Link href={plansHref}>See plans</Link>
              </Button>
            ) : (
              <>
                <Button asChild variant="outline">
                  <Link href={plansHref}>See plans</Link>
                </Button>
                {/* A visitor's sign-up stays ink: the top bar carries their one orange "Sign up free". */}
                <Button asChild variant={visitor ? "default" : "brand"}>
                  <Link href={visitor ? "/signup?plan=free" : (target.href ?? "/spark/connections")}>
                    {visitor ? "Create a free account" : "Continue"}
                  </Link>
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      )}
    </Dialog>
  )
}
