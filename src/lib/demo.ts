// Mock account states for the concept. No real usage data: every number here is invented
// so the same screens can be shown empty, half used, nearly out, out, and topped up.

import { getPlan, priceNow, topUps, usd, type Plan, type PlanId, type TopUp } from "@/lib/plans"

export const FREE_QUESTIONS = 5
/** The demo billing period: Dec 1 to Dec 31. */
export const PERIOD_DAYS = 31
export const RESET_LABEL = "Dec 31"

export type DemoPresetId = "anonymous" | "last" | "new-free" | "new-personal" | "new-team" | "new-business" | "p20" | "p40" | "p50" | "p60" | "p80" | "p100" | "topped" | "heavy"

export type DemoPreset = {
  id: DemoPresetId
  label: string
  mode: "anonymous" | "member"
  plan: PlanId
  used: number
  /** Monthly credits plus any top-up. */
  total: number
  /** Top-up credits inside `total`. */
  added: number
  /** Day of the period it is "today". */
  day: number
}

export const demoPresets: DemoPreset[] = [
  { id: "anonymous", label: "Visitor · no account", mode: "anonymous", plan: "free", used: 0, total: FREE_QUESTIONS, added: 0, day: 1 },
  { id: "last", label: "Visitor · 1 free try left", mode: "anonymous", plan: "free", used: 4, total: FREE_QUESTIONS, added: 0, day: 1 },
  // Just signed up (where /signup lands): nothing used yet.
  { id: "new-free", label: "New account · Free", mode: "member", plan: "free", used: 0, total: 100, added: 0, day: 8 },
  { id: "new-personal", label: "New account · Personal", mode: "member", plan: "personal", used: 0, total: 500, added: 0, day: 8 },
  { id: "new-team", label: "New account · Team", mode: "member", plan: "team", used: 0, total: 25_000, added: 0, day: 8 },
  { id: "new-business", label: "New account · Business", mode: "member", plan: "business", used: 0, total: 100_000, added: 0, day: 8 },
  { id: "p20", label: "Personal · 20% used", mode: "member", plan: "personal", used: 100, total: 500, added: 0, day: 7 },
  { id: "p40", label: "Personal · 40% used", mode: "member", plan: "personal", used: 200, total: 500, added: 0, day: 13 },
  { id: "p50", label: "Personal · 50% used", mode: "member", plan: "personal", used: 250, total: 500, added: 0, day: 16 },
  { id: "p60", label: "Personal · 60% used", mode: "member", plan: "personal", used: 300, total: 500, added: 0, day: 15 },
  { id: "p80", label: "Personal · 80% used", mode: "member", plan: "personal", used: 400, total: 500, added: 0, day: 18 },
  { id: "p100", label: "Personal · out of credits", mode: "member", plan: "personal", used: 500, total: 500, added: 0, day: 22 },
  { id: "topped", label: "Personal · topped up 250", mode: "member", plan: "personal", used: 500, total: 750, added: 250, day: 22 },
  { id: "heavy", label: "Personal · heavy use, Team pays off", mode: "member", plan: "personal", used: 1400, total: 1500, added: 1000, day: 14 },
]

export const getPreset = (id: DemoPresetId) => demoPresets.find((p) => p.id === id)!
export const isPresetId = (id: string | null): id is DemoPresetId => demoPresets.some((p) => p.id === id)

/** The day of the period credits run out at the current pace, or null if they last. */
export function runOutDay(used: number, total: number, day: number): number | null {
  const remaining = total - used
  if (remaining <= 0) return day
  if (used === 0) return null
  const runOut = day + remaining / (used / day)
  if (runOut >= PERIOD_DAYS) return null
  return Math.max(day + 1, Math.floor(runOut))
}

/** One sentence on where the current pace leads. */
export function projection(used: number, total: number, day: number): string {
  const remaining = total - used
  if (remaining <= 0) return `Out of credits until ${RESET_LABEL}.`
  if (used === 0) return `Resets ${RESET_LABEL}.`
  const runDay = runOutDay(used, total, day)
  if (runDay === null) return `On pace to last until your credits reset on ${RESET_LABEL}.`
  // Count days to the same date we name, so "Dec 22" on Dec 18 reads "4 days", not 5.
  const daysLeft = runDay - day
  return `At this pace you'll run out around Dec ${runDay}, in about ${daysLeft} ${daysLeft === 1 ? "day" : "days"}.`
}

/** How a period's credits split by query type (invented proportions). */
export function breakdown(used: number) {
  const research = Math.round(used * 0.1)
  const searches = Math.round(used * 0.28)
  return [
    { label: "Answers", count: used - research - searches },
    { label: "Searches", count: searches },
    { label: "Research runs", count: research },
  ]
}

// ── Billing history (invented) ────────────────────────────────────────────────

export type MonthUsage = {
  month: string
  /** Credits used that month. */
  used: number
  /** Of those, how many came from top-up packs (above the plan's monthly credits). */
  fromTopUps: number
}

/** The five finished months before this one, shaped to tell each preset's story. */
export function usageHistory(id: DemoPresetId): MonthUsage[] {
  if (id.startsWith("new-")) return []
  const months = ["Jul", "Aug", "Sep", "Oct", "Nov"]
  const series: Record<"light" | "near" | "heavy", number[]> = {
    light: [120, 150, 190, 210, 240],
    near: [280, 340, 410, 470, 500],
    heavy: [480, 500, 750, 1000, 1250],
  }
  const pick = id === "heavy" ? "heavy" : id === "p80" || id === "p100" || id === "topped" ? "near" : "light"
  return series[pick].map((used, i) => ({ month: months[i], used, fromTopUps: Math.max(0, used - 500) }))
}

