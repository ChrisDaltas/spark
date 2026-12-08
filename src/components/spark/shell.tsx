"use client"

import * as React from "react"

// Layout limits for the app shell. As in Perplexity (decided Dec 8, 2026): from 1024 up the nav is
// open at a fixed width or collapsed to the rail, one click either way, no dragging. From 640 to 1023
// it is always the rail, and opens over the page as a drawer; phones get the drawer from the menu
// button and a Chat / Sources switch.
export const NAV_WIDTH = 240
/** The collapsed nav: an icon rail. */
export const NAV_RAIL = 56
/** The conversation never gets narrower than this; a right pane gives way first. */
export const CHAT_MIN = 480
export const PANE_MIN = 320

type Shell = {
  collapsed: boolean
  toggleCollapsed: () => void
  /** The nav as a drawer over the page: the menu button on phones, the rail's top button below 1024. */
  drawerOpen: boolean
  setDrawerOpen: (open: boolean) => void
}

const ShellContext = React.createContext<Shell | null>(null)

export function useShell() {
  const ctx = React.useContext(ShellContext)
  if (!ctx) throw new Error("useShell must be used inside <ShellProvider>")
  return ctx
}

const STORE_EVENT = "spark-store"

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb)
  window.addEventListener(STORE_EVENT, cb)
  return () => {
    window.removeEventListener("storage", cb)
    window.removeEventListener(STORE_EVENT, cb)
  }
}

/** A number kept between visits, in localStorage. The server and first paint use the fallback. */
export function useStoredNumber(key: string, fallback: number) {
  const value = React.useSyncExternalStore(
    subscribe,
    () => Number(window.localStorage.getItem(key)) || fallback,
    () => fallback
  )
  const set = React.useCallback(
    (v: number) => {
      window.localStorage.setItem(key, String(Math.round(v)))
      window.dispatchEvent(new Event(STORE_EVENT))
    },
    [key]
  )
  return [value, set] as const
}

/** Whether the nav is open or collapsed to the rail (kept between visits), and the drawer. */
export function ShellProvider({ children }: { children: React.ReactNode }) {
  const [collapsedN, setCollapsedN] = useStoredNumber("spark.nav.collapsed", 0)
  const collapsed = collapsedN === 1
  const [drawerOpen, setDrawerOpen] = React.useState(false)

  const value: Shell = {
    collapsed,
    toggleCollapsed: () => setCollapsedN(collapsed ? 0 : 1),
    drawerOpen,
    setDrawerOpen,
  }

  return <ShellContext.Provider value={value}>{children}</ShellContext.Provider>
}

/**
 * A right pane's width: kept between visits, clamped so the conversation keeps CHAT_MIN.
 */
export function usePaneWidth(key: string, fallback: number) {
  const [width, setWidth] = useStoredNumber(key, fallback)
  const rowRef = React.useRef<HTMLDivElement>(null)
  const [rowWidth, setRowWidth] = React.useState(Infinity)

  React.useEffect(() => {
    const row = rowRef.current
    if (!row) return
    const ro = new ResizeObserver(([e]) => setRowWidth(e.contentRect.width))
    ro.observe(row)
    return () => ro.disconnect()
  }, [])

  const max = Math.max(PANE_MIN, rowWidth - CHAT_MIN)
  const resize = (w: number) => setWidth(Math.max(PANE_MIN, Math.min(max, w)))

  return { width, resize, reset: () => setWidth(fallback), rowRef, max }
}
