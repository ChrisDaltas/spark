"use client"

import * as React from "react"
import { cn } from "cn"

/**
 * A pane's resize edge. Sits on a pane's edge with an 8px hit area; on hover or drag a 3px ink bar
 * shows where the edge is. Drag it, or focus it and use the arrow keys (Shift for bigger steps,
 * Home and End for the limits). Double-click puts the pane back to its default width.
 *
 * `edge` is which side of the pane the handle is on: "right" for a pane on the left (drag right to
 * widen), "left" for a pane on the right (drag left to widen). `onResize` gets the raw width the
 * pointer asks for, so the owner can clamp it, or treat a hard drag inward as "collapse".
 */
function ResizeHandle({
  edge,
  value,
  min,
  max,
  label,
  onResize,
  onDragChange,
  onReset,
  className,
}: {
  edge: "left" | "right"
  value: number
  min: number
  max: number
  label: string
  onResize: (width: number) => void
  onDragChange?: (dragging: boolean) => void
  onReset?: () => void
  className?: string
}) {
  const start = React.useRef<{ x: number; w: number } | null>(null)
  const [dragging, setDragging] = React.useState(false)
  const dir = edge === "right" ? 1 : -1

  function end() {
    start.current = null
    setDragging(false)
    onDragChange?.(false)
    document.body.style.removeProperty("cursor")
    document.body.style.removeProperty("user-select")
  }

  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label={label}
      aria-valuenow={Math.round(value)}
      aria-valuemin={min}
      aria-valuemax={max}
      tabIndex={0}
      data-slot="resize-handle"
      data-dragging={dragging || undefined}
      onPointerDown={(e) => {
        if (e.button !== 0) return
        e.preventDefault()
        e.currentTarget.setPointerCapture(e.pointerId)
        start.current = { x: e.clientX, w: value }
        setDragging(true)
        onDragChange?.(true)
        document.body.style.cursor = "col-resize"
        document.body.style.userSelect = "none"
      }}
      onPointerMove={(e) => {
        if (!start.current) return
        onResize(start.current.w + (e.clientX - start.current.x) * dir)
      }}
      onPointerUp={end}
      onPointerCancel={end}
      onDoubleClick={onReset}
      onKeyDown={(e) => {
        const step = e.shiftKey ? 64 : 16
        const grow = edge === "right" ? "ArrowRight" : "ArrowLeft"
        const shrink = edge === "right" ? "ArrowLeft" : "ArrowRight"
        let next: number | null = null
        if (e.key === grow) next = value + step
        else if (e.key === shrink) next = value - step
        else if (e.key === "Home") next = min
        else if (e.key === "End") next = max
        if (next === null) return
        e.preventDefault()
        onResize(Math.min(max, Math.max(min, next)))
      }}
      className={cn(
        "group absolute inset-y-0 z-30 w-2 cursor-col-resize touch-none outline-none",
        edge === "right" ? "-right-1" : "-left-1",
        className
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-foreground opacity-0 transition-opacity",
          "group-hover:opacity-100 group-focus-visible:opacity-100 group-data-dragging:opacity-100"
        )}
      />
    </div>
  )
}

export { ResizeHandle }
