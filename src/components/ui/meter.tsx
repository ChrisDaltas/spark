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
  ok: "bg-foreground",
  warning: "bg-warning",
  exhausted: "bg-destructive",
}

/**
 * Usage meter. Ink until 80%, mustard from 80%, red at the limit.
 * `added` draws credit that was just topped up as a cyan-paint segment on the end of the track.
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
  /** Top-up credits included in `total`, drawn in cyan. */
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
        <span className="key-mono">{label}</span>
        <span className="font-mono text-[13px] tabular-nums tracking-mono">
          <span className={cn(status === "exhausted" && "text-destructive", status === "warning" && "text-warning-strong")}>
            {fmt(used)}
          </span>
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
        className="relative h-2 w-full bg-muted"
      >
        {added > 0 && (
          <div
            className="absolute inset-y-0 right-0 bg-(image:--brand-paint)"
            style={{ width: `${addedPct}%` }}
          />
        )}
        <div
          className={cn("absolute inset-y-0 left-0 transition-[width] duration-300", fillByStatus[status])}
          style={{ width: `${pct}%` }}
        />
        {ticks &&
          [50, 80].map((t) => (
            <span
              key={t}
              aria-hidden
              className="absolute -bottom-1 h-[calc(100%+4px)] w-px bg-background"
              style={{ left: `${t}%` }}
            />
          ))}
      </div>
      {hint && <p className="label-mono">{hint}</p>}
    </div>
  )
}

export { Meter }
