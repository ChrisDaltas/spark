"use client"

import * as React from "react"
import { AntuikitProvider } from "@/spark-widgets/kit/providers/antuikit-provider"

// Spark Widgets render inside this. It follows Spark's appearance (data-theme on <html>, set by
// ToolSurface) instead of the kit's own light/dark switch, and marks the region `data-spark-widgets`,
// where globals.css points the kit's colors, type and corners at Graphon tokens.
// Widgets draw on the client only: they tick, animate and pick sample values as they mount, so a
// server render would never match the first client render.

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] })
  return () => observer.disconnect()
}
const isDark = () => document.documentElement.dataset.theme === "dark"

/** Spark's theme as the kit needs it, or null before the browser has been read. */
function useHostMode(): "light" | "dark" | null {
  const dark = React.useSyncExternalStore(subscribe, isDark, () => null)
  return dark === null ? null : dark ? "dark" : "light"
}

export function SparkWidgets({ children, fallback = null }: { children: React.ReactNode; fallback?: React.ReactNode }) {
  const mode = useHostMode()
  if (!mode) return <>{fallback}</>
  return (
    <AntuikitProvider mode={mode}>
      <div data-spark-widgets className="contents">
        {children}
      </div>
    </AntuikitProvider>
  )
}
