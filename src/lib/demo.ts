// Mock account states for the concept. No real usage data: every number here is invented
// so the same screens can be shown empty, half used, nearly out, out, and topped up.

import { getPlan, priceNow, topUps, usd, type Plan, type PlanId, type TopUp } from "@/lib/plans"

export const FREE_QUESTIONS = 5

// Two clocks. Credits reset every Monday, on every plan. Billing is monthly, on the 1st in the demo.
// The demo week is Monday Dec 7 to Sunday Dec 13, 2026; a preset's `day` is the day of that week.
/** Days in a credit week. */
export const WEEK_DAYS = 7
/** When credits reset, as it reads in a sentence: "until Monday", "resets Monday". */
export const RESET_LABEL = "Monday"
/** Days in the demo's billing month (Dec 1 to Dec 31), and the date the next bill is charged. */
export const BILL_DAYS = 31
export const NEXT_BILL = "Jan 1"
/** Weeks in an average month: what turns a weekly number into a monthly cost. */
export const WEEKS_PER_MONTH = 52 / 12

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
/** Day of the week by name: 1 is Monday. */
export const dayName = (day: number) => WEEKDAYS[(day - 1) % WEEK_DAYS]
/** Day of December for a day of the demo week: Monday is the 7th. */
export const monthDay = (day: number) => 6 + day
/** A day of the demo week as a date: "Dec 10". */
export const dateOf = (day: number) => `Dec ${monthDay(day)}`
/** Days from a day of the week until credits reset on Monday. */
export const daysToReset = (day: number) => WEEK_DAYS + 1 - day

export type DemoPresetId = "anonymous" | "last" | "new-free" | "new-personal" | "new-team" | "new-business" | "p20" | "p40" | "p50" | "p60" | "p80" | "p100" | "topped" | "heavy"

export type DemoPreset = {
  id: DemoPresetId
  label: string
  mode: "anonymous" | "member"
  plan: PlanId
  used: number
  /** This week's credits plus any top-up. */
  total: number
  /** Top-up credits inside `total`. */
  added: number
  /** Day of the week it is "today": 1 is Monday, 4 is Thursday. */
  day: number
}

export const demoPresets: DemoPreset[] = [
  { id: "anonymous", label: "Visitor · no account", mode: "anonymous", plan: "free", used: 0, total: FREE_QUESTIONS, added: 0, day: 1 },
  { id: "last", label: "Visitor · 1 free try left", mode: "anonymous", plan: "free", used: 4, total: FREE_QUESTIONS, added: 0, day: 1 },
  // Just signed up (where /signup lands): nothing used yet.
  { id: "new-free", label: "New account · Free", mode: "member", plan: "free", used: 0, total: 25, added: 0, day: 4 },
  { id: "new-personal", label: "New account · Personal", mode: "member", plan: "personal", used: 0, total: 125, added: 0, day: 4 },
  { id: "new-team", label: "New account · Team", mode: "member", plan: "team", used: 0, total: 6_250, added: 0, day: 4 },
  { id: "new-business", label: "New account · Business", mode: "member", plan: "business", used: 0, total: 25_000, added: 0, day: 4 },
  { id: "p20", label: "Personal · 20% used", mode: "member", plan: "personal", used: 25, total: 125, added: 0, day: 2 },
  { id: "p40", label: "Personal · 40% used", mode: "member", plan: "personal", used: 50, total: 125, added: 0, day: 3 },
  { id: "p50", label: "Personal · 50% used", mode: "member", plan: "personal", used: 63, total: 125, added: 0, day: 4 },
  { id: "p60", label: "Personal · 60% used", mode: "member", plan: "personal", used: 75, total: 125, added: 0, day: 3 },
  { id: "p80", label: "Personal · 80% used", mode: "member", plan: "personal", used: 100, total: 125, added: 0, day: 4 },
  { id: "p100", label: "Personal · out of credits", mode: "member", plan: "personal", used: 125, total: 125, added: 0, day: 4 },
  { id: "topped", label: "Personal · topped up 250", mode: "member", plan: "personal", used: 125, total: 375, added: 250, day: 4 },
  { id: "heavy", label: "Personal · heavy use, Team pays off", mode: "member", plan: "personal", used: 350, total: 375, added: 250, day: 3 },
]

