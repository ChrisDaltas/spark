"use client"

import * as React from "react"
import { ArrowUpDown, Dumbbell, Droplet, Flame, Footprints, Gauge, Heart, HeartPulse, Moon, Scale, Sparkles, Timer, Utensils } from "lucide-react"
import { cn } from "cn"
import { sourceIcons } from "@/components/spark/connect-sources"
import { BarChart, HourChart, LineChart, Ring, RunChart, Swatch } from "@/components/ui/chart"
import type { Hue } from "@/components/ui/icon-tile"
import {
  NOW_HOUR,
  NOW_LABEL,
  average,
  clock,
  dayValue,
  getMetric,
  hourly,
  mealsOn,
  running,
  say,
  sayWith,
  series,
  unitOf,
  valueAt,
  workouts,
  type Metric,
  type MetricIcon,
} from "@/lib/metrics"
import { getInsight, type Widget as WidgetSpec } from "@/lib/projects"
import { getSource } from "@/lib/workspace"
import { LazyWidget } from "@/spark-widgets/motion/lazy-widget"
import { SPAN, Widget, WidgetHeader, type WidgetSize as KitSize } from "@/spark-widgets/motion/widget"
import { findWidget } from "@/spark-widgets/catalog"

// A dashboard's widgets (decided Dec 10, 2026). Two kinds share one shell and one grid, so they
// read as one set: widgets from the library (src/spark-widgets), and the ones here, which draw a
// project's own numbers from `src/lib/metrics.ts`, so a widget, an alert and a row in the data
// table always agree.

const kitSize: Record<WidgetSpec["size"], KitSize> = { s: "small", m: "medium", l: "large" }

const icons: Record<MetricIcon, React.ComponentType<{ className?: string }>> = {
  steps: Footprints,
  flame: Flame,
  heart: Heart,
  pulse: HeartPulse,
  moon: Moon,
  timer: Timer,
  scale: Scale,
  droplet: Droplet,
  utensils: Utensils,
  gauge: Gauge,
  balance: ArrowUpDown,
}

/** The library's header takes its tint as one of its own color names; each maps to a Spark hue. */
const tints: Record<Hue, string> = {
  red: "var(--ios-red)",
  orange: "var(--ios-orange)",
  yellow: "var(--ios-yellow)",
  green: "var(--ios-green)",
  cyan: "var(--ios-teal)",
  blue: "var(--ios-blue)",
  violet: "var(--ios-purple)",
  pink: "var(--ios-pink)",
}

export function MetricGlyph({ metric, className }: { metric: Metric; className?: string }) {
  const Icon = icons[metric.icon]
  return <Icon className={className} />
}

/** Where a number comes from, as words: "Watch", or "Food log and Watch" for one made from two. */
const from = (m: Metric) =>
  (m.needs ?? [m.source])
    .map((s) => getSource(s)?.name)
    .filter(Boolean)
    .join(" and ")

/** The small icons of the sources behind a widget, shown on a combined dashboard. */
function From({ metric }: { metric: Metric }) {
  return (
    // On touch the widget's corner menu is always showing, so the icons step aside for it.
    <span className="flex shrink-0 items-center gap-1 pt-0.5 pointer-coarse:mr-8" title={`From ${from(metric)}`}>
      {(metric.needs ?? [metric.source]).map((s) => {
        const src = getSource(s)
        if (!src) return null
        const Icon = sourceIcons[src.kind]
        return <Icon key={s} className="size-3.5" />
      })}
    </span>
  )
}

type Drawn = { spec: WidgetSpec; index: number; shared: boolean }

function Head({ metric, title, subtitle, shared }: { metric: Metric; title?: string; subtitle: string; shared: boolean }) {
  return (
    <WidgetHeader
      icon={<MetricGlyph metric={metric} />}
      tint={tints[metric.hue]}
      title={title ?? metric.name}
      subtitle={subtitle}
      extra={shared ? <From metric={metric} /> : undefined}
    />
  )
}

/** The number a widget is about: 32/600 with its unit in a label beside it. */
function Value({ metric, value, className }: { metric: Metric; value: number; className?: string }) {
  return (
    <p className={cn("flex items-baseline gap-1.5 whitespace-nowrap", className)}>
      <span className="type-heading-xl tabular-nums">{say(metric, value)}</span>
      {unitOf(metric) && <span className="type-label">{unitOf(metric)}</span>}
    </p>
  )
}

