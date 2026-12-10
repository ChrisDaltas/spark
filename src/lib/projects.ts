"use client"

// Projects (decided Dec 10, 2026). Connecting a source makes a project named for what was
// connected ("Apple Health"): a dashboard of widgets, its chats, alerts and a data table. A
// dashboard that combines several sources is a project too, with more than one source.
// Mock: kept in this browser only (a visitor can have one with no account), never sent anywhere.

import * as React from "react"
import type { Hue } from "@/components/ui/icon-tile"
import { disconnect as disconnectSource, type Connected } from "@/lib/connected"
import { NOW_HOUR, clock, dayValue, getMetric, metricsFor, say, sayWith, valueAt, type Metric } from "@/lib/metrics"
import { getSource, sources, type Source } from "@/lib/workspace"

// ── Shapes ───────────────────────────────────────────────────────────────────

export type WidgetKind =
  | "stat" // one number, how it compares, a week as a line
  | "ring" // today against a goal
  | "bars" // the last seven days
  | "line" // thirty days
  | "today" // hour by hour
  | "workouts" // recent workouts
  | "meals" // today's meals
  | "balance" // two running totals through the day (calories in and out)
  | "insight" // a sentence Spark found across sources
  | "kit" // one from the widget library (src/spark-widgets), by its catalog key

/** As on a phone's home screen: small 1×1, medium 2×1, large 2×2. */
export type WidgetSize = "s" | "m" | "l"

/** `kit`: the library widget's catalog key ("fitness/sleep-stages"). Its size is the library's own. */
export type Widget = { id: string; kind: WidgetKind; size: WidgetSize; metric?: string; insight?: string; kit?: string }

export type AlertOp = "atLeast" | "above" | "below"
export type AlertRule = {
  id: string
  metric: string
  op: AlertOp
  value: number
  push: boolean
  email: boolean
  on: boolean
}

export type ProjectIcon =
  | { type: "source" } // the source's own icon
  | { type: "icon"; name: string; hue: Hue }
  | { type: "emoji"; char: string }
  | { type: "image"; src: string }

/** One conversation: the questions asked, in order. Answers are worked out from the data, so they aren't stored. */
export type ProjectChat = { id: string; asks: string[]; when: string }

export type Project = {
  id: string
  kind: "source" | "board"
  name: string
  icon: ProjectIcon
  /** Source ids. One for a source's own project; several for a combined dashboard. */
  sources: string[]
  widgets: Widget[]
  alerts: AlertRule[]
  chats: ProjectChat[]
  /** A combined dashboard: what the person asked for. */
  prompt?: string
  /** False until the first dashboard has been drawn, so a new project shows Spark building it once. */
  built: boolean
}

export const projectHref = (p: Pick<Project, "id" | "kind">, tab?: "chat" | "alerts" | "data") =>
  `/spark/${p.kind === "source" ? "my" : "board"}/${p.id}${tab ? `/${tab}` : ""}`

// ── What a widget can be ─────────────────────────────────────────────────────

/** The sizes each kind is drawn at; the first is the one it lands at. */
export const widgetSizes: Record<WidgetKind, WidgetSize[]> = {
  stat: ["s", "m"],
  ring: ["s"],
  bars: ["m", "l"],
  line: ["m", "l"],
  today: ["m", "l"],
  workouts: ["m", "l"],
  meals: ["m", "l"],
  balance: ["l", "m"],
  insight: ["m"],
  kit: ["m"],
}

export type Insight = { id: string; needs: string[]; text: string; basis: string; ask: string }

/** Sentences Spark found by reading sources side by side. Scripted; the numbers match the mock data's story. */
export const insights: Insight[] = [
  { id: "sleep-runs", needs: ["health"], text: "After a night under 6.5 hours, your easy runs are 14 seconds per km slower at the same heart rate.", basis: "212 runs and the nights before them", ask: "How does my sleep change my runs?" },
  { id: "late-meals", needs: ["food", "ring"], text: "When dinner is after 8 PM, your resting heart rate that night is 4 bpm higher and you get 22 minutes less deep sleep.", basis: "31 late dinners in the last 90 days", ask: "Do late dinners change my sleep?" },
  { id: "water-hrv", needs: ["water", "ring"], text: "On days you drink 2.5 L or more, your HRV the next morning is 9 ms higher.", basis: "38 days at or over 2.5 L", ask: "Does drinking more water change my recovery?" },
  { id: "run-appetite", needs: ["food", "watch"], text: "You eat about 310 kcal more on days with a morning run, which covers three quarters of what the run burned.", basis: "44 run days against 46 rest days", ask: "Do I eat back what I burn on run days?" },
  { id: "steps-sleep", needs: ["watch", "ring"], text: "Days over 10,000 steps are followed by 18 more minutes of sleep.", basis: "27 days over 10,000 steps", ask: "Do active days help me sleep?" },
]
export const getInsight = (id?: string) => insights.find((i) => i.id === id)