export const getPreset = (id: DemoPresetId) => demoPresets.find((p) => p.id === id)!
export const isPresetId = (id: string | null): id is DemoPresetId => demoPresets.some((p) => p.id === id)

/** The day of the week credits run out at the current pace, or null if they last until Monday. */
export function runOutDay(used: number, total: number, day: number): number | null {
  const remaining = total - used
  if (remaining <= 0) return day
  if (used === 0) return null
  const runOut = day + remaining / (used / day)
  if (runOut > WEEK_DAYS) return null
  return Math.max(day + 1, Math.floor(runOut))
}

/** One sentence on where the current pace leads. */
export function projection(used: number, total: number, day: number): string {
  const remaining = total - used
  if (remaining <= 0) return `Out of credits until ${RESET_LABEL}.`
  if (used === 0) return `Resets ${RESET_LABEL}.`
  const runDay = runOutDay(used, total, day)
  if (runDay === null) return `On pace to last until your credits reset on ${RESET_LABEL}.`
  const daysLeft = runDay - day
  return daysLeft === 1
    ? `At this pace you'll run out tomorrow, ${daysToReset(runDay)} days before they reset.`
    : `At this pace you'll run out on ${dayName(runDay)}, in about ${daysLeft} days.`
}

/** "since Monday" for most days; on a Monday the week has only just started. */
export const sinceReset = (day: number) => (day <= 1 ? "today" : `since ${RESET_LABEL}`)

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

export type WeekUsage = {
  /** The Monday the week started on. */
  week: string
  /** Credits used that week. */
  used: number
  /** Of those, how many came from top-up packs (above the plan's weekly credits). */
  fromTopUps: number
}

/** The Monday this demo week started on, and the five finished weeks before it. */
export const THIS_WEEK = "Dec 7"

/** The five finished weeks before this one, shaped to tell each preset's story. */
export function usageHistory(id: DemoPresetId): WeekUsage[] {
  if (id.startsWith("new-")) return []
  const weeks = ["Nov 2", "Nov 9", "Nov 16", "Nov 23", "Nov 30"]
  const series: Record<"light" | "near" | "heavy", number[]> = {
    light: [30, 40, 50, 55, 60],
    near: [70, 90, 105, 115, 125],
    // Top-ups used: 50, 100, 150, 200. That is the two packs on the invoices, with none left over.
    heavy: [125, 175, 225, 275, 325],
  }
  const pick = id === "heavy" ? "heavy" : id === "p80" || id === "p100" || id === "topped" ? "near" : "light"
  const weekly = getPlan("personal").credits ?? 0
  return series[pick].map((used, i) => ({ week: weeks[i], used, fromTopUps: Math.max(0, used - weekly) }))
}

export type Invoice = { id: string; date: string; description: string; amount: number; status: "Paid" }

/** Past invoices for a preset: the monthly plan at today's price, plus the top-ups its story includes. */
export function pastInvoices(id: DemoPresetId): Invoice[] {
  if (id.startsWith("new-")) return []
  const personal = priceNow(getPlan("personal")).charged
  const plan = (date: string, period: string): Invoice => ({ id: `INV-${date.replace(/\W/g, "")}`, date, description: `Personal, monthly · ${period}`, amount: personal, status: "Paid" })
  const pack = (date: string, credits: number, amount: number): Invoice => ({ id: `INV-${date.replace(/\W/g, "")}-T`, date, description: `Top-up · ${credits.toLocaleString("en-US")} credits`, amount, status: "Paid" })
  const list: Invoice[] = []
  if (id === "topped") list.push(pack("Dec 10", 250, 15))
  if (id === "heavy") list.push(pack("Dec 8", 250, 15))
  list.push(plan("Dec 1", "Dec 1–31"))
  if (id === "heavy") list.push(pack("Nov 26", 250, 15), pack("Nov 12", 250, 15))
  list.push(plan("Nov 1", "Nov 1–30"))
  list.push(plan("Oct 1", "Oct 1–31"))
  list.push(plan("Sep 1", "Sep 1–30"))
  return list
}

