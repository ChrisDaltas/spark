"use client"

import * as React from "react"

// Layout limits for the app shell. From 1024 up the nav opens to full width (or collapses to the
// rail); from 640 to 1023 it is always the rail, and opens over the page as a drawer; phones get the
// drawer from the menu button and a Chat / Sources switch.
export const NAV_DEFAULT = 240
export const NAV_MIN = 200
export const NAV_MAX = 520
/** The collapsed nav: an icon rail. */
export const NAV_RAIL = 56
/** Drag the nav narrower than this and it collapses to the rail; drag the rail past it to open. */
const NAV_SNAP = 140
/** The conversation never gets narrower than this. The nav goes over it instead. */
export const CHAT_MIN = 480
export const PANE_MIN = 320

type Shell = {
  collapsed: boolean
  toggleCollapsed: () => void
  /** The width the person chose. */
  navWidth: number
  /** What the nav takes up in the layout: never more than leaves the page CHAT_MIN (plus its pane). */
  flowWidth: number
  /** What the nav draws at. Wider than flowWidth means it sits over the page. */
  shownWidth: number
  overlapping: boolean
  dragging: boolean
  setDragging: (d: boolean) => void
  resizeNav: (w: number) => void
  resetNav: () => void
  /** Pages with a right pane tell the shell how wide it is, so the nav knows when to go over. */
  setReserve: (px: number) => void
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

/**
 * The nav's width, collapse and overlap. The nav pushes the page until the conversation is at
 * CHAT_MIN; wider than that it goes over the page. Click or tab into the page while it's over it and
 * the nav steps back to the width that fits; click or tab back into the nav and it returns to the
 * width you chose.
 */
export function ShellProvider({ children }: { children: React.ReactNode }) {
  const [navWidth, setNavWidth] = useStoredNumber("spark.nav.width", NAV_DEFAULT)
  const [collapsedN, setCollapsedN] = useStoredNumber("spark.nav.collapsed", 0)
  const collapsed = collapsedN === 1
  const [reserve, setReserve] = React.useState(0)
  const [vw, setVw] = React.useState(Infinity)
  const [yielded, setYielded] = React.useState(false)
  const [dragging, setDragging] = React.useState(false)
  const [drawerOpen, setDrawerOpen] = React.useState(false)

  React.useEffect(() => {
    const read = () => setVw(window.innerWidth)
    read()
    window.addEventListener("resize", read)
    return () => window.removeEventListener("resize", read)
  }, [])

  const flowWidth = collapsed ? NAV_RAIL : Math.max(NAV_MIN, Math.min(navWidth, vw - CHAT_MIN - reserve))
  const overlapping = !collapsed && navWidth > flowWidth
  const shownWidth = collapsed ? NAV_RAIL : overlapping && yielded ? flowWidth : navWidth

  // Into the page: step back. Into the nav: come back out. Pointer and keyboard alike.
  React.useEffect(() => {
    function onEnter(e: Event) {
      const t = e.target as Element | null
      if (!t?.closest) return
      if (t.closest("[data-shell-nav]")) setYielded(false)
      else if (t.closest("[data-shell-page]")) setYielded(true)
    }
    document.addEventListener("pointerdown", onEnter, true)
    document.addEventListener("focusin", onEnter, true)
    return () => {
      document.removeEventListener("pointerdown", onEnter, true)
      document.removeEventListener("focusin", onEnter, true)
    }
  }, [])

  const value: Shell = {
    collapsed,
    toggleCollapsed: () => setCollapsedN(collapsed ? 0 : 1),
    navWidth,
    flowWidth,
    shownWidth,
    overlapping,
    dragging,
    setDragging,
    resizeNav: (w) => {
      setYielded(false)
      if (collapsed) {
        if (w > NAV_SNAP) {
          setCollapsedN(0)
          setNavWidth(Math.max(NAV_MIN, Math.min(NAV_MAX, w)))
        }
        return
      }
      if (w < NAV_SNAP) {
        setCollapsedN(1)
        return
      }
      setNavWidth(Math.max(NAV_MIN, Math.min(NAV_MAX, w)))
    },
    resetNav: () => {
      setCollapsedN(0)
      setNavWidth(NAV_DEFAULT)
    },
    setReserve,
    drawerOpen,
    setDrawerOpen,
  }

  return <ShellContext.Provider value={value}>{children}</ShellContext.Provider>
}

/**
 * A right pane's width: kept between visits, clamped so the conversation keeps CHAT_MIN, and
 * reported to the shell while the pane is open.
 */
export function usePaneWidth(key: string, fallback: number, open: boolean) {
  const [width, setWidth] = useStoredNumber(key, fallback)
  const { setReserve } = useShell()
  const rowRef = React.useRef<HTMLDivElement>(null)
  const [rowWidth, setRowWidth] = React.useState(Infinity)

  React.useEffect(() => {
    setReserve(open ? width : 0)
    return () => setReserve(0)
  }, [open, width, setReserve])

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