let seq = 0
/** An id that is unique in this browser. Only ever made in an event handler, never while rendering. */
const uid = (prefix: string) => `${prefix}-${Date.now().toString(36)}${(seq++).toString(36)}`

/** A widget from the library, at the size the library draws it. */
const kit = (key: string, size: WidgetSize): Widget => ({ id: `kit:${key}`, kind: "kit", size, kit: key })

const w = (kind: WidgetKind, metric?: string, size?: WidgetSize, insight?: string): Widget => ({
  id: [kind, metric ?? insight ?? "x", size ?? widgetSizes[kind][0]].join(":"),
  kind,
  size: size ?? widgetSizes[kind][0],
  metric,
  insight,
})

/** The dashboard Spark draws when a source is first connected. */
const firstDashboard: Record<string, Widget[]> = {
  health: [w("ring", "steps"), w("stat", "active"), w("bars", "steps"), w("line", "rhr"), kit("fitness/sleep-stages", "m"), w("stat", "hrv"), w("stat", "weight"), w("workouts"), w("insight", undefined, "m", "sleep-runs"), kit("fitness/training-load", "m")],
  watch: [w("ring", "w-steps"), w("stat", "w-burn"), w("today", "w-burn"), w("workouts"), w("bars", "w-exercise"), kit("fitness/training-load", "m")],
  ring: [w("stat", "r-ready"), w("stat", "r-rhr"), kit("fitness/sleep-stages", "m"), w("line", "r-hrv"), w("bars", "r-sleep")],
  water: [w("ring", "water"), w("stat", "water"), w("today", "water"), w("bars", "water")],
  food: [w("stat", "f-cal"), w("ring", "f-protein"), w("meals"), w("today", "f-cal"), w("bars", "f-cal")],
}

const firstAlerts: Record<string, Omit<AlertRule, "id">[]> = {
  health: [
    { metric: "steps", op: "atLeast", value: 5000, push: true, email: false, on: true },
    { metric: "active", op: "atLeast", value: 1000, push: true, email: true, on: true },
    { metric: "rhr", op: "above", value: 60, push: true, email: true, on: false },
  ],
  watch: [{ metric: "w-burn", op: "atLeast", value: 2500, push: true, email: false, on: true }],
  ring: [{ metric: "r-ready", op: "below", value: 65, push: true, email: false, on: true }],
  water: [{ metric: "water", op: "atLeast", value: 2.5, push: true, email: false, on: true }],
  food: [{ metric: "f-protein", op: "atLeast", value: 120, push: true, email: false, on: true }],
}

/** A source's project as Spark first makes it: named for what was connected. */
export function sourceProject(source: Source, from?: string, built = false): Project {
  return {
    id: source.id,
    kind: "source",
    // "Apple Health", "Oura": what the person connected. A library or an app keeps its own name.
    name: source.dashboard && from ? from : source.name,
    icon: { type: "source" },
    sources: [source.id],
    widgets: firstDashboard[source.id] ?? [],
    alerts: (firstAlerts[source.id] ?? []).map((a, i) => ({ ...a, id: `first-${i}` })),
    chats: [],
    built,
  }
}

// ── Combined dashboards ──────────────────────────────────────────────────────

export type BoardIdea = { id: string; prompt: string; name: string; icon: ProjectIcon; needs: string[]; match: string[] }

/** Prompts offered on "New dashboard", each with the sources it needs. */
export const boardIdeas: BoardIdea[] = [
  { id: "energy", prompt: "My net calorie intake vs. burn through the day", name: "Calories in and out", icon: { type: "icon", name: "flame", hue: "orange" }, needs: ["food", "watch", "water", "ring"], match: ["calorie", "calories", "net", "intake", "burn", "eat", "deficit"] },
  { id: "recovery", prompt: "How ready am I today? Sleep, HRV and yesterday's training together", name: "Recovery", icon: { type: "icon", name: "moon", hue: "violet" }, needs: ["ring", "watch"], match: ["recover", "recovery", "ready", "readiness", "sleep", "hrv", "rest"] },
  { id: "hydration", prompt: "Does drinking more water change how I sleep and recover?", name: "Water and recovery", icon: { type: "icon", name: "droplet", hue: "cyan" }, needs: ["water", "ring"], match: ["water", "drink", "hydration", "hydrate"] },
]