/** How today compares, in words: against the usual by this hour for a running total, against the week for a reading. */
function compare(m: Metric): string {
  if (m.roll === "sum") {
    const usual = (Array.from({ length: 7 }, (_, i) => valueAt(m.id, NOW_HOUR, i + 1)).reduce((a, b) => a + b, 0) / 7) * 1
    return `Usually ${say(m, Math.round(usual * 10 ** (m.decimals ?? 0)) / 10 ** (m.decimals ?? 0))} by now`
  }
  return `7-day average ${say(m, average(m.id))}`
}

function Stat({ spec, index, shared }: Drawn) {
  const m = getMetric(spec.metric ?? "")
  if (!m) return null
  const wide = spec.size !== "s"
  const days = series(m.id, wide ? 15 : 8).slice(0, -1)
  const today = dayValue(m.id, 0)
  const chart = (
    <LineChart values={days.map((d) => d.value)} hue={m.hue} area guide={wide ? average(m.id, 1, 14) : undefined} label={`${m.name}, the last ${days.length} days`} className={wide ? "flex-1" : "mt-2 h-8"} />
  )
  return (
    <Widget size={kitSize[spec.size]} index={index} label={m.name}>
      <Head metric={m} subtitle={m.roll === "sum" ? "So far today" : "Today"} shared={shared} />
      {wide ? (
        <div className="mt-3 flex min-h-0 flex-1 gap-5">
          <div className="grid shrink-0 content-end gap-0.5">
            <Value metric={m} value={today} />
            <p className="type-label">{compare(m)}</p>
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            {chart}
            <p className="flex justify-between type-label leading-none">
              <span>{days[0].day.short}</span>
              <span>Yesterday</span>
            </p>
          </div>
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col justify-end">
          <Value metric={m} value={today} />
          <p className="truncate type-label">{compare(m)}</p>
          {chart}
        </div>
      )}
    </Widget>
  )
}

function Goal({ spec, index, shared }: Drawn) {
  const m = getMetric(spec.metric ?? "")
  if (!m?.goal) return null
  const today = dayValue(m.id, 0)
  const share = today / m.goal
  return (
    <Widget size="small" index={index} label={`${m.name} goal`}>
      <Head metric={m} subtitle={share >= 1 ? "Goal met today" : `${sayWith(m, Math.max(0, Math.round((m.goal - today) * 10) / 10))} to go`} shared={shared} />
      <div className="flex min-h-0 flex-1 flex-col items-center justify-end gap-1.5">
        <Ring value={share} hue={m.hue} label={`${Math.round(share * 100)}% of today's goal`} className="size-20">
          <span className="type-heading-sm tabular-nums">{Math.round(share * 100)}%</span>
        </Ring>
        <p className="type-label tabular-nums">
          {say(m, today)} of {sayWith(m, m.goal)}
        </p>
      </div>
    </Widget>
  )
}

function Week({ spec, index, shared }: Drawn) {
  const m = getMetric(spec.metric ?? "")
  if (!m) return null
  const large = spec.size === "l"
  const days = series(m.id, large ? 14 : 7)
  const signed = !!(m.plus || m.minus)
  // The same seven whole days the chat and the stat widget quote, so the numbers agree.
  const avg = average(m.id)
  return (
    <Widget size={kitSize[spec.size]} index={index} label={`${m.name}, the last ${days.length} days`}>
      <Head metric={m} title={`${m.name} by day`} subtitle={[`7-day average ${sayWith(m, avg)}`, m.goal ? `goal ${say(m, m.goal)}` : ""].filter(Boolean).join(" · ")} shared={shared} />
      {large && (
        <div className="mt-4 grid gap-0.5">
          <Value metric={m} value={dayValue(m.id, 0)} />
          <p className="type-label">{m.roll === "sum" ? "so far today" : "today"}</p>
        </div>
      )}
      <BarChart
        className="mt-3 flex-1"
        hue={m.hue}
        goal={m.goal}
        signed={signed}
        label={`${m.name} for each of the last ${days.length} days`}
        bars={days.map((d) => ({ label: large ? d.day.weekday.slice(0, 1) : d.day.ago === 0 ? "Today" : d.day.weekday, value: d.value, now: d.day.ago === 0, title: `${d.day.label}: ${sayWith(m, d.value)}` }))}
      />
    </Widget>
  )
}