export const recentActivity = [
  { type: "Answer", title: "Why is the bread coming out dry?", when: "Today, 2:14 pm" },
  { type: "Search", title: "gearbox vibration before failure", when: "Today, 11:40 am" },
  { type: "Research", title: "Margin guidance against the model", when: "Yesterday" },
  { type: "Answer", title: "Which takes of scene 14 are cleared?", when: "Yesterday" },
  { type: "Search", title: "onboarding complaints, enterprise accounts", when: "Monday" },
]

// ── Top up or upgrade? ────────────────────────────────────────────────────────
// The advice in the "Get more credits" dialog. It only uses what the app already knows:
// credits used, the day of the week, and the plan. Credits are counted by the week and money by
// the month, so a weekly shortfall is turned into a monthly cost before two plans are compared.
// Top-up prices are placeholders.

const NEXT_PLAN: Partial<Record<PlanId, PlanId>> = { free: "personal", personal: "team", team: "business" }

export type CreditPick = "topup" | "monthly" | "yearly"

export type CreditAdvice = {
  /** Credits this week would need at the current pace, rounded to 5. */
  projected: number
  /** How far `projected` runs past what the workspace has (this week's credits + top-ups). */
  shortfall: number
  /** The smallest pack that covers the shortfall. */
  pack: TopUp
  next: Plan
  /** What the next plan costs a month today (the introductory price while it runs). */
  nextMonthly: number
  /** Weekly credits above which the next plan costs less than this plan plus packs. Rounded to 10. */
  breakEven: number
  pick: CreditPick
  reason: string
}

const round = (n: number, to: number) => Math.round(n / to) * to
const fmt = (n: number) => n.toLocaleString("en-US")

export function creditAdvice(planId: PlanId, used: number, total: number, day: number): CreditAdvice {
  const plan = getPlan(planId)
  const next = getPlan(NEXT_PLAN[planId] ?? "enterprise")
  const weekly = plan.credits ?? 0
  const projected = round((used / Math.max(1, day)) * WEEK_DAYS, 5)
  const shortfall = Math.max(0, projected - total)
  const pack = topUps.find((t) => t.credits >= shortfall) ?? topUps[topUps.length - 1]

  // Packs at the best rate: when does "this plan + packs" cost more than the next plan?
  const best = topUps.reduce((a, b) => (b.price / b.credits < a.price / a.credits ? b : a))
  // Both plans at what they cost today, so the advice moves when introductory pricing does.
  const now = priceNow(plan)
  const nextNow = priceNow(next)
  const nextMonthly = nextNow.charged
  const gap = nextMonthly - now.charged
  const breakEven = round(weekly + gap / WEEKS_PER_MONTH / (best.price / best.credits), 10)

  if (projected > breakEven && next.monthly !== null) {
    const packCost = Math.ceil(((projected - weekly) * WEEKS_PER_MONTH) / best.credits) * best.price
    return {
      projected, shortfall, pack, next, nextMonthly, breakEven,
      pick: "monthly",
      reason: `You're on pace for about ${fmt(projected)} credits a week. ${plan.name} plus top-ups would cost about ${usd(now.charged + packCost)} a month. ${next.name} is ${usd(nextMonthly)} a month${nextNow.off ? " on introductory pricing" : ""} and includes ${fmt(next.credits ?? 0)} a week.`,
    }
  }
  if (shortfall === 0) {
    return {
      projected, shortfall, pack, next, nextMonthly, breakEven,
      pick: "topup",
      reason: `At this pace your credits last until they reset on ${RESET_LABEL}. A pack is a safety net: it keeps for 12 months and is only used once your weekly credits run out.`,
    }
  }
  return {
    projected, shortfall, pack, next, nextMonthly, breakEven,
    pick: "topup",
    reason: `You're on pace for about ${fmt(projected)} credits this week, ${fmt(shortfall)} more than you have. A ${fmt(pack.credits)}-credit pack covers that for ${usd(pack.price)}, and what's left keeps for 12 months. ${next.name} only costs less once you need about ${fmt(breakEven)} a week.`,
  }
}