const boardWidgets: Record<string, Widget[]> = {
  energy: [
    w("balance", "net"),
    w("stat", "net"),
    w("ring", "water"),
    w("bars", "net"),
    w("meals"),
    w("today", "w-burn"),
    w("insight", undefined, "m", "run-appetite"),
    w("stat", "r-rhr"),
    w("ring", "f-protein"),
  ],
  recovery: [w("stat", "r-ready"), w("stat", "r-hrv"), kit("fitness/sleep-stages", "m"), w("line", "r-rhr"), w("workouts"), w("insight", undefined, "m", "steps-sleep"), w("bars", "w-exercise")],
  hydration: [w("ring", "water"), w("stat", "r-hrv"), w("today", "water"), w("insight", undefined, "m", "water-hrv"), w("bars", "water"), w("line", "r-hrv"), w("stat", "r-sleep")],
}

/** The idea a typed prompt is closest to, if any of its words match. */
export function matchIdea(prompt: string): BoardIdea | undefined {
  const text = prompt.toLowerCase()
  let top: { idea: BoardIdea; n: number } | undefined
  for (const idea of boardIdeas) {
    const n = idea.match.filter((k) => text.includes(k)).length
    if (n > 0 && (!top || n > top.n)) top = { idea, n }
  }
  return top?.idea
}

/** The widgets for a combined dashboard: the matched idea's, or the two lead numbers of each source and what links them. */
export function planBoard(prompt: string, sourceIds: string[]): { name: string; icon: ProjectIcon; widgets: Widget[] } {
  const idea = matchIdea(prompt)
  const has = (wd: Widget) => {
    if (wd.kind === "kit") return true
    if (wd.kind === "insight") return getInsight(wd.insight)?.needs.every((s) => sourceIds.includes(s))
    if (wd.kind === "workouts") return sourceIds.includes("watch") || sourceIds.includes("health")
    if (wd.kind === "meals") return sourceIds.includes("food")
    return !!wd.metric && metricsFor(sourceIds).some((m) => m.id === wd.metric)
  }
  if (idea) {
    const widgets = boardWidgets[idea.id].filter(has)
    if (widgets.length >= 3) return { name: idea.name, icon: idea.icon, widgets }
  }
  const lead = sourceIds.flatMap((s) => (firstDashboard[s] ?? []).slice(0, 2))
  const linked = insights.filter((i) => i.needs.length > 1 && i.needs.every((s) => sourceIds.includes(s))).slice(0, 2)
  const name = prompt.trim().replace(/[.?!]+$/, "")
  return {
    name: name.length > 36 ? `${name.slice(0, 34).trimEnd()}…` : name || "New dashboard",
    icon: { type: "icon", name: "layers", hue: "blue" },
    widgets: [...lead, ...linked.map((i) => w("insight", undefined, "m", i.id))],
  }
}

// ── Adding a widget ──────────────────────────────────────────────────────────

/** Every ready-made widget a project's sources allow, the ones already on the dashboard left out. */
export function widgetIdeas(p: Project): Widget[] {
  const ms = metricsFor(p.sources)
  const out: Widget[] = []
  for (const m of ms) {
    out.push(w("stat", m.id))
    if (m.goal && m.roll === "sum") out.push(w("ring", m.id))
    out.push(w("bars", m.id))
    if (m.roll === "avg") out.push(w("line", m.id))
    if (m.roll === "sum" && !m.plus) out.push(w("today", m.id))
    if (m.id === "net") out.push(w("balance", "net"))
  }
  if (p.sources.includes("watch") || p.sources.includes("health")) out.push(w("workouts"))
  if (p.sources.includes("food")) out.push(w("meals"))
  for (const i of insights) if (i.needs.every((s) => p.sources.includes(s))) out.push(w("insight", undefined, "m", i.id))
  const have = new Set(p.widgets.map((x) => `${x.kind}:${x.metric ?? x.insight ?? ""}`))
  return out.filter((x) => !have.has(`${x.kind}:${x.metric ?? x.insight ?? ""}`))
}

/** The library shelves that suit a project's sources, for "Add a widget". */
export function kitShelves(p: Project): string[] {
  const personal = ["health", "watch", "ring", "water", "food", "garmin", "strava"]
  return p.sources.some((s) => personal.includes(s)) ? ["fitness", "healthcare"] : []
}

/** A library widget, ready to add. */
export const kitWidget = (key: string, size: "small" | "medium" | "large" | "xlarge"): Widget =>
  kit(key, size === "small" ? "s" : size === "medium" ? "m" : "l")


