import * as React from "react"
import { cn } from "cn"

export type MeterStatus = "ok" | "warning" | "exhausted"

export function meterStatus(used: number, total: number): MeterStatus {
  const pct = total > 0 ? used / total : 0
  if (pct >= 1) return "exhausted"
  if (pct >= 0.8) return "warning"
  return "ok"
}

const fillByStatus: Record<MeterStatus, string> = {
  ok: "bg-meter-fill",
  warning: "bg-warning",
  exhausted: "bg-destructive",
}

/**
 * Usage meter. The surface's meter fill until 80% (green on paper, Spark's orange in the tool),
 * yellow from 80%, red at the limit. `added` draws credit that was just topped up as a lighter
 * segment on the end of the track (cyan on paper, a pale orange in the tool). Round in the tool.
 * The track and the 50/80% ticks are tokens: on paper the ticks hang 4px below the bar in the page
 * color; in the tool the track is a visible gray and the ticks are canvas-colored cuts inside it.
 */
function Meter({
  label,
  used,
  total,
  added = 0,
  unit,
  hint,
  ticks = false,
  className,
}: {
  label: string
  used: number
  total: number
  /** Top-up credits included in `total`, drawn as a lighter segment at the end. */
  added?: number
  unit?: string
  hint?: React.ReactNode
  ticks?: boolean
  className?: string
}) {
  const status = meterStatus(used, total)
  const pct = Math.min(100, total > 0 ? (used / total) * 100 : 0)
  const addedPct = Math.min(100, total > 0 ? (added / total) * 100 : 0)
  const fmt = (n: number) => n.toLocaleString("en-US")

  return (
    <div data-slot="meter" data-status={status} className={cn("grid gap-2", className)}>
      <div className="flex items-baseline justify-between gap-4">
        <span className="type-key">{label}</span>
        <span className="text-[length:var(--text-caption)] tabular-nums">
          <span>{fmt(used)}</span>
          <span className="text-muted-foreground">
            {" / "}
            {fmt(total)}
            {unit ? ` ${unit}` : ""}
          </span>
        </span>
      </div>
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={used}
        className="relative h-2 w-full rounded-round bg-meter-track"
      >
        {added > 0 && (
          <div
            className="absolute inset-y-0 right-0 rounded-round bg-meter-added"
            style={{ width: `${addedPct}%` }}
          />
        )}
        <div
          className={cn("absolute inset-y-0 left-0 rounded-round transition-[width] duration-300", fillByStatus[status])}
          style={{ width: `${pct}%` }}
        />
        {ticks &&
          [50, 80].map((t) => (
            <span
              key={t}
              aria-hidden
              className="absolute bottom-[calc(var(--size-meter-tick-overhang)*-1)] h-[calc(100%+var(--size-meter-tick-overhang))] w-px bg-meter-tick"
              style={{ left: `${t}%` }}
            />
          ))}
      </div>
      {hint && <p className="type-label">{hint}</p>}
    </div>
  )
}

export { Meter }
