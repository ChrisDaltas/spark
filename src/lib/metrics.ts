// The numbers behind a project's dashboard, alerts and data table (decided Dec 10, 2026).
// All mock: each metric is a rule that makes the same 90 days every time (no randomness at
// render, so the server and the browser agree). "Now" is fixed at the concept's date so a day in
// progress looks like one: Thursday, Dec 10, 2026, 4:40 PM.

import type { Hue } from "@/components/ui/icon-tile"

/** The concept's "now". */
export const TODAY = { y: 2026, m: 11, d: 10 }
/** 4:40 PM, as a fraction of hours. */
export const NOW_HOUR = 16 + 40 / 60
export const NOW_LABEL = "4:40 PM"
export const HISTORY_DAYS = 90

export type MetricIcon = "steps" | "flame" | "heart" | "pulse" | "moon" | "timer" | "scale" | "droplet" | "utensils" | "gauge" | "balance"

export type Metric = {
  id: string
  /** The source it comes from (`sources` in workspace.ts). Derived metrics name every source they need. */
  source: string
  needs?: string[]
  name: string
  /** "steps", "kcal", "bpm". Shown after the number. */
  unit: string
  /** One hue per kind of number, the same wherever it shows: activity orange, heart red, sleep violet, water cyan, food green, body blue. */
  hue: Hue
  icon: MetricIcon
  /** `sum`: adds up through the day (steps). `avg`: a reading (resting heart rate). */
  roll: "sum" | "avg"
  goal?: number
  /** Which way is good, for the "vs. last week" note. */
  better: "up" | "down" | "none"
  decimals?: number
  /** Hours shown as "7h 12m". */
  hours?: boolean
  /** A typical day, how far days stray from it, the lift on a weekend, and the drift across 90 days. */
  base: number
  spread: number
  weekend?: number
  drift?: number
  /** Where in the day a `sum` metric happens: 24 weights. */
  shape?: number[]
  /** Other metrics added and taken away to make this one (net calories). */
  plus?: string[]
  minus?: string[]
  /** The device or app that recorded it, for the data table. */
  device: string
  /** Words a prompt might use for it. */
  keywords: string[]
}

// Shapes of a day, by hour (midnight first). They only need to look right; they are normalised.
const morningRun = [0, 0, 0, 0, 0, 0, 2, 14, 5, 3, 3, 4, 5, 4, 3, 3, 4, 5, 5, 4, 3, 2, 1, 0]
const burn = [3, 3, 3, 3, 3, 3, 4, 13, 6, 5, 5, 5, 6, 5, 5, 5, 5, 6, 7, 5, 4, 4, 3, 3]
const meals = [0, 0, 0, 0, 0, 0, 0, 2, 20, 1, 0, 1, 30, 4, 0, 6, 2, 0, 4, 28, 2, 0, 0, 0]
const sips = [0, 0, 0, 0, 0, 0, 2, 8, 6, 5, 7, 6, 9, 7, 6, 7, 6, 5, 7, 6, 4, 2, 1, 0]

