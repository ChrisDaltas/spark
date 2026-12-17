"use client"

import * as React from "react"
import Link from "next/link"
import { Check } from "lucide-react"
import { cn } from "cn"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"
import { useDemo } from "@/components/spark/demo-provider"
import { Facts, Panel } from "@/components/spark/page-shell"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { ChoiceGroup, ChoiceItem, ChoicePrice } from "@/components/ui/choice"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Meter } from "@/components/ui/meter"
import { BILL_DAYS, creditAdvice, dateOf, dayName, monthDay, projection, RESET_LABEL, sinceReset, type CreditPick } from "@/lib/demo"
import { AUTO_TOPUP_CAP as AUTO_CAP, getPlan, INTRO_TERMS, priceNow, topUps, usd, type Plan, type TopUp } from "@/lib/plans"

const fmt = (n: number) => n.toLocaleString("en-US")
const money = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
/** The footer stays on screen when the dialog scrolls (phones, short windows): the kit's muted strip under a hairline. */
const pinned = "sticky bottom-0 -mx-7 border-t bg-muted px-7 py-4"

type Step = "choose" | "review" | "done"
type Order =
  | { kind: "topup"; pack: TopUp; auto: boolean }
  | { kind: "plan"; plan: Plan; interval: "monthly" | "yearly"; from: Plan }

/** What the order costs each period, at today's prices (introductory while that runs). */
const orderPrice = (o: Order) => (o.kind === "topup" ? o.pack.price : priceNow(o.plan, o.interval).charged)

/** Unused days of the old plan's billing month at what it costs today, credited against an upgrade (simple day proration; to confirm with billing). `day` is the day of the demo week. */
const proration = (o: Order, day: number) =>
  o.kind === "topup" ? 0 : Math.round(priceNow(o.from).charged * ((BILL_DAYS - monthDay(day)) / BILL_DAYS) * 100) / 100

const orderToday = (o: Order, day: number) => Math.round((orderPrice(o) - proration(o, day)) * 100) / 100

/** The row that says a plan's price is introductory: how much is off, and that it can end. Empty at list prices. */
function introRow(o: Order): [string, React.ReactNode][] {
  if (o.kind === "topup") return []
  const q = priceNow(o.plan, o.interval)
  return q.off ? [["Introductory price", `${q.off}% off the ${usd(q.list)} list price. ${INTRO_TERMS}`]] : []
}

/**
 * The top-up packs as small plan cards: credits, price, and the pack's tag. `featured` is the pack
 * the advice suggests (the suggestion above names it), on the brand's soft ground; the chosen one
 * wears a 2px ink edge.
 */
function PackCards({ value, onValueChange, featured }: { value: string; onValueChange: (id: string) => void; featured?: string }) {
  return (
    <RadioGroupPrimitive.Root value={value} onValueChange={onValueChange} aria-label="Pack size" className="grid gap-2 sm:grid-cols-3">
      {topUps.map((t) => (
        <RadioGroupPrimitive.Item
          key={t.id}
          value={t.id}
          className={cn(
            "flex cursor-pointer items-center gap-3 rounded-md border bg-card p-3 text-left transition-colors hover:border-edge sm:grid sm:content-start sm:items-start sm:gap-2",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            "data-[state=checked]:border-foreground data-[state=checked]:ring-1 data-[state=checked]:ring-foreground",
            t.id === featured && "bg-brand-soft"
          )}
        >
          <span className="flex flex-1 items-baseline gap-1.5">
            <span className="type-heading-md tabular-nums">{fmt(t.credits)}</span>
            <span className="type-label">credits</span>
          </span>
          {t.tag && (
            <span className="sm:order-last">
              <Badge variant="outline">{t.tag}</Badge>
            </span>
          )}
          <span className="type-body-sm font-medium tabular-nums">{usd(t.price)}</span>
        </RadioGroupPrimitive.Item>
      ))}
    </RadioGroupPrimitive.Root>
  )
}

/**
 * Get more credits: one dialog for "top up or upgrade". It shows the usage, puts a pack, the next
 * plan and the next plan yearly side by side, recommends one with the reason, then hands off to a
 * checkout placeholder and ends on a receipt. No card is ever collected here.
 */
