// What a project's chat says back (decided Dec 10, 2026). In the concept an answer is worked out
// from the same numbers the dashboard and the data table show (src/lib/metrics.ts), so a chat, a
// widget and a row always agree. Each answer names the data it read, and offers the chart that
// goes with it, ready to pin to the dashboard.

import { NOW_LABEL, average, best, change, dayValue, getMetric, metricsFor, sayWith, streak, type Metric } from "@/lib/metrics"
import { getInsight, insights, matchMetric, widgetFromPrompt, type Project, type ProjectChat, type Widget } from "@/lib/projects"
import { getSource } from "@/lib/workspace"

/** `detail`: what was read ("90 days · Apple Watch"). `metric` opens the data table on that column. */
export type Cite = { label: string; detail: string; metric?: string }
export type Answer = { a: string[]; cites: Cite[]; widget?: Widget }

const pct = (x: number) => `${Math.round(Math.abs(x) * 100)}%`

const cite = (m: Metric): Cite => ({ label: m.name, detail: `90 days · ${m.device}`, metric: m.id })

/** "up 6% on the week before", in words that fit whether up is good. */
function trend(m: Metric): string {
  const c = change(m.id)
  if (Math.abs(c) < 0.02) return "about the same as the week before"
  return `${c > 0 ? "up" : "down"} ${pct(c)} on the week before`
}

function aboutNet(): Answer {
  const net = getMetric("net")!
  const eaten = getMetric("f-cal")!
  const burned = getMetric("w-burn")!
  const now = dayValue("net", 0)
  return {
    a: [
      `As of ${NOW_LABEL} you've eaten ${sayWith(eaten, dayValue("f-cal", 0))} and burned ${sayWith(burned, dayValue("w-burn", 0))}, so you're at ${sayWith(net, now)} net [1][2]. ${now < 0 ? "You're behind on food for the day, which is normal before dinner." : "You're ahead of what you've burned."}`,
      `Over the last 7 days you ended the day at ${sayWith(net, average("net"))} on average. Your biggest gap opens between 7 and 9 AM, when a run burns more than breakfast puts back [2][3].`,
    ],
    cites: [cite(eaten), cite(burned), { label: "Workouts", detail: "Last 21 days · Watch" }],
    widget: { id: "balance:net:l", kind: "balance", size: "l", metric: "net" },
  }
}

function aboutMetric(m: Metric, q: string, p: Project): Answer {
  const today = dayValue(m.id, 0)
  const week = average(m.id)
  const top = best(m.id)
  const run = streak(m.id)
  const first =
    m.roll === "sum"
      ? `So far today: ${sayWith(m, today)}${m.goal ? `, ${today >= m.goal ? "past" : `${Math.round((today / m.goal) * 100)}% of`} your ${sayWith(m, m.goal)} goal` : ""} [1].`
      : `Today's reading is ${sayWith(m, today)} [1].`
  const second = `Your 7-day average is ${sayWith(m, week)}, ${trend(m)}. ${m.better === "up" ? "Your best" : m.better === "down" ? "Your lowest" : "The highest"} day in the last 30 was ${top.day.label} at ${sayWith(m, top.value)} [1].`
  const third = m.goal && run > 1 ? `You've met the goal ${run} days in a row.` : m.goal ? `You met the goal on ${Array.from({ length: 30 }, (_, i) => dayValue(m.id, i + 1)).filter((v) => v >= m.goal!).length} of the last 30 days.` : ""
  return { a: [first, [second, third].filter(Boolean).join(" ")], cites: [cite(m)], widget: widgetFromPrompt(q, p) ?? { id: `bars:${m.id}:m`, kind: "bars", size: "m", metric: m.id } }
}

/** The answer to a question in a project, or null when nothing in its data matches. */
export function answerFor(q: string, p: Project): Answer | null {
  const t = q.toLowerCase()
  const ms = metricsFor(p.sources)
  const found = insights.find((i) => i.ask.toLowerCase() === t.replace(/\s+/g, " ").trim() && i.needs.every((s) => p.sources.includes(s)))
  if (found) {
    return {
      a: [`${found.text} [1]`, `That's from ${found.basis} [${found.needs.length > 1 ? "1][2" : "1"}]. It's a pattern in your own data, not a rule: the gap is steady enough to show up most weeks, and it shrinks when the rest of the week is easy.`],
      cites: found.needs.map((s) => ({ label: getSource(s)?.name ?? s, detail: "90 days" })),
      widget: { id: `insight:${found.id}:m`, kind: "insight", size: "m", insight: found.id },
    }
  }
  const m = matchMetric(t, ms)
  if (m?.id === "net" || (ms.some((x) => x.id === "net") && /intake|in and out|eat.*burn|burn.*eat/.test(t))) return aboutNet()
  if (m) return aboutMetric(m, q, p)
  return null
}

/** What to say when a question matches nothing: what this project can answer about. */
export function cantAnswer(p: Project): string {
  const names = [...new Set(metricsFor(p.sources).map((m) => m.name.toLowerCase()))]
  return `Spark couldn't find that in ${p.name}. In the concept it answers from the numbers this project holds: ${names.join(", ")}. This one didn't cost you anything.`
}

/** Questions offered before the first chat, and under an answer. */
export function suggestionsFor(p: Project): string[] {
  const out: string[] = []
  for (const i of insights) if (i.needs.every((s) => p.sources.includes(s))) out.push(i.ask)
  const ms = metricsFor(p.sources)
  if (ms.some((m) => m.id === "net")) out.unshift("What's my net calorie intake vs. burn today?")
  const ask: Record<string, string> = {
    steps: "How are my steps this week?",
    "w-steps": "How are my steps this week?",
    sleep: "Am I sleeping enough?",
    "r-sleep": "Am I sleeping enough?",
    rhr: "Is my resting heart rate changing?",
    "r-rhr": "Is my resting heart rate changing?",
    weight: "How has my weight moved this month?",
    water: "Am I drinking enough water?",
    "f-protein": "Am I hitting my protein goal?",
    "w-burn": "How many calories do I burn on a normal day?",
    "r-ready": "How ready am I today?",
    active: "How much active energy did I burn this week?",
  }
  for (const m of ms) if (ask[m.id] && !out.includes(ask[m.id])) out.push(ask[m.id])
  return out
}

/** Earlier chats a member's project opens with, so Recent chats isn't empty on a first look. */
export function seedChats(p: Project): ProjectChat[] {
  const qs = suggestionsFor(p)
  const when = ["Yesterday", "Mon, Dec 7", "Dec 2"]
  return [qs[0], qs[3], qs[5]].filter(Boolean).map((q, i) => ({ id: `seed-${i}`, asks: [q], when: when[i] }))
}

/** A project's chats, newest first: the stored ones, then the seeded ones not yet continued. */
export function chatsOf(p: Project, member: boolean): ProjectChat[] {
  const stored = [...p.chats].reverse()
  if (!member) return stored
  const ids = new Set(stored.map((c) => c.id))
  return [...stored, ...seedChats(p).filter((c) => !ids.has(c.id))]
}

export { getInsight }