export const metrics: Metric[] = [
  // Health (Apple Health in the concept)
  { id: "steps", source: "health", name: "Steps", unit: "steps", hue: "orange", icon: "steps", roll: "sum", goal: 8000, better: "up", base: 8100, spread: 2500, weekend: 1.15, shape: morningRun, device: "iPhone", keywords: ["step", "steps", "walk", "walking"] },
  { id: "active", source: "health", name: "Active energy", unit: "kcal", hue: "orange", icon: "flame", roll: "sum", goal: 500, better: "up", base: 540, spread: 170, weekend: 1.1, shape: morningRun, device: "Apple Watch", keywords: ["active energy", "calorie", "calories", "burn", "burned", "energy", "kcal"] },
  { id: "exercise", source: "health", name: "Exercise", unit: "min", hue: "orange", icon: "timer", roll: "sum", goal: 30, better: "up", base: 38, spread: 17, shape: morningRun, device: "Apple Watch", keywords: ["exercise", "workout", "minutes", "training"] },
  { id: "rhr", source: "health", name: "Resting heart rate", unit: "bpm", hue: "red", icon: "heart", roll: "avg", better: "down", base: 54, spread: 2.2, drift: -1.5, device: "Apple Watch", keywords: ["resting", "heart", "heart rate", "bpm", "pulse"] },
  { id: "hrv", source: "health", name: "Heart rate variability", unit: "ms", hue: "red", icon: "pulse", roll: "avg", better: "up", base: 61, spread: 8, drift: 4, device: "Apple Watch", keywords: ["hrv", "variability"] },
  { id: "sleep", source: "health", name: "Sleep", unit: "hr", hue: "violet", icon: "moon", roll: "avg", goal: 7.5, better: "up", hours: true, decimals: 1, base: 7.1, spread: 0.8, weekend: 1.08, device: "Apple Watch", keywords: ["sleep", "slept", "asleep", "night", "bed"] },
  { id: "weight", source: "health", name: "Weight", unit: "lb", hue: "blue", icon: "scale", roll: "avg", better: "none", decimals: 1, base: 158.4, spread: 0.7, drift: -2.2, device: "Smart scale", keywords: ["weight", "weigh", "scale", "body"] },

  // Watch
  { id: "w-burn", source: "watch", name: "Calories burned", unit: "kcal", hue: "orange", icon: "flame", roll: "sum", better: "none", base: 2380, spread: 230, weekend: 1.05, shape: burn, device: "Apple Watch", keywords: ["burn", "burned", "burnt", "calories out", "energy", "expenditure"] },
  { id: "w-steps", source: "watch", name: "Steps", unit: "steps", hue: "orange", icon: "steps", roll: "sum", goal: 8000, better: "up", base: 8100, spread: 2500, weekend: 1.15, shape: morningRun, device: "Apple Watch", keywords: ["step", "steps", "walk"] },
  { id: "w-exercise", source: "watch", name: "Exercise", unit: "min", hue: "orange", icon: "timer", roll: "sum", goal: 30, better: "up", base: 38, spread: 17, shape: morningRun, device: "Apple Watch", keywords: ["exercise", "workout", "minutes", "training"] },

  // Ring
  { id: "r-rhr", source: "ring", name: "Resting heart rate", unit: "bpm", hue: "red", icon: "heart", roll: "avg", better: "down", base: 53, spread: 2, drift: -1, device: "Oura ring", keywords: ["resting", "heart", "heart rate", "bpm", "pulse"] },
  { id: "r-hrv", source: "ring", name: "Heart rate variability", unit: "ms", hue: "red", icon: "pulse", roll: "avg", better: "up", base: 63, spread: 8, drift: 3, device: "Oura ring", keywords: ["hrv", "variability"] },
  { id: "r-sleep", source: "ring", name: "Sleep", unit: "hr", hue: "violet", icon: "moon", roll: "avg", goal: 7.5, better: "up", hours: true, decimals: 1, base: 7.2, spread: 0.8, weekend: 1.08, device: "Oura ring", keywords: ["sleep", "slept", "night"] },
  { id: "r-ready", source: "ring", name: "Readiness", unit: "of 100", hue: "violet", icon: "gauge", roll: "avg", better: "up", base: 79, spread: 8, device: "Oura ring", keywords: ["readiness", "recovery", "ready", "recover"] },

  // Water
  { id: "water", source: "water", name: "Water", unit: "L", hue: "cyan", icon: "droplet", roll: "sum", goal: 2.5, better: "up", decimals: 1, base: 2.2, spread: 0.5, shape: sips, device: "HidrateSpark bottle", keywords: ["water", "drink", "drank", "hydration", "hydrate", "bottle"] },

  // Food log
  { id: "f-cal", source: "food", name: "Calories eaten", unit: "kcal", hue: "green", icon: "utensils", roll: "sum", better: "none", base: 2240, spread: 300, weekend: 1.12, shape: meals, device: "Cal AI", keywords: ["eat", "eaten", "ate", "intake", "calories in", "food", "meal", "meals"] },
  { id: "f-protein", source: "food", name: "Protein", unit: "g", hue: "green", icon: "utensils", roll: "sum", goal: 120, better: "up", base: 112, spread: 22, shape: meals, device: "Cal AI", keywords: ["protein"] },
  { id: "f-carbs", source: "food", name: "Carbs", unit: "g", hue: "green", icon: "utensils", roll: "sum", better: "none", base: 238, spread: 44, shape: meals, device: "Cal AI", keywords: ["carb", "carbs", "carbohydrate"] },

  // Made from two sources: what a combined dashboard is for.
  { id: "net", source: "food", needs: ["food", "watch"], name: "Net calories", unit: "kcal", hue: "blue", icon: "balance", roll: "sum", better: "none", base: 0, spread: 0, plus: ["f-cal"], minus: ["w-burn"], device: "Spark", keywords: ["net", "balance", "deficit", "surplus", "intake vs", "in vs", "vs burn", "in and out"] },
]