export function GetCreditsDialog() {
  const demo = useDemo()
  const { preset, planId, used, total, remaining, creditsDialog, closeCredits } = demo
  const plan = getPlan(planId)
  const advice = creditAdvice(planId, used, total, preset.day)
  const canUpgrade = advice.next.monthly !== null && advice.next.id !== plan.id

  const [step, setStep] = React.useState<Step>("choose")
  const [pick, setPick] = React.useState<CreditPick>("topup")
  const [packId, setPackId] = React.useState(advice.pack.id)
  const [auto, setAuto] = React.useState(false)
  const [order, setOrder] = React.useState<Order | null>(null)
  const [receiptNo, setReceiptNo] = React.useState("")

  // Each time the dialog opens, start over on the choice, preselecting what the person clicked
  // (or the recommendation when they didn't say).
  const [wasOpen, setWasOpen] = React.useState(false)
  if (creditsDialog.open !== wasOpen) {
    setWasOpen(creditsDialog.open)
    if (creditsDialog.open) {
      const wanted = creditsDialog.pick ?? advice.pick
      setStep("choose")
      setPick(!canUpgrade && wanted !== "topup" ? "topup" : wanted)
      setPackId(advice.pack.id)
      setAuto(false)
      setOrder(null)
    }
  }

  if (preset.mode === "anonymous") return null

  const pack = topUps.find((t) => t.id === packId) ?? advice.pack
  const next = advice.next
  const nextMonth = priceNow(next, "monthly")
  const nextYear = priceNow(next, "yearly")
  const recommended = (p: CreditPick) =>
    advice.pick === p ? <Badge variant="brand">Recommended</Badge> : null
  const suggestion =
    advice.pick === "topup" ? `a ${fmt(advice.pack.credits)}-credit top-up` : `${next.name}, monthly`

  function confirm() {
    const o: Order =
      pick === "topup"
        ? { kind: "topup", pack, auto }
        : { kind: "plan", plan: next, interval: pick, from: plan }
    setOrder(o)
    setStep("review")
  }

  function pay() {
    if (!order) return
    if (order.kind === "topup") {
      demo.topUp(order.pack.credits, order.pack.price)
      if (order.auto) demo.setAutoTopUp({ packId: order.pack.id, cap: AUTO_CAP })
    } else demo.upgrade(order.plan.id, order.interval, orderToday(order, preset.day))
    setReceiptNo(`GR-12${String(monthDay(preset.day)).padStart(2, "0")}-${String(1000 + used).slice(-4)}`)
    setStep("done")
  }

  return (
    <Dialog open={creditsDialog.open} onOpenChange={(open) => !open && closeCredits()}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] gap-6 overflow-y-auto pb-0 sm:max-w-150">
        {step === "choose" && (
          <>
            <DialogHeader>
              <DialogTitle>Get more credits</DialogTitle>
              <DialogDescription>
                {remaining === 0
                  ? `You used all ${fmt(total)} credits by ${dayName(preset.day)}. Your files and answers are safe; new questions are paused until ${RESET_LABEL}, or until you add credits.`
                  : `You've used ${fmt(used)} of ${fmt(total)} credits ${sinceReset(preset.day)}. ${projection(used, total, preset.day)}`}
              </DialogDescription>
              <p className="type-label">
                {plan.name} plan · resets {RESET_LABEL}
              </p>
            </DialogHeader>

            <Alert variant="brand">
              <AlertTitle>Our suggestion: {suggestion}</AlertTitle>
              <AlertDescription>
                <p>{advice.reason}</p>
              </AlertDescription>
            </Alert>

            <ChoiceGroup value={pick} onValueChange={(v) => setPick(v as CreditPick)} aria-label="How to get more credits">
              <ChoiceItem
                value="topup"
                title="Top up"
                badge={recommended("topup")}
                description="One-time. Keeps for 12 months. Your plan stays the same."
                aside={<ChoicePrice amount={usd(pack.price)} note="once" />}
              >
                <PackCards value={pack.id} onValueChange={setPackId} featured={advice.pick === "topup" ? advice.pack.id : undefined} />
                <div className="grid grid-cols-[16px_1fr] items-start gap-x-3 gap-y-1">
                  <Checkbox id="auto-topup" checked={auto} onCheckedChange={(c) => setAuto(c === true)} className="mt-0.5" />
                  <label htmlFor="auto-topup" className="cursor-pointer type-body-sm">
                    Top up automatically when I run out
                  </label>
                  <span className="type-label col-start-2">
                    Same pack, up to {usd(AUTO_CAP)} a month. Change it any time in Billing.
                  </span>
                </div>
              </ChoiceItem>

              {canUpgrade && (
                <>
                  <ChoiceItem
                    value="monthly"
                    title={`${next.name}, monthly`}
                    badge={recommended("monthly")}
                    description={`${fmt(next.credits ?? 0)} credits a week · ${next.storage} · ${next.users}`}
                    aside={
                      <ChoicePrice
                        amount={usd(nextMonth.charged)}
                        was={nextMonth.off ? usd(nextMonth.list) : undefined}
                        note="per month"
                        off={nextMonth.off ? `${nextMonth.off}% off` : undefined}
                      />
                    }
                  />
                  <ChoiceItem
                    value="yearly"
                    title={`${next.name}, yearly`}
                    badge={recommended("yearly")}
                    description={`${usd(nextYear.perMonth)} a month${nextYear.off ? "" : " with two months free"}. Credits still reset every week.`}
                    aside={
                      <ChoicePrice
                        amount={usd(nextYear.charged)}
                        was={nextYear.off ? usd(nextYear.list) : undefined}
                        note="per year"
                        off={nextYear.off ? `${nextYear.off}% off` : undefined}
                      />
                    }
                  />
                </>
              )}
            </ChoiceGroup>

            <DialogFooter className={cn(pinned, "sm:items-center sm:justify-between")}>
              <p className="type-label">Top-up prices are placeholders.</p>
              <Button variant="brand" onClick={confirm}>
                Continue ·{" "}
                {pick === "topup" ? usd(pack.price) : usd((pick === "yearly" ? nextYear : nextMonth).charged)}
              </Button>
            </DialogFooter>
          </>
        )}

        {step === "review" && order && (
          <>
            <DialogHeader>
              <DialogTitle>Review your order</DialogTitle>
              <DialogDescription>
                You pay on Stripe&apos;s checkout page. Nothing is charged until you confirm there.
              </DialogDescription>
            </DialogHeader>

            <Panel>
              <Facts
                rows={
                  order.kind === "topup"
                    ? [
                        ["Order", `${fmt(order.pack.credits)} credits, one-time`],
                        ["Due today", money(order.pack.price)],
                        [
                          "After that",
                          order.auto
                            ? `The same pack whenever you run out, up to ${usd(AUTO_CAP)} a month`
                            : "Nothing. Your plan doesn't change.",
                        ],
                        ["Credits", `Added right away. Used after your weekly credits, and keep for 12 months.`],
                      ]
                    : [
                        ["Order", `${order.plan.name} plan, billed ${order.interval}`],
                        [
                          "Due today",
                          `${money(orderToday(order, preset.day))}: ${money(orderPrice(order))} less ${money(proration(order, preset.day))} for the unused days of ${order.from.name}`,
                        ],
                        ["After that", `${usd(orderPrice(order))} a ${order.interval === "yearly" ? "year" : "month"}, from today`],
                        ...introRow(order),
                        ["Credits", `${fmt(order.plan.credits ?? 0)} a week, starting now. They reset every ${RESET_LABEL}. Unused top-up credits come with you.`],
                      ]
                }
              />
            </Panel>

            <div className="grid gap-1 rounded-lg border border-dashed border-edge p-4">
              <p className="type-body-sm font-medium">Stripe Checkout</p>
              <p className="type-body-sm text-muted-foreground">
                In the product this opens Stripe&apos;s page with the saved card. This concept stops here: no card is
                collected.
              </p>
            </div>

            <DialogFooter className={cn(pinned, "sm:justify-between")}>
              <Button variant="ghost" onClick={() => setStep("choose")}>
                Back
              </Button>
              <Button variant="brand" onClick={pay}>
                Continue to checkout (Stripe)
              </Button>
            </DialogFooter>
          </>
        )}

        {step === "done" && order && (
          <>
            <DialogHeader>
              <p className="flex items-center gap-2 type-body-sm font-medium">
                <span aria-hidden className="inline-flex size-6 items-center justify-center rounded-full bg-success text-primary-foreground">
                  <Check className="size-3.5" strokeWidth={2.5} />
                </span>
                Payment confirmed
              </p>
              <DialogTitle>
                {order.kind === "topup" ? `${fmt(order.pack.credits)} credits added` : `You're on ${order.plan.name}`}
              </DialogTitle>
              <DialogDescription>
                {order.kind === "topup"
                  ? "Pick up where you left off."
                  : `Your workspace has ${order.plan.name} limits from now on. Pick up where you left off.`}
              </DialogDescription>
            </DialogHeader>

            <Meter
              label="This week"
              used={used}
              total={total}
              added={demo.added}
              hint={`${fmt(remaining)} credits left. ${projection(used, total, preset.day)}`}
            />

            <Panel>
              <Facts
                rows={[
                  ["Receipt", receiptNo],
                  [
                    "Paid",
                    order.kind === "topup"
                      ? `${money(order.pack.price)} · ${fmt(order.pack.credits)} credits`
                      : `${money(orderToday(order, preset.day))} · ${order.plan.name}, ${order.interval}`,
                  ],
                  ["Date", `${dateOf(preset.day)}, 2026`],
                  ...(order.kind === "topup" && order.auto
                    ? ([["Auto top-up", `On. The same pack when you run out, up to ${usd(AUTO_CAP)} a month.`]] as [string, string][])
                    : []),
                  ["Email", "A copy of this receipt is on its way to you."],
                ]}
              />
            </Panel>

            <DialogFooter className={cn(pinned, "sm:items-center sm:justify-between")}>
              <Link href="/pricing#faq" className="type-label underline hover:text-foreground">
                How credits work
              </Link>
              <Button onClick={closeCredits}>Back to work</Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
