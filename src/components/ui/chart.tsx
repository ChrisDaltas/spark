import * as React from "react"
import { cn } from "cn"
import type { Hue } from "@/components/ui/icon-tile"

// Small charts for widgets (decided Dec 10, 2026). No chart library: each is a few SVG shapes or
// flex boxes that read the hue tokens, so they follow light and dark and the color rules for free.
// A chart takes one hue (the kind of number it shows); words around it stay ink or muted.

/** The line of a chart in a hue. */
export const hueStroke: Record<Hue, string> = {
  red: "stroke-hue-red",
  orange: "stroke-hue-orange",
  yellow: "stroke-hue-yellow",
  green: "stroke-hue-green",
  cyan: "stroke-hue-cyan",
  blue: "stroke-hue-blue",
  violet: "stroke-hue-violet",
  pink: "stroke-hue-pink",
}

/** The tinted area under a line. */
export const hueArea: Record<Hue, string> = {
  red: "fill-hue-red-soft",
  orange: "fill-hue-orange-soft",
  yellow: "fill-hue-yellow-soft",
  green: "fill-hue-green-soft",
  cyan: "fill-hue-cyan-soft",
  blue: "fill-hue-blue-soft",
  violet: "fill-hue-violet-soft",
  pink: "fill-hue-pink-soft",
}

const solid: Record<Hue, string> = {
  red: "bg-hue-red",
  orange: "bg-hue-orange",
  yellow: "bg-hue-yellow",
  green: "bg-hue-green",
  cyan: "bg-hue-cyan",
  blue: "bg-hue-blue",
  violet: "bg-hue-violet",
  pink: "bg-hue-pink",
}

const W = 100
const H = 40

/** Points for a line across a 100 × 40 box, with a little air above and below. */
function plot(values: number[], lo?: number, hi?: number) {
  const min = lo ?? Math.min(...values)
  const max = hi ?? Math.max(...values)
  const span = max - min || 1
  return values.map((v, i) => ({
    x: values.length === 1 ? W : (i / (values.length - 1)) * W,
    y: H - 3 - ((v - min) / span) * (H - 6),
  }))
}
const path = (pts: { x: number; y: number }[]) => pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ")

/**
 * A line with the latest point marked: a week in a small widget, a month in a wide one. `area`
 * tints the ground under it; `guide` draws a dashed line at a value (an average, a goal).
 */
function LineChart({
  values,
  hue,
  area,
  guide,
  className,
  label,
}: {
  values: number[]
  hue: Hue
  area?: boolean
  guide?: number
  className?: string
  /** For screen readers: what the line shows. */
  label: string
}) {
  const all = guide === undefined ? values : [...values, guide]
  // Readings that barely move (a resting heart rate, a weight) would fill the box and look
  // violent, so the range gets a third of itself as air on each side.
  const air = (Math.max(...all) - Math.min(...all) || 1) * 0.35
  const lo = Math.min(...all) - air
  const hi = Math.max(...all) + air
  const pts = plot(values, lo, hi)
  const last = pts[pts.length - 1]
  const guideY = guide === undefined ? undefined : plot([guide], lo, hi)[0].y
  return (
    <div role="img" aria-label={label} className={cn("relative min-h-0", className)}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden>
        {area && <path d={`${path(pts)} L${W} ${H} L0 ${H} Z`} className={hueArea[hue]} />}
        {guideY !== undefined && (
          <line x1="0" x2={W} y1={guideY} y2={guideY} className="stroke-muted-foreground" strokeWidth="1" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
        )}
        <path d={path(pts)} fill="none" className={hueStroke[hue]} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      {/* The latest point, drawn in HTML so it stays round however the chart stretches. */}
      <span
        aria-hidden
        className={cn("absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-card", solid[hue])}
        style={{ left: `${last.x}%`, top: `${(last.y / H) * 100}%` }}
      />
    </div>
  )
}

export type Bar = { label: string; value: number; title?: string; now?: boolean }

/**
 * A handful of bars with their labels under them: the last seven days. A dashed line marks a goal.
 * `signed` puts zero in the middle, for numbers that go either way (net calories).
 */
