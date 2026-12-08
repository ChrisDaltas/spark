"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "cn"
import { useDemo } from "@/components/spark/demo-provider"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Meter } from "@/components/ui/meter"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { creditAdvice, pastInvoices, projection, RESET_LABEL, usageHistory } from "@/lib/demo"
import { AUTO_TOPUP_CAP, autoTopUpCaps, getPlan, topUps, usd, yearlyTotal } from "@/lib/plans"

const fmt = (n: number) => n.toLocaleString("en-US")
const money = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

/** A settings section: 1px ink rule on top, a 240px label column beside the content on wide screens. */
function Section({ title, description, children, id }: { title: string; description?: React.ReactNode; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className="grid gap-5 border-t border-foreground pt-6 pb-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8">
      <div className="grid content-start gap-1.5">
        <h2 id={id ? `${id}-title` : undefined} className="type-heading-md">
          {title}
        </h2>
        {description && <p className="type-body-sm text-muted-foreground">{description}</p>}
      </div>
      <div className="grid min-w-0 content-start gap-6">{children}</div>
    </section>
  )
}

/** Key / value rows under an ink rule. */
function Facts({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="border-t border-foreground">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[120px_minmax(0,1fr)] gap-4 border-b py-2.5 sm:grid-cols-[160px_minmax(0,1fr)]">
          <dt className="key-mono pt-0.5">{k}</dt>
          <dd className="type-body-sm">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

/**
 * Credits used per month. Ink up to the plan's monthly credits, cyan for what came from top-ups,
 * and this month drawn as used so far plus a dashed outline to where the pace leads.
 */
function UsageChart({ months, current, projected, monthly, planName }: {
  months: { month: string; used: number; fromTopUps: number }[]
  current: number
  projected: number
  monthly: number
  planName: string
}) {
  const max = Math.max(monthly, projected, current, ...months.map((m) => m.used)) * 1.12
  const h = (n: number) => `${(n / max) * 100}%`
  const bars = [
    ...months.map((m) => ({ ...m, now: false, ahead: 0 })),
    { month: "Dec", used: current, fromTopUps: Math.max(0, current - monthly), now: true, ahead: Math.max(0, projected - current) },
  ]
  return (
    <figure className="grid gap-3">
      <div className="relative h-48 border-b border-foreground" role="img" aria-label={`Credits used per month, July to December. ${planName} includes ${fmt(monthly)} a month. This month: ${fmt(current)} so far, about ${fmt(projected)} at this pace.`}>
        <div className="absolute inset-x-0 z-10 border-t border-dashed border-foreground" style={{ bottom: h(monthly) }}>
          <span className="label-mono absolute left-0 -top-5 bg-background pr-2">{fmt(monthly)} a month on {planName}</span>
        </div>
        <div className="absolute inset-0 grid grid-cols-6 items-end gap-2 px-1 sm:gap-4 sm:px-2">
          {bars.map((b) => (
            <div key={b.month} className="flex h-full flex-col justify-end">
              {b.ahead > 0 && <div className="border border-b-0 border-dashed border-muted-foreground" style={{ height: h(b.ahead) }} />}
              {b.fromTopUps > 0 && <div className="bg-(image:--brand-paint)" style={{ height: h(b.fromTopUps) }} />}
              <div className={cn("bg-foreground", b.now && "opacity-100")} style={{ height: h(b.used - b.fromTopUps) }} />
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-6 gap-2 px-1 sm:gap-4 sm:px-2">
        {bars.map((b) => (
          <div key={b.month} className="grid gap-0.5 text-center">
            <span className={cn("key-mono", b.now && "text-foreground")}>{b.month}</span>
            <span className="font-mono text-[13px] tabular-nums">{fmt(b.used)}</span>
          </div>
        ))}
      </div>
      <figcaption className="flex flex-wrap gap-x-5 gap-y-1.5 label-mono">
        <span className="inline-flex items-center gap-1.5"><i className="size-2.5 bg-foreground" />Plan credits</span>
        <span className="inline-flex items-center gap-1.5"><i className="size-2.5 bg-(image:--brand-paint)" />Top-up credits</span>
        <span className="inline-flex items-center gap-1.5"><i className="size-2.5 border border-dashed border-muted-foreground" />Rest of December at this pace</span>
      </figcaption>
    </figure>
  )
}

/** Shown to a visitor: there's no plan to bill yet. */
function NoPlan() {
  const { setPreset } = useDemo()
  return (
    <Section title="No plan yet" description="You're trying Spark without an account.">
      <p className="type-body text-muted-foreground">
        Sign up free for 100 credits a month and 100 GB for your own files. No card needed. Your plan, credits and invoices live
        here once you have an account.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <Button asChild>
          <Link href="/signup?plan=free">Sign up free</Link>
        </Button>
        <Button variant="ghost" onClick={() => setPreset("p80")}>
          Show a signed-in account
        </Button>
      </div>
    </Section>
  )
}

export function Billing() {
  const demo = useDemo()
  const { preset, planId, interval, used, total, added, remaining, purchases, autoTopUp, setAutoTopUp, openCredits } = demo
  if (preset.mode === "anonymous") {
    return (
      <Shell visitor>
        <NoPlan />
      </Shell>
    )
  }

  const plan = getPlan(planId)
  const upgraded = planId !== preset.plan
  const advice = creditAdvice(planId, used, total, preset.day)
  const canUpgrade = advice.next.monthly !== null && advice.next.id !== plan.id
  const price = interval === "yearly" ? `${usd(yearlyTotal(plan.monthly ?? 0))} a year` : `${usd(plan.monthly ?? 0)} a month`
  const renews = upgraded ? (interval === "yearly" ? `Dec ${preset.day}, 2027` : `Jan ${preset.day}`) : RESET_LABEL
  const nextBill = interval === "yearly" ? yearlyTotal(plan.monthly ?? 0) : (plan.monthly ?? 0)
  const basePlan = getPlan(preset.plan)
  const pack = topUps.find((t) => t.id === autoTopUp?.packId) ?? topUps[0]
  const cap = autoTopUp?.cap ?? AUTO_TOPUP_CAP
  const packsPerMonth = Math.floor(cap / pack.price)
  const today = `Dec ${preset.day}`
  const invoices = [
    ...purchases.map((p) => ({ id: p.id, date: today, description: p.description, amount: p.amount, status: "Paid" as const })),
    ...pastInvoices(preset.id),
  ]

  return (
    <Shell>
      {/* 01 · Plan */}
      <Section id="plan" title="Plan" description="What you pay for, and when it renews.">
        <div className="grid gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <p className="type-heading-lg">{plan.name}</p>
            <Badge variant="outline">{interval === "yearly" ? "Yearly" : "Monthly"}</Badge>
          </div>
          <Facts
            rows={[
              ["Price", price],
              ["Includes", `${plan.creditsLabel} · ${plan.storage} · ${plan.users}`],
              ["Renews", `${renews} · ${usd(nextBill)}${upgraded ? "" : " to Visa ending 4242"}`],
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
          <Link href="/pricing" className="type-ui underline underline-offset-[3px] hover:no-underline">
            Compare plans
          </Link>
        </div>
      </Section>

      {/* 02 · Usage this period */}
      <Section id="usage" title="This period" description={`Credits and storage. Credits reset ${upgraded ? renews : RESET_LABEL}; top-up credits keep for 12 months.`}>
        <div className="grid gap-2">
          <p className="flex items-baseline gap-2.5">
            <span className={cn("type-stat", demo.status === "warning" && "text-warning-strong", demo.status === "exhausted" && "text-destructive")}>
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
          hint={upgraded ? `New period on ${plan.name} started ${today}.` : projection(used, total, preset.day)}
        />
        <Meter label="Storage" used={38} total={plan.id === "personal" || plan.id === "free" ? 100 : plan.id === "team" ? 1000 : 5000} unit="GB" />
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline" onClick={() => openCredits("topup")}>
            Top up
          </Button>
          <span className="label-mono">From {usd(topUps[0].price)} for {fmt(topUps[0].credits)} credits. Prices are placeholders.</span>
        </div>
      </Section>

      {/* 03 · History */}
      <Section id="history" title="Usage history" description="Credits used each month. Anything above the dashed line came from top-ups.">
        <UsageChart
          months={usageHistory(preset.id)}
          current={upgraded ? preset.used : used}
          projected={upgraded ? preset.used : Math.max(used, advice.projected)}
          monthly={basePlan.credits ?? 0}
          planName={basePlan.name}
        />
      </Section>

      {/* 04 · Auto top-up */}
      <Section
        id="auto-top-up"
        title="Auto top-up"
        description="So questions never pause. A pack is bought only when your credits run out, never before."
      >
        <div className="grid grid-cols-[36px_minmax(0,1fr)] items-start gap-x-3 gap-y-1">
          <Switch
            id="auto-switch"
            checked={autoTopUp !== null}
            onCheckedChange={(on) => setAutoTopUp(on ? { packId: pack.id, cap } : null)}
            className="mt-0.5"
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
                <label htmlFor="auto-pack" className="label-mono">Pack</label>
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
                <label htmlFor="auto-cap" className="label-mono">Monthly limit</label>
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
      </Section>

      {/* 05 · Payment */}
      <Section id="payment" title="Payment" description="Card details stay with Stripe. Nothing is entered here.">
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
          <span className="label-mono">Opens Stripe&apos;s billing portal in production. Concept: no card details anywhere.</span>
        </div>
      </Section>

      {/* 06 · Invoices */}
      <Section id="invoices" title="Invoices" description="Every charge, newest first. Each one has a PDF in Stripe.">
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
                <TableCell className="pl-0 font-mono text-[13px] tabular-nums">{inv.date}</TableCell>
                <TableCell className="type-body-sm">{inv.description}</TableCell>
                <TableCell className="pr-0 text-right font-mono text-[13px] tabular-nums sm:pr-3.5">{money(inv.amount)}</TableCell>
                <TableCell className="hidden pr-0 text-right sm:table-cell">
                  <Badge variant="success">{inv.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Section>
    </Shell>
  )
}

function Shell({ children, visitor = false }: { children: React.ReactNode; visitor?: boolean }) {
  return (
    <main className="mx-auto w-full max-w-[1040px] flex-1 px-5 pt-10 pb-16 sm:px-8 sm:pt-14">
      <header className="grid gap-2 pb-10">
        <p className="label-mono">{visitor ? "Spark · no account yet" : "Maya Ortiz\u2019s workspace"}</p>
        <h1 className="type-heading-xl">Billing and plan</h1>
      </header>
      {children}
    </main>
  )
}