const byId = new Map(metrics.map((m) => [m.id, m]))
export const getMetric = (id: string) => byId.get(id)

/** The metrics a set of connected sources can show, derived ones included once every source they need is there. */
export function metricsFor(sourceIds: string[]): Metric[] {
  return metrics.filter((m) => (m.needs ? m.needs.every((s) => sourceIds.includes(s)) : sourceIds.includes(m.source)))
}

// ── Making the days ──────────────────────────────────────────────────────────

/** A stable number from 0 to 1 for a string (FNV-1a, then one mulberry32 step). */
function rand(key: string) {
  let h = 2166136261
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  let t = (h + 0x6d2b79f5) | 0
  t = Math.imul(t ^ (t >>> 15), t | 1)
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
/** Roughly bell-shaped, from -1 to 1. */
const noise = (key: string) => (rand(key) + rand(key + "~") + rand(key + "~~")) / 1.5 - 1

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

export type Day = { ago: number; weekday: string; label: string; short: string; weekend: boolean; iso: string }

/** The day `ago` days before today. Plain calendar arithmetic, so no time zone can move it. */
export function day(ago: number): Day {
  const d = new Date(TODAY.y, TODAY.m, TODAY.d - ago)
  const wd = d.getDay()
  const mm = String(d.getMonth() + 1).padStart(2, "0")
  const dd = String(d.getDate()).padStart(2, "0")
  return {
    ago,
    weekday: DAYS[wd],
    label: ago === 0 ? "Today" : ago === 1 ? "Yesterday" : `${DAYS[wd]}, ${MONTHS[d.getMonth()]} ${d.getDate()}`,
    short: `${MONTHS[d.getMonth()]} ${d.getDate()}`,
    weekend: wd === 0 || wd === 6,
    iso: `${d.getFullYear()}-${mm}-${dd}`,
  }
}

const round = (m: Metric, v: number) => {
  const p = 10 ** (m.decimals ?? 0)
  return Math.round(v * p) / p
}

/** A whole day's value for a metric, as if the day were over. */
function fullDay(m: Metric, ago: number): number {
  if (m.plus || m.minus) {
    const sum = (ids?: string[]) => (ids ?? []).reduce((n, id) => n + fullDay(byId.get(id)!, ago), 0)
    return sum(m.plus) - sum(m.minus)
  }
  const d = day(ago)
  const lift = d.weekend ? (m.weekend ?? 1) : 1
  const drift = (m.drift ?? 0) * (1 - ago / HISTORY_DAYS)
  return Math.max(0, (m.base + drift) * lift + m.spread * noise(`${m.id}:${d.iso}`))
}

/** How much of a `sum` metric's day has happened by `hour`. */
function shareBy(m: Metric, hour: number): number {
  const shape = m.shape
  if (!shape) return hour / 24
  const total = shape.reduce((a, b) => a + b, 0)
  let done = 0
  for (let h = 0; h < 24; h++) done += shape[h] * Math.max(0, Math.min(1, hour - h))
  return done / total
}

/** The value so far at `hour` today (a `sum` metric), or the day's reading (an `avg` one). */
export function valueAt(id: string, hour: number, ago = 0): number {
  const m = byId.get(id)
  if (!m) return 0
  if (m.plus || m.minus) {
    const sum = (ids?: string[]) => (ids ?? []).reduce((n, x) => n + valueAt(x, hour, ago), 0)
    return sum(m.plus) - sum(m.minus)
  }
  const full = fullDay(m, ago)
  return round(m, m.roll === "sum" ? full * shareBy(m, hour) : full)
}

/** A day's value: today's is the day so far. */
export function dayValue(id: string, ago: number): number {
  const m = byId.get(id)
  if (!m) return 0
  return ago === 0 ? valueAt(id, NOW_HOUR) : round(m, fullDay(m, ago))
}

/** The last `n` days, oldest first, today last. */
export function series(id: string, n: number): { day: Day; value: number }[] {
  return Array.from({ length: n }, (_, i) => ({ day: day(n - 1 - i), value: dayValue(id, n - 1 - i) }))
}

/** What happened in each hour of a day (a `sum` metric): 24 numbers, zero after now for today. */
export function hourly(id: string, ago = 0): number[] {
  return Array.from({ length: 24 }, (_, h) => {
    if (ago === 0 && h >= NOW_HOUR) return 0
    const end = ago === 0 ? Math.min(h + 1, NOW_HOUR) : h + 1
    return Math.max(0, valueAt(id, end, ago) - valueAt(id, h, ago))
  })
}

/** The running total at the end of each hour today, up to now. */
export function running(id: string): { hour: number; value: number }[] {
  const pts = Array.from({ length: Math.floor(NOW_HOUR) + 1 }, (_, h) => ({ hour: h, value: valueAt(id, h) }))
  return [...pts, { hour: NOW_HOUR, value: valueAt(id, NOW_HOUR) }]
}

const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0)