/** The metric a prompt is about: the one whose words it uses most. */
export function matchMetric(text: string, ms: Metric[]): Metric | undefined {
  const t = text.toLowerCase()
  let top: { m: Metric; n: number } | undefined
  for (const m of ms) {
    const n = m.keywords.filter((k) => t.includes(k)).reduce((a, k) => a + k.length, 0) + (t.includes(m.name.toLowerCase()) ? 20 : 0)
    if (n > 0 && (!top || n > top.n)) top = { m, n }
  }
  return top?.m
}

/** Turn "my weight over the last month" into a widget. Undefined when no metric in the project matches. */
export function widgetFromPrompt(text: string, p: Project): Widget | undefined {
  const t = text.toLowerCase()
  const m = matchMetric(t, metricsFor(p.sources))
  if (!m) return undefined
  if (m.id === "net" && /through|during|hour|today|vs|versus/.test(t)) return w("balance", "net")
  if (/goal|ring|progress|target/.test(t) && m.goal && m.roll === "sum") return w("ring", m.id)
  if (/hour|through the day|during the day|today/.test(t) && m.roll === "sum" && !m.plus) return w("today", m.id)
  if (/month|30|90|trend|over time|year|long/.test(t)) return w(m.roll === "avg" ? "line" : "bars", m.id, m.roll === "avg" ? "m" : "l")
  if (/week|7|daily|by day|each day|per day/.test(t)) return w("bars", m.id)
  return w("stat", m.id, "m")
}

/** What Spark calls a widget: "Steps · this week". */
export function widgetName(wd: Widget): string {
  const m = wd.metric ? getMetric(wd.metric) : undefined
  switch (wd.kind) {
    case "stat": return m?.name ?? "Number"
    case "ring": return `${m?.name} goal`
    case "bars": return `${m?.name} · this week`
    case "line": return `${m?.name} · 30 days`
    case "today": return `${m?.name} · by hour`
    case "workouts": return "Recent workouts"
    case "meals": return "Today's meals"
    case "balance": return "Calories in and out"
    case "insight": return "Spark noticed"
    case "kit": return "Library widget"
  }
}

// ── Alerts ───────────────────────────────────────────────────────────────────

const plural = (m: Metric) => /(s|burned|eaten)$/i.test(m.name)

/** The verb for a rule, agreeing with its metric: "reach" for Steps, "reaches" for Water. */
export function opVerb(op: AlertOp, m: Metric): string {
  const s = plural(m) ? "" : "s"
  if (op === "atLeast") return `reach${plural(m) ? "" : "es"}`
  if (op === "above") return `go${plural(m) ? "" : "es"} above`
  return m.roll === "sum" ? `end${s} the day below` : `drop${s} below`
}

/** The number with its unit, the unit left off when it only repeats the name ("Steps reach 5,000"). */
export const alertValue = (m: Metric, v: number) => (m.unit === m.name.toLowerCase() ? say(m, v) : sayWith(m, v))

/** "Steps reach 5,000 in a day", "Resting heart rate goes above 60 bpm". */
export function alertSentence(a: AlertRule): string {
  const m = getMetric(a.metric)
  if (!m) return "This alert's data is no longer connected"
  return `${m.name} ${opVerb(a.op, m)} ${alertValue(m, a.value)}${m.roll === "sum" && a.op !== "below" ? " in a day" : ""}`
}

/** What the notification itself says. */
export function alertMessage(a: AlertRule): string {
  const m = getMetric(a.metric)
  if (!m) return ""
  if (a.op === "atLeast") return m.roll === "sum" ? `You've hit ${sayWith(m, a.value)} today.` : `${m.name} reached ${sayWith(m, a.value)}.`
  return `${m.name} is ${a.op === "above" ? "above" : "below"} ${sayWith(m, a.value)}.`
}

const met = (a: AlertRule, v: number) => (a.op === "atLeast" ? v >= a.value : a.op === "above" ? v > a.value : v < a.value)

/** When an alert went off on a day, as a fraction of hours, or null if it didn't. Today only counts what has happened. */
export function firedAt(a: AlertRule, ago: number): number | null {
  const m = getMetric(a.metric)
  if (!m) return null
  if (m.roll === "avg") return met(a, dayValue(a.metric, ago)) ? 7.1 : null
  const end = ago === 0 ? NOW_HOUR : 24
  if (a.op === "below") return ago > 0 && met(a, dayValue(a.metric, ago)) ? 23.98 : null
  // Walk the day in ten-minute steps to find when the running total crossed the line.
  for (let h = 0; h <= end; h += 1 / 6) if (met(a, valueAt(a.metric, h, ago))) return h
  return null
}

export type Fired = { alert: AlertRule; ago: number; hour: number; when: string }