export type Invoice = { id: string; date: string; description: string; amount: number; status: "Paid" }

/** Past invoices for a preset: the monthly plan at today's price, plus the top-ups its story includes. */
export function pastInvoices(id: DemoPresetId): Invoice[] {
  if (id.startsWith("new-")) return []
  const personal = priceNow(getPlan("personal")).charged
  const plan = (date: string, period: string): Invoice => ({ id: `INV-${date.replace(/\W/g, "")}`, date, description: `Personal, monthly · ${period}`, amount: personal, status: "Paid" })
  const pack = (date: string, credits: number, amount: number): Invoice => ({ id: `INV-${date.replace(/\W/g, "")}-T`, date, description: `Top-up · ${credits.toLocaleString("en-US")} credits`, amount, status: "Paid" })
  const list: Invoice[] = []
  if (id === "topped") list.push(pack("Dec 22", 250, 15))
  if (id === "heavy") list.push(pack("Dec 9", 1000, 45))
  list.push(plan("Dec 1", "Dec 1–31"))
  if (id === "heavy") list.push(pack("Nov 17", 500, 25), pack("Nov 6", 250, 15))
  list.push(plan("Nov 1", "Nov 1–30"))
  if (id === "heavy") list.push(pack("Oct 12", 500, 25))
  list.push(plan("Oct 1", "Oct 1–31"))
  if (id === "heavy") list.push(pack("Sep 20", 250, 15))
  list.push(plan("Sep 1", "Sep 1–30"))
  return list
}

export const recentActivity = [
  { type: "Answer", title: "Why is the bread coming out dry?", when: "Today, 2:14 pm" },
  { type: "Search", title: "gearbox vibration before failure", when: "Today, 11:40 am" },
  { type: "Research", title: "Margin guidance against the model", when: "Yesterday" },
  { type: "Answer", title: "Which takes of scene 14 are cleared?", when: "Yesterday" },
  { type: "Search", title: "onboarding complaints, enterprise accounts", when: "Dec 14" },
]

// ── Top up or upgrade? ────────────────────────────────────────────────────────
// The advice in the "Get more credits" dialog. It only uses what the app already knows:
// credits used, the day of the period, and the plan. Top-up prices are placeholders.

const NEXT_PLAN: Partial<Record<PlanId, PlanId>> = { free: "personal", personal: "team", team: "business" }

export type CreditPick = "topup" | "monthly" | "yearly"

export type CreditAdvice = {
  /** Credits this period would need at the current pace, rounded to 10. */
  projected: number
  /** How far `projected` runs past what the workspace has (monthly + top-ups). */
  shortfall: number
  /** The smallest pack that covers the shortfall. */
  pack: TopUp
  next: Plan
  /** What the next plan costs a month today (the introductory price while it runs). */
  nextMonthly: number
  /** Monthly credits above which the next plan costs less than this plan plus packs. Rounded to 50. */
  breakEven: number
  pick: CreditPick
  reason: string
}

const round = (n: number, to: number) => Math.round(n / to) * to
const fmt = (n: number) => n.toLocaleString("en-US")

export function creditAdvice(planId: PlanId, used: number, total: number, day: number): CreditAdvice {
  const plan = getPlan(planId)
  const next = getPlan(NEXT_PLAN[planId] ?? "enterprise")
  const monthly = plan.credits ?? 0
  const projected = round((used / Math.max(1, day)) * PERIOD_DAYS, 10)
  const shortfall = Math.max(0, projected - total)
  const pack = topUps.find((t) => t.credits >= shortfall) ?? topUps[topUps.length - 1]

  // Packs at the best rate: when does "this plan + packs" cost more than the next plan?
  const best = topUps.reduce((a, b) => (b.price / b.credits < a.price / a.credits ? b : a))
  // Both plans at what they cost today, so the advice moves when introductory pricing does.
  const now = priceNow(plan)
  const nextNow = priceNow(next)
  const nextMonthly = nextNow.charged
  const gap = nextMonthly - now.charged
  const breakEven = round(monthly + gap / (best.price / best.credits), 50)

  if (projected > breakEven && next.monthly !== null) {
    const packCost = Math.ceil((projected - monthly) / best.credits) * best.price
    return {
      projected, shortfall, pack, next, nextMonthly, breakEven,
      pick: "monthly",
      reason: `You're on pace for about ${fmt(projected)} credits a month. ${plan.name} plus top-ups would cost about ${usd(now.charged + packCost)} a month. ${next.name} is ${usd(nextMonthly)}${nextNow.off ? " on introductory pricing" : ""} and includes ${fmt(next.credits ?? 0)}.`,
    }
  }
  if (shortfall === 0) {
    return {
      projected, shortfall, pack, next, nextMonthly, breakEven,
      pick: "topup",
      reason: `At this pace your credits last until they reset on ${RESET_LABEL}. A pack is a safety net: it keeps for 12 months and is only used once your monthly credits run out.`,
    }
  }
  return {
    projected, shortfall, pack, next, nextMonthly, breakEven,
    pick: "topup",
    reason: `You're on pace for about ${fmt(projected)} credits this month, ${fmt(shortfall)} more than you have. A ${fmt(pack.credits)}-credit pack covers that for ${usd(pack.price)}. ${next.name} only costs less once you need about ${fmt(breakEven)} a month.`,
  }
}
