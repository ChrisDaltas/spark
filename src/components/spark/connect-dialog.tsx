"use client"

import Link from "next/link"
import { Check } from "lucide-react"
import { useDemo } from "@/components/spark/demo-provider"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { getPlan, plans, usd } from "@/lib/plans"

/**
 * What a "Connect" (or "Create", "Install", "Set up") button is about to do.
 * `dev`: a developer tool, so the dialog lists the plan's API features instead of storage and people.
 * `locked`: the plan in hand doesn't include it; `note` then says which plan does.
 */
export type ConnectTarget = { title: string; what: string; dev?: boolean; locked?: boolean; note?: string; href?: string }

/**
 * The dialog behind every Connect button (decided Dec 9, 2026). Rows say "Connect", never
 * "Sign up"; this says what the plan in hand lets you do with the connection, and where more
 * comes from. A visitor is told about Free and continues by making a free account.
 */
export function ConnectDialog({ target, onClose }: { target: ConnectTarget | null; onClose: () => void }) {
  const { preset, planId } = useDemo()
  const visitor = preset.mode === "anonymous"
  const plan = getPlan(visitor ? "free" : planId)
  const next = plans[plans.findIndex((p) => p.id === plan.id) + 1]
  const includes = target?.dev
    ? [...plan.features, plan.credits ? `${plan.credits.toLocaleString("en-US")} credits a month` : plan.creditsLabel]
    : [
        `${plan.storage} for everything you connect`,
        plan.credits ? `${plan.credits.toLocaleString("en-US")} credits a month. A search or a thing you make is 1 credit.` : plan.creditsLabel,
        plan.users === "1 user" ? "Just you. Sharing a workspace starts on Personal." : plan.users,
      ]
  const more =
    target?.note ??
    (next?.monthly != null && next.credits
      ? `Need more? ${next.name} is ${usd(next.monthly)} a month for ${next.credits.toLocaleString("en-US")} credits.`
      : "Need more? Talk to us about Enterprise.")
  const plansHref = visitor ? "/pricing" : "/spark/billing"
  return (
    <Dialog open={target !== null} onOpenChange={(o) => !o && onClose()}>
      {target && (
        <DialogContent className="sm:max-w-[440px]">
          <DialogHeader>
            <DialogTitle>{target.title}</DialogTitle>
            <DialogDescription>{target.what}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 rounded-md border p-4">
            <p className="type-key">{visitor ? "On the Free plan" : `On your ${plan.name} plan`}</p>
            <ul className="grid gap-2">
              {includes.map((line) => (
                <li key={line} className="flex gap-2 type-body-sm">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <p className="type-body-sm text-muted-foreground">{more}</p>
          <DialogFooter>
            {target.locked ? (
              <Button asChild>
                <Link href={plansHref}>See plans</Link>
              </Button>
            ) : (
              <>
                <Button asChild variant="outline">
                  <Link href={plansHref}>See plans</Link>
                </Button>
                <Button asChild>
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
