"use client"

import * as React from "react"
import { ResizeHandle } from "@/components/ui/resize-handle"

/** For /design-system: a nav-like column and a pane with a resize edge between them. */
export function ResizeDemo() {
  const [w, setW] = React.useState(200)
  const clamp = (n: number) => Math.max(120, Math.min(360, n))
  return (
    <div className="flex h-40 w-full max-w-[640px] border border-foreground">
      <div className="relative shrink-0 border-r border-foreground bg-background p-3" style={{ width: w }}>
        <p className="type-key">Side nav</p>
        <p className="mt-1 type-label tabular-nums">{Math.round(w)}px · drag the edge, or focus it and use the arrows</p>
        <ResizeHandle edge="right" value={w} min={120} max={360} label="Resize demo column" onResize={(n) => setW(clamp(n))} onReset={() => setW(200)} />
      </div>
      <div className="min-w-0 flex-1 bg-card p-3">
        <p className="type-key">Conversation</p>
      </div>
    </div>
  )
}
