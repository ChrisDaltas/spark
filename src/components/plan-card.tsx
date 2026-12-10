import Link from "next/link"
import { Building2, Check, HardDrive, Landmark, Search, Sprout, User, Users } from "lucide-react"
import { cn } from "cn"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  centsPerCredit,
  quote,
  usd,
  yearlyMonthly,
  yearlySavings,
  yearlyTotal,
  type BillingInterval,
  type Plan,
  type PlanId,
  type TopUp,
} from "@/lib/plans"

const planIcon: Record<PlanId, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  free: Sprout,
  personal: User,
  team: Users,
  business: Building2,
  enterprise: Landmark,
}

export function PlanLimits({ plan, className }: { plan: Plan; className?: string }) {
  const rows = [
    { icon: HardDrive, text: plan.storage },
    { icon: Search, text: plan.creditsLabel },
    { icon: Users, text: plan.users },
  ]
  return (
    <ul className={cn("grid gap-2.5", className)} aria-label={`${plan.name} limits`}>
      {rows.map(({ icon: Icon, text }) => (
        <li key={text} className="flex gap-2.5 text-[length:var(--text-field)] leading-[1.45] font-medium">
          <Icon className="mt-0.75 size-4 shrink-0" />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  )
}

export function PlanFeatures({ plan, className }: { plan: Plan; className?: string }) {
  return (
    <ul className={cn("grid gap-2.5", className)} aria-label={`${plan.name} features`}>
      {plan.features.map((f) => (
        <li key={f} className="flex gap-2.5 text-[length:var(--text-field)] leading-[1.45]">
          <Check className="mt-0.75 size-4 shrink-0 text-hue-cyan-strong" />
          <span>{f}</span>
        </li>
      ))}
    </ul>
  )
}

export function PlanName({ plan }: { plan: Plan }) {
  const Icon = planIcon[plan.id]
  return (
    <h3 className="flex items-center gap-2.5 type-display-xs">
      <Icon className="size-5 shrink-0" />
      {plan.name}
    </h3>
  )
}

export function PlanPrice({
  plan,
  price,
  period = "per month",
  note,
  was,
  off,
  lead,
}: {
  plan: Plan
  price?: number | null
  period?: string
  note?: string
  /** The list price this one replaces, struck through above it. */
  was?: number
  /** Percent off, shown as a tag beside the list price. */
  off?: number
  /**
   * A short line in the list-price row when there's no discount ("Stays free"). Pass `""` to
   * keep the row empty, so the prices of a row of cards stay on one line.
   */
  lead?: string
}) {
  const value = price === undefined ? plan.monthly : price
  const above = was !== undefined || lead !== undefined
  return (
    <div className="grid gap-1">
      {above && (
        <p className="flex h-6 items-center gap-2 text-sm text-muted-foreground">
          {was !== undefined ? (
            <>
              <s className="tabular-nums">
                <span className="sr-only">List price </span>
                {usd(was)}
              </s>
              {off ? <Badge variant="offer">{off}% off</Badge> : null}
            </>
          ) : (
            lead
          )}
        </p>
      )}
      <p className="flex flex-wrap items-baseline gap-1.5">
        <b className="type-display-md tabular-nums">{value === null ? "Contact us" : usd(value)}</b>
        {value !== null && <span className="text-sm text-muted-foreground">{period}</span>}
        {note && <em className="basis-full pt-1.5 text-[length:var(--text-label)] not-italic">{note}</em>}
      </p>
    </div>
  )
}

type Pricing = { price: number | null; period: string; note?: string; was?: number; off?: number; lead?: string }

/**
 * What a plan costs on a billing interval. Yearly shows the amount actually charged
 * (ten months), with the per-month equivalent and the saving underneath.
 * With `intro`, the introductory price, the list price it replaces and the percent off; plans
 * with no discount still get the list-price row, so a row of cards keeps its prices on one line.
 */
export function planPricing(plan: Plan, interval: BillingInterval, intro = false): Pricing {
  const m = plan.monthly
  if (m === null) return { price: null, period: "per month", note: undefined, lead: intro ? "" : undefined }
  if (m === 0) return { price: 0, period: "per month", note: "No card needed", lead: intro ? "Stays free" : undefined }
  const q = quote(plan, interval, intro)
  if (q.off > 0) {
    const year = quote(plan, "yearly", true)
    return interval === "yearly"
      ? { price: q.charged, period: "per year", was: q.list, off: q.off, note: `${usd(q.perMonth)} / mo · save ${usd(q.saved)}` }
      : { price: q.charged, period: "per month", was: q.list, off: q.off, note: `or ${usd(year.charged)} per year · ${year.off}% off` }
  }
  if (interval === "yearly")
    return {
      price: yearlyTotal(m),
      period: "per year",
      note: `${usd(yearlyMonthly(m))} / mo · save ${usd(yearlySavings(m))}`,
    }
  return { price: m, period: "per month", note: `or ${usd(yearlyTotal(m))} per year · save ${usd(yearlySavings(m))}` }
}

/**
 * The pricing-page plan card, matching graphon.ai/pricing.
 * A marketing component: plan name and price use the display scale, as on the live page.
 */
export function PlanCard({
  plan,
  interval = "monthly",
  intro = false,
  href,
  current = false,
  className,
}: {
  plan: Plan
  interval?: BillingInterval
  /** Show introductory pricing: the list price struck through, the percent off, the lower price. */
  intro?: boolean
  /** Where the button goes. Carry the plan and interval so sign-up knows the choice. */
  href?: string
  current?: boolean
  className?: string
}) {
  const pricing = planPricing(plan, interval, intro)
  const variant = current ? "outline" : plan.featured ? "brand" : plan.monthly === null ? "outline" : "default"
  const label = current ? "Current plan" : plan.cta
  return (
    <Card variant={plan.featured ? "featured" : "default"} className={cn("gap-0 px-6 pt-7 pb-7.5", className)}>
      {plan.featured && (
        <Badge variant="brand" className="absolute -top-3 left-6">
          Most popular
        </Badge>
      )}
      <PlanName plan={plan} />
      <p className="mt-2 min-h-10.5 type-body-sm text-muted-foreground">{plan.blurb}</p>
      <div className={cn("mt-3", intro ? "min-h-29" : "min-h-22")}>
        <PlanPrice plan={plan} {...pricing} />
      </div>
      {href && !current ? (
        <Button asChild variant={variant} className="mt-2 w-full">
          <Link href={href}>{label}</Link>
        </Button>
      ) : (
        <Button variant={variant} className="mt-2 w-full" disabled={current}>
          {label}
        </Button>
      )}
      <PlanLimits plan={plan} className="mt-5.5 border-t pt-5" />
      <PlanFeatures plan={plan} className="mt-5.5 border-t pt-5" />
    </Card>
  )
}

/**
 * A one-time credit pack on the pricing page: credits, price and the per-credit rate.
 * Informational here (packs are bought in the app), so it carries no button.
 */
export function CreditPackCard({ pack, className }: { pack: TopUp; className?: string }) {
  return (
    <Card className={cn("gap-0 px-6 pt-6 pb-5", className)}>
      {pack.tag && (
        <Badge variant="default" className="absolute -top-3 left-6">
          {pack.tag}
        </Badge>
      )}
      <p className="flex items-baseline gap-2">
        <b className="type-display-md tabular-nums">{pack.credits.toLocaleString("en-US")}</b>
        <span className="text-sm text-muted-foreground">credits</span>
      </p>
      <p className="mt-5 flex items-baseline justify-between gap-4 border-t pt-4">
        <span className="type-heading-lg tabular-nums">{usd(pack.price)}</span>
        <span className="type-label">{centsPerCredit(pack.price, pack.credits)}¢ per credit</span>
      </p>
    </Card>
  )
}