/** Every time these alerts went off in the last `n` days, newest first. */
export function alertHistory(alerts: AlertRule[], n = 14): Fired[] {
  const out: Fired[] = []
  for (const alert of alerts) {
    for (let ago = 0; ago < n; ago++) {
      const hour = firedAt(alert, ago)
      if (hour !== null) out.push({ alert, ago, hour, when: clock(hour) })
    }
  }
  return out.sort((a, b) => a.ago - b.ago || b.hour - a.hour)
}

/** Read "tell me when I burn 1,000 calories" into a rule. Null when it names no number or no metric here. */
export function alertFromText(text: string, ms: Metric[]): Omit<AlertRule, "id"> | null {
  const t = text.toLowerCase()
  const m = matchMetric(t, ms)
  const n = t.match(/(\d[\d,]*\.?\d*)\s*(k\b)?/)
  if (!m || !n) return null
  const value = Number(n[1].replace(/,/g, "")) * (n[2] ? 1000 : 1)
  const op: AlertOp = /below|under|less than|drops?|falls?|lower than/.test(t) ? "below" : /above|over|more than|higher than|exceeds?/.test(t) && m.roll === "avg" ? "above" : "atLeast"
  return { metric: m.id, op, value, push: !/email only/.test(t), email: /email|e-mail/.test(t), on: true }
}

// ── The store ────────────────────────────────────────────────────────────────

const KEY = "spark.projects"
const EVENT = "spark-store"

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb)
  window.addEventListener(EVENT, cb)
  return () => {
    window.removeEventListener("storage", cb)
    window.removeEventListener(EVENT, cb)
  }
}

type Store = Record<string, Project>

const parse = (raw: string | null): Store => {
  try {
    const v = raw ? JSON.parse(raw) : {}
    return v && typeof v === "object" && !Array.isArray(v) ? (v as Store) : {}
  } catch {
    return {}
  }
}
const read = () => parse(window.localStorage.getItem(KEY))
function write(store: Store) {
  window.localStorage.setItem(KEY, JSON.stringify(store))
  window.dispatchEvent(new Event(EVENT))
}

/** Every stored project. `null` until the browser has been read (server, first paint). */
export function useProjects(): Store | null {
  const raw = React.useSyncExternalStore(
    subscribe,
    () => window.localStorage.getItem(KEY) ?? "",
    () => null
  )
  return React.useMemo(() => (raw === null ? null : parse(raw)), [raw])
}

/** The combined dashboards, oldest first. */
export const boardsOf = (store: Store | null) => Object.values(store ?? {}).filter((p) => p.kind === "board")

/**
 * A source's project: the stored one, or, for a source connected before projects existed, the
 * one Spark would have made, already built.
 */
export function projectFor(store: Store | null, c: Connected): Project | undefined {
  const source = getSource(c.id)
  if (!source) return undefined
  return store?.[c.id] ?? sourceProject(source, c.from, true)
}

export const saveProject = (p: Project) => write({ ...read(), [p.id]: p })

/** Change a stored project. For a source connected before projects existed, pass `fallback` so the first change stores it. */
export function updateProject(id: string, change: (p: Project) => Project, fallback?: Project) {
  const store = read()
  const current = store[id] ?? fallback
  if (current) write({ ...store, [id]: change(current) })
}

export function removeProject(id: string) {
  const store = read()
  const p = store[id]
  delete store[id]
  write(store)
  if (!p || p.kind === "source") disconnectSource(id)
}

/** Make a combined dashboard from a prompt and the sources it pulls from. Returns it, not yet built. */
export function createBoard(prompt: string, sourceIds: string[]): Project {
  const plan = planBoard(prompt, sourceIds)
  const ordered = sources.filter((s) => sourceIds.includes(s.id)).map((s) => s.id)
  const p: Project = {
    id: uid("b"),
    kind: "board",
    name: plan.name,
    icon: plan.icon,
    sources: ordered,
    widgets: plan.widgets,
    // A first alert that fits the question: a day that ends in a big deficit.
    alerts: metricsFor(ordered).some((m) => m.id === "net") ? [{ id: uid("a"), metric: "net", op: "below", value: -500, push: true, email: false, on: true }] : [],
    chats: [],
    prompt: prompt.trim(),
    built: false,
  }
  saveProject(p)
  return p
}

export const newWidget = (wd: Widget): Widget => ({ ...wd, id: uid("w") })
export const newChat = (q: string): ProjectChat => ({ id: uid("c"), asks: [q], when: "Just now" })
export const newAlert = (a: Omit<AlertRule, "id">): AlertRule => ({ ...a, id: uid("a") })