/** An average over whole days: `from` days ago back to `to` days ago, today left out. */
export function average(id: string, from = 1, to = 7): number {
  const m = byId.get(id)
  if (!m) return 0
  return round(m, mean(Array.from({ length: to - from + 1 }, (_, i) => dayValue(id, from + i))))
}

/** This week's average against the week before, as a signed share (0.06 = up 6%). */
export function change(id: string): number {
  const prev = average(id, 8, 14)
  return prev ? (average(id, 1, 7) - prev) / Math.abs(prev) : 0
}

/** The best whole day in the last `n`. */
export function best(id: string, n = 30): { day: Day; value: number } {
  const m = byId.get(id)
  const rows = series(id, n).slice(0, -1)
  return rows.reduce((a, b) => ((m?.better === "down" ? b.value < a.value : b.value > a.value) ? b : a), rows[0])
}

/** Days in a row, ending yesterday, that met the goal. */
export function streak(id: string): number {
  const m = byId.get(id)
  if (!m?.goal) return 0
  let n = 0
  while (n < HISTORY_DAYS - 1 && dayValue(id, n + 1) >= m.goal) n++
  return n
}

// ── Saying a number ──────────────────────────────────────────────────────────

const num = (v: number, decimals = 0) => v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

/** "8,412", "7h 12m", "2.1": the number without its unit. */
export function say(m: Metric, v: number): string {
  if (m.hours) {
    const mins = Math.round(v * 60)
    return `${Math.floor(mins / 60)}h ${String(mins % 60).padStart(2, "0")}m`
  }
  const sign = (m.plus || m.minus) && v > 0 ? "+" : ""
  return sign + num(v, m.decimals ?? 0).replace("-", "−")
}
/** The unit to print after `say()`: nothing for hours, which carry their own. */
export const unitOf = (m: Metric) => (m.hours ? "" : m.unit)
/** "8,412 steps", "7h 12m". */
export const sayWith = (m: Metric, v: number) => [say(m, v), unitOf(m)].filter(Boolean).join(" ")

/** "4 PM", "12 AM". */
export const hourLabel = (h: number) => `${h % 12 === 0 ? 12 : h % 12} ${h % 24 < 12 ? "AM" : "PM"}`
/** "7:05 AM" from a fraction of hours. */
export function clock(hour: number) {
  const mins = Math.round(hour * 60)
  const h = Math.floor(mins / 60) % 24
  return `${h % 12 === 0 ? 12 : h % 12}:${String(mins % 60).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`
}

// ── Things that aren't one number ────────────────────────────────────────────

export type Workout = { day: Day; kind: string; start: number; minutes: number; kcal: number; bpm: number; detail: string }