function Month({ spec, index, shared }: Drawn) {
  const m = getMetric(spec.metric ?? "")
  if (!m) return null
  const large = spec.size === "l"
  const days = series(m.id, 30)
  const first = days[0].value
  const last = days[days.length - 1].value
  const moved = Math.round((last - first) * 10) / 10
  const note = moved === 0 ? "No change in 30 days" : `${moved > 0 ? "Up" : "Down"} ${sayWith(m, Math.abs(moved))} in 30 days`
  const chart = <LineChart values={days.map((d) => d.value)} hue={m.hue} area guide={average(m.id, 1, 29)} label={`${m.name}, the last 30 days`} className="flex-1" />
  const axis = (
    <p className="flex justify-between type-label leading-none">
      <span>{days[0].day.short}</span>
      <span>Today</span>
    </p>
  )
  return (
    <Widget size={kitSize[spec.size]} index={index} label={`${m.name}, the last 30 days`}>
      <Head metric={m} subtitle="Last 30 days" shared={shared} />
      {large ? (
        <div className="mt-4 flex min-h-0 flex-1 flex-col gap-3">
          <div className="grid gap-0.5">
            <Value metric={m} value={last} />
            <p className="type-label">{note}</p>
          </div>
          {chart}
          {axis}
        </div>
      ) : (
        <div className="mt-3 flex min-h-0 flex-1 gap-5">
          <div className="grid shrink-0 content-end gap-0.5">
            <Value metric={m} value={last} />
            <p className="type-label">{note}</p>
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            {chart}
            {axis}
          </div>
        </div>
      )}
    </Widget>
  )
}

function Today({ spec, index, shared }: Drawn) {
  const m = getMetric(spec.metric ?? "")
  if (!m) return null
  const hours = hourly(m.id)
  const peak = hours.indexOf(Math.max(...hours))
  return (
    <Widget size={kitSize[spec.size]} index={index} label={`${m.name} today, hour by hour`}>
      <Head metric={m} title={`${m.name} by hour`} subtitle={`${sayWith(m, dayValue(m.id, 0))} so far · most at ${clock(peak)}`} shared={shared} />
      <HourChart className="mt-3 flex-1" values={hours} now={NOW_HOUR} hue={m.hue} label={`${m.name} for each hour of today`} />
    </Widget>
  )
}

/** The rows of a list widget: what it is on the left, its numbers on the right, hairlines between. */
function Rows({ rows }: { rows: { key: string; title: string; note: string; end: string }[] }) {
  return (
    <ul className="mt-3 grid min-h-0 flex-1 content-start overflow-hidden">
      {rows.map((r) => (
        <li key={r.key} className="flex items-center gap-3 border-b py-1.5 last:border-b-0">
          <span className="grid min-w-0 flex-1">
            <span className="truncate type-body-sm leading-tight font-medium">{r.title}</span>
            <span className="truncate type-label">{r.note}</span>
          </span>
          <span className="shrink-0 text-[length:var(--text-caption)] tabular-nums">{r.end}</span>
        </li>
      ))}
    </ul>
  )
}

function Workouts({ spec, index }: Drawn) {
  const list = workouts(21).slice(0, spec.size === "l" ? 7 : 2)
  const week = workouts(7)
  return (
    <Widget size={kitSize[spec.size]} index={index} label="Recent workouts">
      <WidgetHeader icon={<Dumbbell />} tint={tints.blue} title="Recent workouts" subtitle={`${week.length} in the last 7 days · ${week.reduce((n, x) => n + x.minutes, 0)} min`} />
      <Rows rows={list.map((x) => ({ key: x.day.iso, title: `${x.kind} · ${x.detail}`, note: `${x.day.label} · ${clock(x.start)}`, end: `${x.minutes} min · ${x.kcal} kcal` }))} />
    </Widget>
  )
}

function Meals({ spec, index }: Drawn) {
  const m = getMetric("f-cal")
  const list = mealsOn(0)
  if (!m) return null
  return (
    <Widget size={kitSize[spec.size]} index={index} label="Today's meals">
      <WidgetHeader icon={<Utensils />} tint={tints[m.hue]} title="Today's meals" subtitle={`${list.length} logged · ${sayWith(m, dayValue("f-cal", 0))} so far`} />
      <Rows rows={(spec.size === "l" ? list : list.slice(-2)).map((x) => ({ key: x.name, title: x.name, note: `${clock(x.hour)} · from a photo`, end: `${x.kcal.toLocaleString("en-US")} kcal` }))} />
    </Widget>
  )
}

