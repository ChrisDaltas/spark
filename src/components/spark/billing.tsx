"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "cn"
import { useDemo } from "@/components/spark/demo-provider"
import { Facts, NeedsAccount, PageSection, PageShell, Panel } from "@/components/spark/page-shell"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Meter } from "@/components/ui/meter"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { creditAdvice, dateOf, monthDay, NEXT_BILL, pastInvoices, projection, RESET_LABEL, THIS_WEEK, usageHistory } from "@/lib/demo"
import { AUTO_TOPUP_CAP, autoTopUpCaps, getPlan, INTRO_TERMS, priceNow, topUps, usd } from "@/lib/plans"

const fmt = (n: number) => n.toLocaleString("en-US")
const money = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

/**
 * Credits used per week. Brand orange up to the plan's weekly credits, gray for what came from
 * top-ups, and this week drawn as used so far plus a dashed outline to where the pace leads. Each
 * bar is named for the Monday its week started on.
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
      <div className="relative mt-5 h-48 border-b" role="img" aria-label={`Credits used per week, the last six weeks. ${planName} includes ${fmt(weekly)} a week. This week: ${fmt(current)} so far, about ${fmt(projected)} at this pace.`}>
        <div className="absolute inset-x-0 z-10 border-t border-dashed border-edge" style={{ bottom: h(weekly) }}>
          <span className="type-label absolute left-0 -top-5 bg-card pr-2">
            {fmt(weekly)} a week<span className="hidden sm:inline"> on {planName}</span>
          </span>
        </div>
        <div className="absolute inset-0 grid grid-cols-6 items-end gap-2 px-1 sm:gap-6 sm:px-3">
          {bars.map((b) => (
            <div key={b.week} className="mx-auto flex h-full w-full max-w-14 flex-col justify-end">
              {b.ahead > 0 && <div className="rounded-t-sm border border-b-0 border-dashed border-muted-foreground" style={{ height: h(b.ahead) }} />}
              <div className={cn("flex flex-col overflow-hidden", b.ahead === 0 && "rounded-t-sm")} style={{ height: h(b.used) }}>
                {b.fromTopUps > 0 && <div className="bg-muted-foreground" style={{ height: `${(b.fromTopUps / b.used) * 100}%` }} />}
                <div className="flex-1 bg-brand" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-6 gap-2 px-1 sm:gap-6 sm:px-3">
        {bars.map((b) => (
          <div key={b.week} className="grid gap-0.5 text-center">
            <span className={cn("type-label", b.now && "font-medium text-foreground")}>{b.week}</span>
            <span className="type-caption tabular-nums">{fmt(b.used)}</span>
          </div>
        ))}
      </div>
      <figcaption className="flex flex-wrap gap-x-5 gap-y-1.5 type-label">
        <span className="inline-flex items-center gap-1.5"><i className="size-2.5 rounded-xs bg-brand" />Plan credits</span>
        <span className="inline-flex items-center gap-1.5"><i className="size-2.5 rounded-xs bg-muted-foreground" />Top-up credits</span>
        <span className="inline-flex items-center gap-1.5"><i className="size-2.5 rounded-xs border border-dashed border-muted-foreground" />Rest of this week at this pace</span>
      </figcaption>
    </figure>
  )
}

/** Billing and plan. A visitor sees why there's no plan to bill yet. */
export function Billing() {
  const demo = useDemo()
  const { preset, planId, interval, used, total, added, remaining, status, purchases, autoTopUp, setAutoTopUp, openCredits } = demo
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
  const renews = upgraded ? (interval === "yearly" ? `${dateOf(preset.day)}, 2027` : `Jan ${monthDay(preset.day)}`) : NEXT_BILL
  const nextBill = now.charged
  const basePlan = getPlan(preset.plan)
  const pack = topUps.find((t) => t.id === autoTopUp?.packId) ?? topUps[0]
  const cap = autoTopUp?.cap ?? AUTO_TOPUP_CAP
  const packsPerMonth = Math.floor(cap / pack.price)
  const today = dateOf(preset.day)
  const storageUsed = 38
  const storageTotal = plan.id === "personal" || plan.id === "free" ? 100 : plan.id === "team" ? 1000 : 5000
  const invoices = [
    ...purchases.map((p) => ({ id: p.id, date: today, description: p.description, amount: p.amount, status: "Paid" as const })),
    ...pastInvoices(preset.id),
  ]

  // The one brand button on the page: the upgrade when it's the advice, otherwise the top-up once
  // credits run low (80% and up). With nothing to act on, no button is orange.
  const upgradeIsTheAction = canUpgrade && advice.pick === "monthly"
  const topUpIsTheAction = !upgradeIsTheAction && status !== "ok"

  return (
    <PageShell title="Billing and plan">
      {/* 01 · Plan */}
      <PageSection id="plan" title="Current plan" description="What you pay for, and when you pay. Credits reset every week; billing is by the month.">
        <Panel
          header={
            <>
              <div className="grid gap-2">
                <p className="flex flex-wrap items-center gap-2">
                  <span className="type-heading-md">{plan.name}</span>
                  <Badge variant="outline">{interval === "yearly" ? "Billed yearly" : "Billed monthly"}</Badge>
                </p>
                <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="type-heading-xl tabular-nums">{usd(now.charged)}</span>
                  <span className="type-body-sm text-muted-foreground">a {per}</span>
                  {now.off ? <Badge variant="offer" className="self-center">{now.off}% off</Badge> : null}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button asChild variant="outline">
                  <Link href="/pricing">Compare plans</Link>
                </Button>
                {canUpgrade && (
                  <Button variant={upgradeIsTheAction ? "brand" : "outline"} onClick={() => openCredits("monthly")}>
                    {upgradeIsTheAction ? `Upgrade to ${advice.next.name}` : "Change plan"}
                  </Button>
                )}
              </div>
            </>
          }
        >
          <Facts
            rows={[
              ...(now.off ? ([["List price", `${usd(now.list)} a ${per}. This is an introductory price. ${INTRO_TERMS}`]] as [string, React.ReactNode][]) : []),
              ["Includes", `${plan.creditsLabel} · ${plan.storage} · ${plan.users}`],
              ["Next bill", `${renews} · ${usd(nextBill)}${upgraded ? "" : " to Visa ending 4242"}`],
              ["Credits reset", `Every ${RESET_LABEL}, whatever day you're billed`],
            ]}
          />
        </Panel>
        {upgradeIsTheAction && (
          <Alert variant="brand">
            <AlertTitle>{advice.next.name} costs less at your pace</AlertTitle>
            <AlertDescription>
              <p>{advice.reason}</p>
            </AlertDescription>
          </Alert>
        )}
      </PageSection>

      {/* 02 · Usage this week */}
      <PageSection
        id="usage"
        title="This week"
        description={`Credits and storage. Credits reset every ${RESET_LABEL}; top-up credits keep for 12 months.`}
        action={
          <Button variant={topUpIsTheAction ? "brand" : upgradeIsTheAction ? "outline" : "default"} onClick={() => openCredits("topup")}>
            Top up
          </Button>
        }
      >
        <Panel
          header={
            <p className="flex items-baseline gap-2">
              <span className="type-heading-xl tabular-nums">{fmt(remaining)}</span>
              <span className="type-body-sm text-muted-foreground">credits left</span>
            </p>
          }
          bodyClassName="gap-5"
        >
          <Meter
            label="Credits"
            used={used}
            total={total}
            added={added}
            ticks={added === 0}
            hint={upgraded ? `${plan.name} credits started ${today}. They reset on ${RESET_LABEL}.` : projection(used, total, preset.day)}
          />
          <Meter label="Storage" used={storageUsed} total={storageTotal} unit="GB" />
        </Panel>
        <p className="type-label">From {usd(topUps[0].price)} for {fmt(topUps[0].credits)} credits. Prices are placeholders.</p>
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
        <div className="grid gap-4 border-t pt-4">
          <div className="flex items-start justify-between gap-6">
            <div className="grid gap-1">
              <label htmlFor="auto-switch" className="cursor-pointer type-body-sm font-medium">
                Top up automatically when credits run out
              </label>
              <span className="type-body-sm text-muted-foreground">
                {autoTopUp ? "On. Uses the card on file; turn it off any time." : "Off. When you run out, new questions pause until you top up or your credits reset."}
              </span>
            </div>
            <Switch
              id="auto-switch"
              className="mt-0.5"
              checked={autoTopUp !== null}
              onCheckedChange={(on) => setAutoTopUp(on ? { packId: pack.id, cap } : null)}
            />
          </div>
          {autoTopUp && (
            <div className="grid gap-4 border-t pt-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="auto-pack">Pack</Label>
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
                <Label htmlFor="auto-cap">Monthly limit</Label>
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
          )}
        </div>
        {autoTopUp && (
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
        )}
      </PageSection>

      {/* 05 · Payment */}
      <PageSection
        id="payment"
        title="Payment"
        description="Card details stay with Stripe. Nothing is entered here."
        action={
          <Button variant="outline" disabled>
            Manage in Stripe
          </Button>
        }
      >
        <Facts
          className="border-t pt-4"
          rows={[
            ["Card", "Visa ending 4242 · expires 08/28"],
            ["Billing email", "maya@example.com"],
            ["Tax ID", <span key="t" className="text-muted-foreground">Not added</span>],
          ]}
        />
        <p className="type-label">Opens Stripe&apos;s billing portal in production. Concept: no card details anywhere.</p>
      </PageSection>

      {/* 06 · Invoices */}
      <PageSection id="invoices" title="Invoices" description="Every charge, newest first. Each one has a PDF in Stripe.">
        <div className="overflow-hidden rounded-lg border">
          <Table>
            <TableHeader className="bg-muted [&_tr]:border-border">
              <TableRow>
                {/* Under sm the date moves under the description, so the amount stays in view. */}
                <TableHead className="hidden pl-4 sm:table-cell">Date</TableHead>
                <TableHead className="pl-4 sm:pl-3.5">Description</TableHead>
                <TableHead className="pr-4 text-right sm:pr-3.5">Amount</TableHead>
                <TableHead className="hidden pr-4 text-right sm:table-cell">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((inv) => (
                <TableRow key={inv.id} className="h-14">
                  <TableCell className="hidden pl-4 type-body-sm text-muted-foreground tabular-nums sm:table-cell">{inv.date}</TableCell>
                  <TableCell className="py-2 pl-4 whitespace-normal sm:pl-3.5">
                    <span className="block type-body-sm font-medium">{inv.description}</span>
                    <span className="block type-label tabular-nums sm:hidden">{inv.date}</span>
                  </TableCell>
                  <TableCell className="pr-4 text-right type-body-sm font-medium tabular-nums sm:pr-3.5">{money(inv.amount)}</TableCell>
                  <TableCell className="hidden pr-4 text-right sm:table-cell">
                    <Badge variant="success">{inv.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </PageSection>
    </PageShell>
  )
}