const workoutKinds = [
  { kind: "Outdoor run", detail: (min: number) => `${(min / 5.6).toFixed(1)} mi`, rate: 11.4, bpm: 152 },
  { kind: "Strength", detail: () => "Upper body", rate: 6.2, bpm: 118 },
  { kind: "Outdoor run", detail: (min: number) => `${(min / 5.4).toFixed(1)} mi`, rate: 11.8, bpm: 156 },
  { kind: "Cycling", detail: (min: number) => `${(min / 3.9).toFixed(1)} mi`, rate: 9.1, bpm: 138 },
  { kind: "Yoga", detail: () => "Flow", rate: 3.4, bpm: 96 },
]

/** Workouts in the last `n` days, newest first. About five a week. */
export function workouts(n = 14): Workout[] {
  const out: Workout[] = []
  for (let ago = 0; ago < n; ago++) {
    const d = day(ago)
    const r = rand(`workout:${d.iso}`)
    if (r < 0.3) continue
    const w = workoutKinds[Math.floor(rand(`kind:${d.iso}`) * workoutKinds.length)]
    const minutes = 24 + Math.round(rand(`len:${d.iso}`) * 32)
    out.push({ day: d, kind: w.kind, start: 6.75 + rand(`at:${d.iso}`) * 1.2, minutes, kcal: Math.round(minutes * w.rate), bpm: w.bpm + Math.round(noise(`bpm:${d.iso}`) * 6), detail: w.detail(minutes) })
  }
  return out
}

export type Meal = { name: string; hour: number; kcal: number; protein: number }

const mealNames = {
  breakfast: ["Greek yogurt, berries and granola", "Two eggs on sourdough", "Oatmeal with banana and peanut butter"],
  lunch: ["Chicken burrito bowl", "Turkey sandwich and an apple", "Salmon poke bowl"],
  snack: ["Latte and a protein bar", "Almonds and a clementine", "Cottage cheese and crackers"],
  dinner: ["Pasta with turkey ragu", "Stir-fried tofu, rice and greens", "Roast chicken, potatoes and salad"],
}

/** The meals logged on a day, from a photo each. Today stops at now, so dinner hasn't happened yet. */
export function mealsOn(ago = 0): Meal[] {
  const d = day(ago)
  const total = fullDay(byId.get("f-cal")!, ago)
  const pick = (k: keyof typeof mealNames) => mealNames[k][Math.floor(rand(`${k}:${d.iso}`) * 3)]
  const all: Meal[] = [
    { name: pick("breakfast"), hour: 8.2, kcal: Math.round(total * 0.22), protein: 24 },
    { name: pick("lunch"), hour: 12.6, kcal: Math.round(total * 0.34), protein: 41 },
    { name: pick("snack"), hour: 15.4, kcal: Math.round(total * 0.1), protein: 12 },
    { name: pick("dinner"), hour: 19.3, kcal: Math.round(total * 0.34), protein: 38 },
  ]
  return ago === 0 ? all.filter((m) => m.hour <= NOW_HOUR) : all
}

// ── The data table ───────────────────────────────────────────────────────────

export type DataRecord = { key: string; day: Day; hour: number; metric: Metric; value: number; note?: string }

/** Every reading in the last `n` days for these metrics, newest first: the rows a source really holds. */
export function records(ids: string[], n = 14): DataRecord[] {
  const out: DataRecord[] = []
  for (let ago = 0; ago < n; ago++) {
    const d = day(ago)
    for (const id of ids) {
      const m = byId.get(id)
      if (!m || m.plus || m.minus) continue
      if (m.roll === "avg") {
        const hour = m.id === "weight" ? 6.9 + rand(`rec:${id}:${d.iso}`) * 0.4 : 6.2 + rand(`rec:${id}:${d.iso}`) * 0.8
        if (ago === 0 && hour > NOW_HOUR) continue
        out.push({ key: `${id}:${d.iso}`, day: d, hour, metric: m, value: dayValue(id, ago), note: m.hours ? "Last night" : "Morning reading" })
        continue
      }
      hourly(id, ago).forEach((v, h) => {
        const value = round(m, v)
        if (value > 0) out.push({ key: `${id}:${d.iso}:${h}`, day: d, hour: h, metric: m, value, note: `${hourLabel(h)} to ${hourLabel(h + 1)}` })
      })
    }
  }
  return out.sort((a, b) => a.day.ago - b.day.ago || b.hour - a.hour)
}
