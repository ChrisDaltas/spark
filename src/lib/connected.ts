"use client"

// Which personal sources are connected (mock: kept in this browser only, never sent anywhere).
// A visitor can connect without an account, so this can't live on one.

import * as React from "react"
import { getSource, isReady } from "@/lib/workspace"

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
  return React.useMemo(() => {
    if (raw === null) return null
    const stored = parse(raw)
    const extra = linked().filter((l) => !stored.some((c) => c.id === l.id))
    return extra.length ? [...stored, ...extra] : stored
  }, [raw])
}

/**
 * Sources a link asks to open as connected (`?connect=health,food`). A link from the cover page
 * or the plan has to land on a workspace with data in it, not on "Health isn't connected", in a
 * browser that has never seen the demo. The page shows them as connected straight away; opened
 * as a page of its own (not a preview frame), `keepLinked` also saves them, so the rest of the
 * product agrees once you click on.
 */
function linked(): Connected[] {
  const ids = new URLSearchParams(window.location.search).get("connect")?.split(",") ?? []
  return ids.flatMap((id) => {
    const source = getSource(id)
    return source && isReady(source) ? [{ id, from: source.from?.[0] }] : []
  })
}

/** Save what the link asked for. Not from inside a preview frame: a picture of a page shouldn't change the browser it is shown in. */
export function keepLinked() {
  if (window.self !== window.top) return
  const stored = read()
  const extra = linked().filter((l) => !stored.some((c) => c.id === l.id))
  if (extra.length) write([...stored, ...extra])
}

export const connect = (c: Connected) => write([...read().filter((x) => x.id !== c.id), c])
export const disconnect = (id: string) => write(read().filter((x) => x.id !== id))
