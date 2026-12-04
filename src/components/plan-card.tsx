import { Building2, Check, HardDrive, Landmark, Search, Sprout, User, Users } from "lucide-react"
import { cn } from "cn"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { Plan, PlanId } from "@/lib/plans"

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

export function PlanPrice({ plan, price, note }: { plan: Plan; price?: number | null; note?: string }) {
  const value = price === undefined ? plan.monthly : price
  return (
    <p className="flex flex-wrap items-baseline gap-1.5">
      <b className="type-display-md tabular-nums">
        {value === null ? "Contact us" : `$${value}`}
      </b>
      {value !== null && <span className="text-sm text-muted-foreground">per month</span>}
      {note && <em className="basis-full pt-1.5 font-mono text-label tracking-mono not-italic">{note}</em>}
    </p>
  )
}

/**
 * The pricing-page plan card, matching graphon.ai/pricing.
 * A marketing component: plan name and price use the display scale, as on the live page.
 */
export function PlanCard({
  plan,
  price,
  note,
  current = false,
  className,
}: {
  plan: Plan
  price?: number | null
  note?: string
  current?: boolean
  className?: string
}) {
  return (
    <Card variant={plan.featured ? "featured" : "default"} className={cn("gap-0 px-6 pt-7 pb-[30px]", className)}>
      {plan.featured && (
        <Badge variant="brand" className="absolute -top-3 left-[22px]">
          Most popular
        </Badge>
      )}
      <PlanName plan={plan} />
      <div className="mt-5 min-h-[88px]">
        <PlanPrice plan={plan} price={price} note={note} />
      </div>
      <Button
        variant={current ? "outline" : plan.featured ? "brand" : plan.monthly === null ? "outline" : "default"}
        className="mt-2 w-full"
        disabled={current}
      >
        {current ? "Current plan" : plan.cta}
      </Button>
      <PlanLimits plan={plan} className="mt-[22px] border-t pt-5" />
      <PlanFeatures plan={plan} className="mt-[22px] border-t pt-5" />
    </Card>
  )
}
