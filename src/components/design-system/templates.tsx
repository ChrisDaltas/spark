"use client"

import * as React from "react"
import { cn } from "cn"
import { Skeleton } from "@/components/ui/skeleton"

// Page templates, shown two ways: a blueprint (the regions and their measurements, drawn to
// scale) and the real page in a frame at its true size, scaled to fit.

/**
 * The real route in a frame of the given size, scaled down to the column it sits in. The scale is
 * written by a ResizeObserver (no React state), so the frame is always a true picture of the
 * page at 1440 or 375, not a responsive reflow of it.
 *
 * The page inside only loads once the frame is on screen or about to be, and then stays. A row of
 * frames that runs off the side (a carousel) or a long page of them would otherwise open every
 * route at once, which is slow and can run a browser out of connections.
 */
export function LiveFrame({ src, width, height, title, className }: { src: string; width: number; height: number; title: string; className?: string }) {
  const box = React.useRef<HTMLDivElement>(null)
  const [near, setNear] = React.useState(false)
  React.useEffect(() => {
    const el = box.current
    if (!el) return
    const fit = () => {
      const scale = Math.min(1, el.clientWidth / width)
      el.style.setProperty("--scale", String(scale))
      el.style.height = `${height * scale}px`
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true)
          io.disconnect()
        }
      },
      { rootMargin: "50% 0px" }
    )
    io.observe(el)
    return () => {
      ro.disconnect()
      io.disconnect()
    }
  }, [width, height])
  return (
    <div ref={box} className={cn("relative overflow-hidden rounded-lg border bg-background", className)} style={{ maxWidth: width }}>
      {near ? (
        <iframe
          src={src}
          title={title}
          tabIndex={-1}
          className="pointer-events-none absolute top-0 left-0 origin-top-left border-0 [transform:scale(var(--scale,0.5))]"
          style={{ width, height }}
        />
      ) : (
        <Skeleton className="absolute inset-0 rounded-none" />
      )}
    </div>
  )
}

export type Region = {
  label: string
  /** Size along the parent's direction, in page pixels. Omit to fill what is left. */
  size?: number
  note?: string
  /** Children are laid out the other way (rows inside a column, columns inside a row). */
  children?: Region[]
  tone?: "frame" | "content" | "quiet"
}

function Box({ region, dir, frame }: { region: Region; dir: "row" | "col"; frame: number }) {
  // Every size is a share of the frame's width (cqw), so nested regions stay to scale.
  const size = region.size ? `${(region.size / frame) * 100}cqw` : undefined
  const inner = region.children
  // A bar too thin for two lines (a 56px top bar at this scale) gets its label on one.
  const short = dir === "col" && !!region.size && region.size / frame < 0.09
  return (
    <div
      className={cn(
        "relative flex min-h-0 min-w-0",
        !region.size && "flex-1",
        inner ? (dir === "row" ? "flex-col" : "flex-row") : "items-center justify-center border border-dashed",
        !inner && region.tone === "frame" && "border-edge bg-card",
        !inner && region.tone === "quiet" && "border-border",
        !inner && (!region.tone || region.tone === "content") && "border-edge bg-muted"
      )}
      style={size ? (dir === "row" ? { width: size, flexShrink: 0 } : { height: size, flexShrink: 0 }) : undefined}
    >
      {inner ? (
        inner.map((child, i) => <Box key={i} region={child} dir={dir === "row" ? "col" : "row"} frame={frame} />)
      ) : region.tone === "quiet" ? null : short ? (
        <span className="truncate px-1 text-[length:var(--text-micro)] leading-none">
          <span className="font-medium">{region.label}</span>
          {region.note && <span className="text-muted-foreground"> · {region.note}</span>}
        </span>
      ) : (
        <span className="grid justify-items-center gap-0.5 overflow-hidden px-1 text-center">
          <span className="text-[length:var(--text-micro)] leading-tight font-medium">{region.label}</span>
          {region.note && <span className="text-[length:var(--text-micro)] leading-tight text-muted-foreground">{region.note}</span>}
        </span>
      )}
    </div>
  )
}

/** Regions drawn to scale in a frame with the page's proportions. The top level is a row. */
export function Blueprint({ width, height, regions, className }: { width: number; height: number; regions: Region[]; className?: string }) {
  return (
    <div className={cn("rounded-lg border bg-background p-2", className)} style={{ maxWidth: width + 18 }}>
      <div className="@container w-full">
        <div className="flex w-full flex-row" style={{ aspectRatio: `${width} / ${height}` }}>
          {regions.map((r, i) => (
            <Box key={i} region={r} dir="row" frame={width} />
          ))}
        </div>
      </div>
    </div>
  )
}
