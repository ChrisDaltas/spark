"use client"

// Which personal sources are connected (mock: kept in this browser only, never sent anywhere).
// A visitor can connect without an account, so this can't live on one.

import * as React from "react"

/** `from` is the device or service picked while connecting ("Apple Health", "Mac"). */
export type Connected = { id: string; from?: string; album?: string; items?: number }

const KEY = "spark.connected"
const EVENT = "spark-store"

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb)
  window.addEventListener(EVENT, cb)
  return () => {
    window.removeEventListener("storage", cb)
    window.removeEventListener(EVENT, cb)
  }
}

const parse = (raw: string | null): Connected[] => {
  try {
    const v = raw ? JSON.parse(raw) : []
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}
const read = () => parse(window.localStorage.getItem(KEY))
function write(list: Connected[]) {
  window.localStorage.setItem(KEY, JSON.stringify(list))
  window.dispatchEvent(new Event(EVENT))
}

/** The connected sources, oldest first. `null` until the browser has been read (server, first paint). */
export function useConnected(): Connected[] | null {
  const raw = React.useSyncExternalStore(
    subscribe,
    () => window.localStorage.getItem(KEY) ?? "",
    () => null
  )
  return React.useMemo(() => (raw === null ? null : parse(raw)), [raw])
}

export const connect = (c: Connected) => write([...read().filter((x) => x.id !== c.id), c])
export const disconnect = (id: string) => write(read().filter((x) => x.id !== id))