function BarChart({ bars, hue, goal, signed, className, label }: { bars: Bar[]; hue: Hue; goal?: number; signed?: boolean; className?: string; label: string }) {
  const top = Math.max(goal ?? 0, ...bars.map((b) => Math.abs(b.value))) || 1
  return (
    <div role="img" aria-label={label} className={cn("flex min-h-0 flex-col gap-1.5", className)}>
      <div className="relative flex min-h-0 flex-1 gap-1.5">
        {signed && <span aria-hidden className="absolute inset-x-0 top-1/2 border-t border-border" />}
        {goal !== undefined && !signed && (
          <span aria-hidden className="absolute inset-x-0 border-t border-dashed border-muted-foreground" style={{ bottom: `${(goal / top) * 100}%` }} />
        )}
        {bars.map((b, i) => {
          const share = (Math.abs(b.value) / top) * (signed ? 50 : 100)
          return (
            <span key={i} title={b.title} className="relative min-w-0 flex-1">
              <span
                className={cn("absolute inset-x-0 min-h-0.5", solid[hue], signed ? (b.value >= 0 ? "bottom-1/2 rounded-t-xs" : "top-1/2 rounded-b-xs") : "bottom-0 rounded-t-xs")}
                style={{ height: `${share}%` }}
              />
            </span>
          )
        })}
      </div>
      <div aria-hidden className="flex gap-1.5">
        {bars.map((b, i) => (
          <span key={i} className={cn("min-w-0 flex-1 truncate text-center type-label leading-none", b.now && "font-medium text-foreground")}>
            {b.label}
          </span>
        ))}
      </div>
    </div>
  )
}

/**
 * A day, hour by hour: 24 thin bars, midnight first. Hours that haven't happened are a stub on
 * the track, and four labels mark the quarters of the day.
 */
function HourChart({ values, now, hue, className, label }: { values: number[]; now: number; hue: Hue; className?: string; label: string }) {
  const top = Math.max(...values) || 1
  return (
    <div role="img" aria-label={label} className={cn("flex min-h-0 flex-col gap-1.5", className)}>
      <div className="flex min-h-0 flex-1 items-end gap-0.5">
        {values.map((v, h) => (
          <span
            key={h}
            className={cn("min-h-0.5 min-w-0 flex-1 rounded-t-xs", h < now ? solid[hue] : "bg-muted")}
            style={{ height: h < now ? `${(v / top) * 100}%` : undefined }}
          />
        ))}
      </div>
      <div aria-hidden className="grid grid-cols-4 type-label leading-none">
        <span>12 AM</span>
        <span>6 AM</span>
        <span>12 PM</span>
        <span>6 PM</span>
      </div>
    </div>
  )
}

/** Today against a goal: a ring that closes as the number gets there. Children sit in the middle. */
function Ring({ value, hue, className, children, label }: { value: number; hue: Hue; className?: string; children?: React.ReactNode; label: string }) {
  const r = 42
  const round = 2 * Math.PI * r
  const share = Math.max(0, Math.min(1, value))
  return (
    <div role="img" aria-label={label} className={cn("relative aspect-square shrink-0", className)}>
      <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden>
        <circle cx="50" cy="50" r={r} fill="none" strokeWidth="11" className="stroke-muted" />
        {share > 0 && (
          <circle cx="50" cy="50" r={r} fill="none" strokeWidth="11" strokeLinecap="round" className={hueStroke[hue]} strokeDasharray={`${share * round} ${round}`} />
        )}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  )
}

export type Run = { name: string; hue: Hue; points: { hour: number; value: number }[] }

/**
 * Running totals through one day, side by side: what went in against what went out. The lines
 * stop at now, marked with a dashed rule; the rest of the day stays empty.
 */
function RunChart({ runs, now, className, label }: { runs: Run[]; now: number; className?: string; label: string }) {
  const top = Math.max(...runs.flatMap((r) => r.points.map((p) => p.value))) * 1.08 || 1
  const x = (hour: number) => (hour / 24) * W
  const y = (v: number) => H - (v / top) * H
  return (
    <div role="img" aria-label={label} className={cn("flex min-h-0 flex-col gap-1.5", className)}>
      <div className="relative min-h-0 flex-1">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} aria-hidden className="absolute inset-x-0 border-t border-border" style={{ top: `${(i / 3) * 100}%` }} />
        ))}
        <span aria-hidden className="absolute inset-y-0 border-l border-dashed border-muted-foreground" style={{ left: `${(now / 24) * 100}%` }} />
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden>
          {runs.map((r) => (
            <path
              key={r.name}
              d={path(r.points.map((p) => ({ x: x(p.hour), y: y(p.value) })))}
              fill="none"
              className={hueStroke[r.hue]}
              strokeWidth="2.5"
              strokeLinejoin="round"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        {runs.map((r) => {
          const last = r.points[r.points.length - 1]
          return (
            <span
              key={r.name}
              aria-hidden
              className={cn("absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-card", solid[r.hue])}
              style={{ left: `${(last.hour / 24) * 100}%`, top: `${(y(last.value) / H) * 100}%` }}
            />
          )
        })}
      </div>
      <div aria-hidden className="grid grid-cols-4 type-label leading-none">
        <span>12 AM</span>
        <span>6 AM</span>
        <span>12 PM</span>
        <span>6 PM</span>
      </div>
    </div>
  )
}

/** The square beside a series' name in a legend. */
function Swatch({ hue, className }: { hue: Hue; className?: string }) {
  return <span aria-hidden className={cn("inline-block size-2 shrink-0 rounded-xs", solid[hue], className)} />
}

export { BarChart, HourChart, LineChart, Ring, RunChart, Swatch }
