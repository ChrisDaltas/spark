"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "cn"
import { useDemo } from "@/components/spark/demo-provider"
import { Facts, NeedsAccount, PageSection, PageShell } from "@/components/spark/page-shell"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Meter } from "@/components/ui/meter"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { creditAdvice, dateOf, monthDay, NEXT_BILL, pastInvoices, projection, RESET_LABEL, THIS_WEEK, usageHistory } from "@/lib/demo"
import { AUTO_TOPUP_CAP, autoTopUpCaps, getPlan, INTRO_TERMS, priceNow, topUps, usd } from "@/lib/plans"

const fmt = (n: number) => n.toLocaleString("en-US")
const money = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

/** A settings section: 1px ink rule on top, a 240px label column beside the content on wide screens. */
/**
 * Credits used per week. Ink up to the plan's weekly credits, cyan for what came from top-ups,
 * and this week drawn as used so far plus a dashed outline to where the pace leads. Each bar is
 * named for the Monday its week started on.
 */
function UsageChart({ weeks, current, projected, weekly, planName }: {
  weeks: { week: string; used: number; fromTopUps: number }[]
  current: number
  projected: number
  weekly: number
  planName: string
}) {
  const max = Math.max(weekly, projected, current, ...weeks.map((w) => w.used)) * 1.12
  const h = (n: number) => `${(n / max) * 100}%`
  const bars = [
    ...weeks.map((w) => ({ ...w, now: false, ahead: 0 })),
    { week: THIS_WEEK, used: current, fromTopUps: Math.max(0, current - weekly), now: true, ahead: Math.max(0, projected - current) },
  ]
  return (
    <figure className="grid gap-3">
      <div className="relative h-48 border-b border-edge" role="img" aria-label={`Credits used per week, the last six weeks. ${planName} includes ${fmt(weekly)} a week. This week: ${fmt(current)} so far, about ${fmt(projected)} at this pace.`}>
        <div className="absolute inset-x-0 z-10 border-t border-dashed border-edge" style={{ bottom: h(weekly) }}>
          <span className="type-label absolute left-0 -top-5 bg-background pr-2">
            {fmt(weekly)} a week<span className="hidden sm:inline"> on {planName}</span>
          </span>
        </div>
        <div className="absolute inset-0 grid grid-cols-6 items-end gap-2 px-1 sm:gap-4 sm:px-2">
          {bars.map((b) => (
            <div key={b.week} className="flex h-full flex-col justify-end">
              {b.ahead > 0 && <div className="border border-b-0 border-dashed border-muted-foreground" style={{ height: h(b.ahead) }} />}
              {b.fromTopUps > 0 && <div className="bg-brand" style={{ height: h(b.fromTopUps) }} />}
              <div className={cn("bg-foreground", b.now && "opacity-100")} style={{ height: h(b.used - b.fromTopUps) }} />
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-6 gap-2 px-1 sm:gap-4 sm:px-2">
        {bars.map((b) => (
          <div key={b.week} className="grid gap-0.5 text-center">
            <span className={cn("type-key", b.now && "text-foreground")}>{b.week}</span>
            <span className="text-[length:var(--text-caption)] tabular-nums">{fmt(b.used)}</span>
          </div>
        ))}
      </div>
      <figcaption className="flex flex-wrap gap-x-5 gap-y-1.5 type-label">
        <span className="inline-flex items-center gap-1.5"><i className="size-2.5 bg-foreground" />Plan credits</span>
        <span className="inline-flex items-center gap-1.5"><i className="size-2.5 bg-brand" />Top-up credits</span>
        <span className="inline-flex items-center gap-1.5"><i className="size-2.5 border border-dashed border-muted-foreground" />Rest of this week at this pace</span>
      </figcaption>
    </figure>
  )
}

/** Shown to a visitor: there's no plan to bill yet. */
export function Billing() {
  const demo = useDemo()
  const { preset, planId, interval, used, total, added, remaining, purchases, autoTopUp, setAutoTopUp, openCredits } = demo
  if (preset.mode === "anonymous") {
    return (
      <PageShell title="Billing and plan">
        <NeedsAccount title="No plan yet">
          Sign up free for 25 credits a week and 100 GB for your own files. No card needed. Your plan, credits and invoices live
          here once you have an account.
        </NeedsAccount>
      </PageShell>
    )
  }

  const plan = getPlan(planId)
  const upgraded = planId !== preset.plan
  const advice = creditAdvice(planId, used, total, preset.day)
  const canUpgrade = advice.next.monthly !== null && advice.next.id !== plan.id
  // What the plan costs today. On introductory pricing the list price gets its own row, with the terms.
  const now = priceNow(plan, interval)
  const per = interval === "yearly" ? "year" : "month"
  const price = `${usd(now.charged)} a ${per}`
  const renews = upgraded ? (interval === "yearly" ? `${dateOf(preset.day)}, 2027` : `Jan ${monthDay(preset.day)}`) : NEXT_BILL
  const nextBill = now.charged
  const basePlan = getPlan(preset.plan)
  const pack = topUps.find((t) => t.id === autoTopUp?.packId) ?? topUps[0]
  const cap = autoTopUp?.cap ?? AUTO_TOPUP_CAP
  const packsPerMonth = Math.floor(cap / pack.price)
  const today = dateOf(preset.day)
  const invoices = [
    ...purchases.map((p) => ({ id: p.id, date: today, description: p.description, amount: p.amount, status: "Paid" as const })),
    ...pastInvoices(preset.id),
  ]

  return (
    <PageShell title="Billing and plan">
      {/* 01 · Plan */}
      <PageSection id="plan" title="Plan" description="What you pay for, and when you pay. Credits reset every week; billing is by the month.">
        <div className="grid gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <p className="type-heading-lg">{plan.name}</p>
            <Badge variant="outline">{interval === "yearly" ? "Billed yearly" : "Billed monthly"}</Badge>
          </div>
          <Facts
            rows={[
              [
                "Price",
                now.off ? (
                  <span key="p" className="flex flex-wrap items-center gap-2">
                    {price} <Badge variant="offer" className="-my-px">{now.off}% off</Badge>
                  </span>
                ) : (
                  price
                ),
              ],
              ...(now.off ? ([["List price", `${usd(now.list)} a ${per}. This is an introductory price. ${INTRO_TERMS}`]] as [string, React.ReactNode][]) : []),
              ["Includes", `${plan.creditsLabel} · ${plan.storage} · ${plan.users}`],
              ["Next bill", `${renews} · ${usd(nextBill)}${upgraded ? "" : " to Visa ending 4242"}`],
              ["Credits reset", `Every ${RESET_LABEL}, whatever day you're billed`],
            ]}
          />
        </div>
        {canUpgrade && advice.pick === "monthly" && (
          <Alert variant="brand">
            <AlertTitle>{advice.next.name} costs less at your pace</AlertTitle>
            <AlertDescription>
              <p>{advice.reason}</p>
            </AlertDescription>
          </Alert>
        )}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          {canUpgrade && (
            <Button variant={advice.pick === "monthly" ? "default" : "outline"} onClick={() => openCredits("monthly")}>
              {advice.pick === "monthly" ? `Upgrade to ${advice.next.name}` : "Change plan"}
            </Button>
          )}
          <Link href="/pricing" className="type-ui underline hover:no-underline">
            Compare plans
          </Link>
        </div>
      </PageSection>

      {/* 02 · Usage this week */}
      <PageSection id="usage" title="This week" description={`Credits and storage. Credits reset every ${RESET_LABEL}; top-up credits keep for 12 months.`}>
        <div className="grid gap-2">
          <p className="flex items-baseline gap-2.5">
            <span className="type-stat">
              {fmt(remaining)}
            </span>
            <span className="type-body-sm text-muted-foreground">credits left</span>
          </p>
        </div>
        <Meter
          label="Credits"
          used={used}
          total={total}
          added={added}
          ticks={added === 0}
          hint={upgraded ? `${plan.name} credits started ${today}. They reset on ${RESET_LABEL}.` : projection(used, total, preset.day)}
        />
        <Meter label="Storage" used={38} total={plan.id === "personal" || plan.id === "free" ? 100 : plan.id === "team" ? 1000 : 5000} unit="GB" />
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline" onClick={() => openCredits("topup")}>
            Top up
          </Button>
          <span className="type-label">From {usd(topUps[0].price)} for {fmt(topUps[0].credits)} credits. Prices are placeholders.</span>
        </div>
      </PageSection>

      {/* 03 · History */}
      <PageSection id="history" title="Usage history" description="Credits used each week, by the Monday it started. Anything above the dashed line came from top-ups.">
        <UsageChart
          weeks={usageHistory(preset.id)}
          current={upgraded ? preset.used : used}
          projected={upgraded ? preset.used : Math.max(used, advice.projected)}
          weekly={basePlan.credits ?? 0}
          planName={basePlan.name}
        />
      </PageSection>

      {/* 04 · Auto top-up */}
      <PageSection
        id="auto-top-up"
        title="Auto top-up"
        description="So questions never pause. A pack is bought only when your credits run out, never before."
      >
        <div className="grid grid-cols-[36px_minmax(0,1fr)] items-start gap-x-3 gap-y-1">
          <Switch
            id="auto-switch"
            checked={autoTopUp !== null}
            onCheckedChange={(on) => setAutoTopUp(on ? { packId: pack.id, cap } : null)}
          />
          <label htmlFor="auto-switch" className="cursor-pointer type-body-sm font-medium">
            Top up automatically when credits run out
          </label>
          <span className="col-start-2 type-body-sm text-muted-foreground">
            {autoTopUp ? "On. Uses the card on file; turn it off any time." : "Off. When you run out, new questions pause until you top up or your credits reset."}
          </span>
        </div>
        {autoTopUp && (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <label htmlFor="auto-pack" className="type-label">Pack</label>
                <Select value={pack.id} onValueChange={(v) => setAutoTopUp({ packId: v, cap: Math.max(cap, topUps.find((t) => t.id === v)!.price) })}>
                  <SelectTrigger id="auto-pack" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {topUps.map((t) => (
                      <SelectItem key={t.id} value={t.id}>
                        {fmt(t.credits)} credits · {usd(t.price)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <label htmlFor="auto-cap" className="type-label">Monthly limit</label>
                <Select value={String(cap)} onValueChange={(v) => setAutoTopUp({ packId: pack.id, cap: Number(v) })}>
                  <SelectTrigger id="auto-cap" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {autoTopUpCaps.filter((c) => c >= pack.price).map((c) => (
                      <SelectItem key={c} value={String(c)}>
                        Up to {usd(c)} a month
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Alert>
              <AlertTitle>What happens</AlertTitle>
              <AlertDescription>
                <p>
                  When your credits run out, we add {fmt(pack.credits)} credits and charge {usd(pack.price)} to the Visa ending 4242.
                  At most {packsPerMonth === 1 ? "once" : packsPerMonth === 2 ? "twice" : `${packsPerMonth} times`} a month ({usd(packsPerMonth * pack.price)}).
                  You get a receipt by email each time, and once the limit is reached, questions pause as usual.
                </p>
              </AlertDescription>
            </Alert>
          </>
        )}
      </PageSection>

      {/* 05 · Payment */}
      <PageSection id="payment" title="Payment" description="Card details stay with Stripe. Nothing is entered here.">
        <Facts
          rows={[
            ["Card", "Visa ending 4242 · expires 08/28"],
            ["Billing email", "maya@example.com"],
            ["Tax ID", <span key="t" className="text-muted-foreground">Not added</span>],
          ]}
        />
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline" disabled>
            Manage in Stripe
          </Button>
          <span className="type-label">Opens Stripe&apos;s billing portal in production. Concept: no card details anywhere.</span>
        </div>
      </PageSection>

      {/* 06 · Invoices */}
      <PageSection id="invoices" title="Invoices" description="Every charge, newest first. Each one has a PDF in Stripe.">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-0">Date</TableHead>
              <TableHead>Description</TableHead>
              <TableHead className="pr-0 text-right sm:pr-3.5">Amount</TableHead>
              <TableHead className="hidden pr-0 text-right sm:table-cell">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((inv) => (
              <TableRow key={inv.id}>
                <TableCell className="pl-0 text-[length:var(--text-caption)] tabular-nums">{inv.date}</TableCell>
                <TableCell className="type-body-sm">{inv.description}</TableCell>
                <TableCell className="pr-0 text-right text-[length:var(--text-caption)] tabular-nums sm:pr-3.5">{money(inv.amount)}</TableCell>
                <TableCell className="hidden pr-0 text-right sm:table-cell">
                  <Badge variant="success">{inv.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </PageSection>
    </PageShell>
  )
}