/** The combined dashboard's lead widget: what you've eaten against what you've burned, through the day. */
function Balance({ spec, index, shared }: Drawn) {
  const net = getMetric("net")
  const eaten = getMetric("f-cal")
  const burned = getMetric("w-burn")
  if (!net || !eaten || !burned) return null
  const large = spec.size === "l"
  const now = dayValue("net", 0)
  const usual = average("net", 1, 7)
  const chart = (
    <RunChart
      className="flex-1"
      now={NOW_HOUR}
      label="Calories eaten and calories burned, as running totals through today"
      runs={[
        { name: "Eaten", hue: eaten.hue, points: running("f-cal") },
        { name: "Burned", hue: burned.hue, points: running("w-burn") },
      ]}
    />
  )
  const legend = [eaten, burned].map((m) => (
    <p key={m.id} className="flex items-center gap-2 type-body-sm">
      <Swatch hue={m.hue} />
      <span className="text-muted-foreground">{m.id === "f-cal" ? "Eaten" : "Burned"}</span>
      <span className="ml-auto font-medium tabular-nums">{sayWith(m, dayValue(m.id, 0))}</span>
    </p>
  ))
  return (
    <Widget size={kitSize[spec.size]} index={index} label="Calories in and out today">
      <Head metric={net} title="Calories in and out" subtitle={`Today, through ${NOW_LABEL}`} shared={shared} />
      {large ? (
        <div className="mt-4 flex min-h-0 flex-1 flex-col gap-4">
          <div className="flex items-end justify-between gap-4">
            <div className="grid gap-0.5">
              <Value metric={net} value={now} />
              <p className="type-label">net so far · {now < 0 ? "you've burned more than you've eaten" : "you've eaten more than you've burned"}</p>
            </div>
          </div>
          <div className="grid gap-1">{legend}</div>
          {chart}
          <p className="type-label">You usually end the day at {sayWith(net, usual)}. Dinner is still to come.</p>
        </div>
      ) : (
        <div className="mt-3 flex min-h-0 flex-1 gap-5">
          <div className="grid shrink-0 content-end gap-0.5">
            <Value metric={net} value={now} />
            <p className="type-label">net so far</p>
          </div>
          {chart}
        </div>
      )}
    </Widget>
  )
}

function Noticed({ spec, index, onAsk }: Drawn & { onAsk?: (q: string) => void }) {
  const insight = getInsight(spec.insight)
  if (!insight) return null
  return (
    <Widget size="medium" index={index} label="Spark noticed">
      <WidgetHeader icon={<Sparkles />} tint={tints.cyan} title="Spark noticed" subtitle={`From ${insight.basis}`} />
      <p className="mt-3 line-clamp-3 type-body-sm">{insight.text}</p>
      <div className="mt-auto flex items-center gap-2">
        <span className="flex items-center gap-1" title={`From ${insight.needs.map((s) => getSource(s)?.name).join(" and ")}`}>
          {insight.needs.map((s) => {
            const src = getSource(s)
            if (!src) return null
            const Icon = sourceIcons[src.kind]
            return <Icon key={s} className="size-3.5" />
          })}
        </span>
        {onAsk && (
          <button type="button" onClick={() => onAsk(insight.ask)} className="ml-auto cursor-pointer type-label text-foreground underline hover:decoration-2">
            Ask about this
          </button>
        )}
      </div>
    </Widget>
  )
}

/** One widget of a dashboard, by its spec. `shared` (a combined dashboard) shows where each number comes from. */
export function DashboardWidget({ spec, index, shared, onAsk, children }: Drawn & { onAsk?: (q: string) => void; children?: React.ReactNode }) {
  if (spec.kind === "kit") {
    const found = spec.kit ? findWidget(spec.kit) : undefined
    if (!found) return null
    return (
      <LazyWidget entry={found.entry} index={index} className="group/w">
        {children}
      </LazyWidget>
    )
  }
  const props = { spec, index, shared }
  const body =
    spec.kind === "stat" ? <Stat {...props} />
    : spec.kind === "ring" ? <Goal {...props} />
    : spec.kind === "bars" ? <Week {...props} />
    : spec.kind === "line" ? <Month {...props} />
    : spec.kind === "today" ? <Today {...props} />
    : spec.kind === "workouts" ? <Workouts {...props} />
    : spec.kind === "meals" ? <Meals {...props} />
    : spec.kind === "balance" ? <Balance {...props} />
    : <Noticed {...props} onAsk={onAsk} />
  return (
    <div className={cn("group/w relative grid grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)]", SPAN[kitSize[spec.size]])} data-widget={spec.id}>
      {body}
      {children}
    </div>
  )
}
