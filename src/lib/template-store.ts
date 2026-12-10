"use client"

// What a visitor has done with templates (mock: kept in this browser only, never sent anywhere).
// Two things: the sources connected from a template that Spark's projects don't read yet (smart
// home, a bank), and the templates made yours. A visitor can do both without an account.

import * as React from "react"

/** A template made yours. `projectId` when it became a project; otherwise it lives on the template's page. */
export type Mine = { name: string; projectId?: string; built: boolean }
type Store = { feeds: Record<string, string>; mine: Record<string, Mine> }

const KEY = "spark.templates"
const EVENT = "spark-store"
const empty: Store = { feeds: {}, mine: {} }

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb)
  window.addEventListener(EVENT, cb)
  return () => {
    window.removeEventListener("storage", cb)
    window.removeEventListener(EVENT, cb)
  }
}

const parse = (raw: string | null): Store => {
  try {
    const v = raw ? JSON.parse(raw) : null
    return v && typeof v === "object" ? { feeds: v.feeds ?? {}, mine: v.mine ?? {} } : empty
  } catch {
    return empty
  }
}
const read = () => parse(window.localStorage.getItem(KEY))
function write(store: Store) {
  window.localStorage.setItem(KEY, JSON.stringify(store))
  window.dispatchEvent(new Event(EVENT))
}

/** `null` until the browser has been read (server, first paint). */
export function useTemplateStore(): Store | null {
  const raw = React.useSyncExternalStore(
    subscribe,
    () => window.localStorage.getItem(KEY) ?? "",
    () => null
  )
  return React.useMemo(() => (raw === null ? null : parse(raw)), [raw])
}

/** Connect a source from a template: which device or service it comes from. */
export const connectFeed = (id: string, from: string) => {
  const s = read()
  write({ ...s, feeds: { ...s.feeds, [id]: from } })
}

export const saveMine = (id: string, mine: Mine) => {
  const s = read()
  write({ ...s, mine: { ...s.mine, [id]: mine } })
}

/** Back to the sample. The sources stay connected. */
export const removeMine = (id: string) => {
  const s = read()
  const mine = { ...s.mine }
  delete mine[id]
  write({ ...s, mine })
}
