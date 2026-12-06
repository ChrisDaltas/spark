import Link from "next/link"
import { Building2, Check, HardDrive, Landmark, Search, Sprout, User, Users } from "lucide-react"
import { cn } from "cn"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  centsPerCredit,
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
        <li key={text} className="flex gap-2.5 text-[15px] leading-[1.45] font-medium">
          <Icon className="mt-[3px] size-4 shrink-0" strokeWidth={1.5} />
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
        <li key={f} className="flex gap-2.5 text-[15px] leading-[1.45]">
          <Check className="mt-[3px] size-4 shrink-0 text-brand-strong" strokeWidth={1.5} />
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
      <Icon className="size-5 shrink-0" strokeWidth={1.5} />
      {plan.name}
    </h3>
  )
}

export function PlanPrice({
  plan,
  price,
  period = "per month",
  note,
}: {
  plan: Plan
  price?: number | null
  period?: string
  note?: string
}) {
  const value = price === undefined ? plan.monthly : price
  return (
    <p className="flex flex-wrap items-baseline gap-1.5">
      <b className="type-display-md tabular-nums">{value === null ? "Contact us" : usd(value)}</b>
      {value !== null && <span className="text-sm text-muted-foreground">{period}</span>}
      {note && <em className="basis-full pt-1.5 font-mono text-[length:var(--text-label)] tracking-mono not-italic">{note}</em>}
    </p>
  )
}

/**
 * What a plan costs on a billing interval. Yearly shows the amount actually charged
 * (ten months), with the per-month equivalent and the saving underneath.
 */
export function planPricing(plan: Plan, interval: BillingInterval) {
  const m = plan.monthly
  if (m === null) return { price: null, period: "per month", note: undefined }
  if (m === 0) return { price: 0, period: "per month", note: "No card needed" }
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
  href,
  current = false,
  className,
}: {
  plan: Plan
  interval?: BillingInterval
  /** Where the button goes. Carry the plan and interval so sign-up knows the choice. */
  href?: string
  current?: boolean
  className?: string
}) {
  const pricing = planPricing(plan, interval)
  const variant = current ? "outline" : plan.featured ? "brand" : plan.monthly === null ? "outline" : "default"
  const label = current ? "Current plan" : plan.cta
  return (
    <Card variant={plan.featured ? "featured" : "default"} className={cn("gap-0 px-6 pt-7 pb-[30px]", className)}>
      {plan.featured && (
        <Badge variant="brand" className="absolute -top-3 left-[22px]">
          Most popular
        </Badge>
      )}
      <PlanName plan={plan} />
      <p className="mt-2 min-h-[42px] type-body-sm text-muted-foreground">{plan.blurb}</p>
      <div className="mt-3 min-h-[88px]">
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
      <PlanLimits plan={plan} className="mt-[22px] border-t pt-5" />
      <PlanFeatures plan={plan} className="mt-[22px] border-t pt-5" />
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
        <Badge variant="default" className="absolute -top-3 left-[22px]">
          {pack.tag}
        </Badge>
      )}
      <p className="flex items-baseline gap-2">
        <b className="type-display-md tabular-nums">{pack.credits.toLocaleString("en-US")}</b>
        <span className="text-sm text-muted-foreground">credits</span>
      </p>
      <p className="mt-5 flex items-baseline justify-between gap-4 border-t pt-4">
        <span className="type-heading-lg tabular-nums">{usd(pack.price)}</span>
        <span className="label-mono">{centsPerCredit(pack.price, pack.credits)}¢ per credit</span>
      </p>
    </Card>
  )
}
