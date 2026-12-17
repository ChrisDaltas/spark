"use client"

import * as React from "react"
import { THEME_KEY as KEY } from "@/lib/appearance-script"

// Spark is a tool: it wears the tool surface (see globals.css) and follows the person's appearance
// setting: Light, Dark or System. The choice lives in localStorage ("spark.theme") and is set from
// the account menu. Marketing pages keep paper and ink; both attributes come off when you leave Spark.

export type Theme = "light" | "dark" | "system"
const EVENT = "spark-store"

const read = (): Theme => {
  const v = typeof localStorage === "undefined" ? null : localStorage.getItem(KEY)
  return v === "dark" || v === "light" ? v : "system"
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)")
  window.addEventListener("storage", onChange)
  window.addEventListener(EVENT, onChange)
  media.addEventListener("change", onChange)
  return () => {
    window.removeEventListener("storage", onChange)
    window.removeEventListener(EVENT, onChange)
    media.removeEventListener("change", onChange)
  }
}

/** The appearance setting, and a setter that stores it and tells every listener. */
export function useTheme(): [Theme, (t: Theme) => void] {
  const theme = React.useSyncExternalStore(subscribe, read, () => "system" as Theme)
  const set = React.useCallback((t: Theme) => {
    localStorage.setItem(KEY, t)
    window.dispatchEvent(new Event(EVENT))
  }, [])
  return [theme, set]
}

const isDark = (theme: Theme) => theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches)

/** Is Spark dark right now? Follows the setting and, on "Match system", the device. */
export function useDark(): boolean {
  return React.useSyncExternalStore(subscribe, () => isDark(read()), () => false)
}

/** Keep in step with appearanceScript, which does the same before the first paint. */
function apply(theme: Theme) {
  const dark = isDark(theme)
  const html = document.documentElement
  html.dataset.surface = "tool"
  if (dark) html.dataset.theme = "dark"
  else delete html.dataset.theme
  html.style.colorScheme = dark ? "dark" : "light"
}

/** Puts the tool surface and the chosen theme on <html> while a Spark page is open. */
export function ToolSurface() {
  const [theme] = useTheme()
  React.useEffect(() => {
    apply(theme)
  }, [theme])
  React.useEffect(
    () => () => {
      const html = document.documentElement
      delete html.dataset.surface
      delete html.dataset.theme
      html.style.colorScheme = ""
    },
    []
  )
  return null
}
