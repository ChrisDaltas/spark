// Graphon's published plans (graphon.ai/pricing, captured Dec 4, 2026).
// "Queries" on the live page; this concept calls them credits (1 credit = 1 query).
//
// Two clocks, kept apart (decided Dec 10, 2026):
//   - Credits reset every week, on every plan, paid ones included. A paid person can hit the weekly limit.
//   - Billing is monthly (or yearly). Money, invoices and the auto top-up cap all count by the month.
// Graphon publishes queries per month (100, 500, 25,000, 100,000). PROPOSED: a quarter of that each week.

export type PlanId = "free" | "personal" | "team" | "business" | "enterprise"

export type Plan = {
  id: PlanId
  name: string
  /** One line on who the plan is for (concept copy; not on the live page). */
  blurb: string
  /** USD per month on monthly billing; null = contact sales. */
  monthly: number | null
  storage: string
  /** Credits a week. They reset every Monday; null = no limit to show. */
  credits: number | null
  creditsLabel: string
  users: string
  features: string[]
  cta: string
  featured?: boolean
}

export const YEARLY_MONTHS_FREE = 2

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    blurb: "Try Graphon on your own files.",
    monthly: 0,
    storage: "100 GB storage",
    credits: 25,
    creditsLabel: "25 credits / week",
    users: "1 user",
    features: ["S3 compatible API", "Search / Answer / Research API", "Claude / Codex / Grok plugin"],
    cta: "Start free",
  },
  {
    id: "personal",
    name: "Personal",
    blurb: "For solo work and small projects.",
    monthly: 25,
    storage: "100 GB storage",
    credits: 125,
    creditsLabel: "125 credits / week",
    users: "3 users",
    features: ["S3 compatible API", "Search", "Answers", "Research", "MCP server for coding agents"],
    cta: "Get started",
  },
  {
    id: "team",
    name: "Team",
    blurb: "For a team sharing one workspace.",
    monthly: 100,
    storage: "1 TB storage",
    credits: 6_250,
    creditsLabel: "6,250 credits / week",
    users: "10 users",
    features: ["Everything in Personal", "Role based access control", "Workspace API keys and webhooks", "Email support"],
    cta: "Get started",
  },
  {
    id: "business",
    name: "Business",
    blurb: "For companies that run on Graphon every day.",
    monthly: 500,
    storage: "5 TB storage",
    credits: 25_000,
    creditsLabel: "25K credits / week",
    users: "Unlimited users",
    features: ["Everything in Team", "Security and compliance documents", "Onboarding help for your team", "Priority support"],
    cta: "Get started",
    featured: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    blurb: "For security reviews, SSO and custom terms.",
    monthly: null,
    storage: "Bring the whole data lake",
    credits: null,
    creditsLabel: "Curiosity, uncapped",
    users: "Invite the whole org chart",
    features: [
      "Everything in Business",
      "SSO with SAML or OIDC",
      "SCIM provisioning",
      "SOC 2 Type II report",
      "Audit logs",
      "Uptime SLA",
      "Custom terms and invoicing",
      "Named support contact",
      "Security review and DPA",
    ],
    cta: "Contact sales",
  },
]

export const getPlan = (id: PlanId) => plans.find((p) => p.id === id)!

export type BillingInterval = "monthly" | "yearly"

/** Yearly billing = pay for 10 months. Total charged once a year. */
export const yearlyTotal = (monthly: number) => monthly * (12 - YEARLY_MONTHS_FREE)

/** What yearly billing saves over twelve monthly payments. */
export const yearlySavings = (monthly: number) => monthly * YEARLY_MONTHS_FREE

/** Yearly billing = pay for 10 months. Returns the effective monthly price. */
export const yearlyMonthly = (monthly: number) =>
  Math.round(((monthly * (12 - YEARLY_MONTHS_FREE)) / 12) * 100) / 100

// Introductory pricing. PROPOSED (Dec 10, 2026): while it runs, every paid self-serve plan costs less
// than its list price. Three rules, all of them here:
//   1. The bigger the plan, the bigger the discount (`introOff`, percent off the list price).
//   2. Yearly billing adds `INTRO_YEARLY_BONUS` percentage points to the plan's discount. It replaces
//      "two months free" (about 17%), which is what yearly saves at list prices.
//   3. It has no end date and can end at any time.
// Free and Enterprise have no discount, and top-ups aren't part of it. The percentages are placeholders.
export const introOff: Partial<Record<PlanId, number>> = { personal: 10, team: 20, business: 30 }
export const INTRO_YEARLY_BONUS = 20
/** Days of notice a subscriber gets before an introductory price changes. PROPOSED. */
export const INTRO_NOTICE_DAYS = 30

/** Percent off the list price on introductory pricing. 0 for Free and Enterprise. */
export const introPercent = (plan: Plan, interval: BillingInterval) => {
  const base = introOff[plan.id]
  return base === undefined ? 0 : base + (interval === "yearly" ? INTRO_YEARLY_BONUS : 0)
}

/**
 * Is introductory pricing running? One switch. The app (the upgrade dialog, the billing page, the
 * top-up-or-upgrade advice) and the emails follow it. /pricing always shows it on and /pricing/list
 * always shows it off, so the two can be compared whichever way this is set.
 */
export const INTRO_LIVE = true

/** The terms that go wherever an introductory price is charged. */
export const INTRO_TERMS = `It can end at any time. We email you ${INTRO_NOTICE_DAYS} days before your price changes.`

const cents = (n: number) => Math.round(n * 100) / 100

/**
 * What a paid plan costs on an interval, at list prices or on introductory pricing.
 * `charged` is the amount billed each period, `list` what that period costs paid monthly at
 * list price, `off` the percent taken off (0 at list prices), `saved` the difference.
 */
export function quote(plan: Plan, interval: BillingInterval, intro = false) {
  const m = plan.monthly ?? 0
  const months = interval === "yearly" ? 12 : 1
  const list = m * months
  const off = intro ? introPercent(plan, interval) : 0
  const charged = off > 0 ? cents(list * (1 - off / 100)) : interval === "yearly" ? yearlyTotal(m) : m
  return { charged, list, off, saved: cents(list - charged), perMonth: cents(charged / months) }
}

/** What a plan costs today: the introductory price while it runs, the list price when it doesn't. */
export const priceNow = (plan: Plan, interval: BillingInterval = "monthly") => quote(plan, interval, INTRO_LIVE)

// One-time credit packs. PROPOSED: Graphon has no top-ups today, and these prices are placeholders.
// Sized for the Free and Personal gap (Personal is 125 credits a week; Team jumps to 6,250).
export type TopUp = { id: string; credits: number; price: number; tag?: string }

export const topUps: TopUp[] = [
  { id: "pack-250", credits: 250, price: 15 },
  { id: "pack-500", credits: 500, price: 25 },
  { id: "pack-1000", credits: 1000, price: 45, tag: "Best rate" },
]

/** Auto top-up: the most it can charge in a month, by default and as choices. PROPOSED. */
export const AUTO_TOPUP_CAP = 45
export const autoTopUpCaps = [15, 30, 45, 90, 150]

/** Cents per credit, one decimal. */
export const centsPerCredit = (price: number, credits: number) => ((price / credits) * 100).toFixed(1)

export const usd = (n: number) =>
  `$${n.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`
