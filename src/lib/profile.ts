"use client"

// What a new account told us during sign-up (mock: kept in this browser only, never sent anywhere).
// Home uses it to greet the person and put sample data from their field first.

import * as React from "react"
import type { ExampleCategory } from "@/lib/spark-examples"
import type { PlanId } from "@/lib/plans"

export type Profile = {
  fields: string[]
  uses: string[]
  other?: string
  sources: string[]
  plan: PlanId
}

const KEY = "spark.profile"
const EVENT = "spark-profile"

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange)
  window.addEventListener(EVENT, onChange)
  return () => {
    window.removeEventListener("storage", onChange)
    window.removeEventListener(EVENT, onChange)
  }
}

// useSyncExternalStore needs a stable snapshot: keep the raw string, parse in a memo.
const readRaw = () => (typeof localStorage === "undefined" ? null : localStorage.getItem(KEY))

export function useProfile(): Profile | null {
  const raw = React.useSyncExternalStore(subscribe, readRaw, () => null)
  return React.useMemo(() => {
    if (!raw) return null
    try {
      return JSON.parse(raw) as Profile
    } catch {
      return null
    }
  }, [raw])
}

export function saveProfile(p: Profile) {
  localStorage.setItem(KEY, JSON.stringify(p))
  window.dispatchEvent(new Event(EVENT))
}

// ── The questions ──────────────────────────────────────────────────────────────

/** Q1: fields. `category` ties an answer to the sample data shown first on Home. */
export const fieldOptions: { id: string; label: string; category?: ExampleCategory }[] = [
  { id: "personal", label: "My own photos and videos", category: "Personal" },
  { id: "operations", label: "Operations and manufacturing", category: "Operations" },
  { id: "finance", label: "Finance and investing", category: "Finance" },
  { id: "research", label: "Research and science", category: "Research" },
  { id: "media", label: "Media and entertainment", category: "Media" },
  { id: "sports", label: "Sports", category: "Sports" },
  { id: "education", label: "Teaching and learning", category: "Learning" },
  { id: "legal", label: "Legal" },
  { id: "health", label: "Healthcare" },
  { id: "engineering", label: "Software engineering" },
  { id: "support", label: "Sales and support", category: "Research" },
  { id: "student", label: "Student", category: "Learning" },
  { id: "other", label: "Something else" },
]

/** Q2: what they want Spark to do. */
export const useOptions: { id: string; title: string; description: string }[] = [
  { id: "ask", title: "Ask questions across my files", description: "One answer from video, PDFs and spreadsheets, with sources." },
  { id: "find", title: "Find the exact moment", description: "Jump to the clip, page or row that matters." },
  { id: "check", title: "Check one source against another", description: "Does the call match the model? Does the log match the manual?" },
  { id: "research", title: "Write research reports", description: "Long answers that read everything first." },
  { id: "team", title: "Share a workspace with my team", description: "Everyone asks the same files, with roles." },
  { id: "build", title: "Build on it", description: "The API, the MCP server and the CLI, for your own apps and agents." },
]

/** Q3: where files live today. Two-letter tiles, as on Connections: no borrowed logos. */
export const sourceOptions: { id: string; label: string; mark: string }[] = [
  { id: "computer", label: "My computer", mark: "UP" },
  { id: "gdrive", label: "Google Drive", mark: "GD" },
  { id: "dropbox", label: "Dropbox", mark: "DB" },
  { id: "onedrive", label: "OneDrive", mark: "OD" },
  { id: "box", label: "Box", mark: "BX" },
  { id: "s3", label: "Amazon S3", mark: "S3" },
  { id: "zoom", label: "Zoom recordings", mark: "ZM" },
  { id: "youtube", label: "YouTube", mark: "YT" },
  { id: "web", label: "Websites", mark: "WW" },
]

/** The sample-data fields to show first, in the order they were picked. */
export function preferredCategories(p: Profile | null): ExampleCategory[] {
  if (!p) return []
  const out: ExampleCategory[] = []
  for (const id of p.fields) {
    const c = fieldOptions.find((f) => f.id === id)?.category
    if (c && !out.includes(c)) out.push(c)
  }
  return out
}

/** The plan to suggest, and why, from the answers. Only what the person told us; no tracking. */
export function suggestPlan(uses: string[]): { plan: PlanId; reason: string } {
  if (uses.includes("team"))
    return { plan: "team", reason: "You want to share a workspace: Team is 10 people on 25,000 credits a month, with roles." }
  if (uses.includes("build"))
    return { plan: "personal", reason: "You want to build on it: the MCP server for coding agents starts on Personal." }
  if (uses.includes("research"))
    return { plan: "personal", reason: "Research reports read a lot: Personal's 500 credits a month give them room." }
  return { plan: "free", reason: "Free is enough to find out: 100 credits a month, about 100 answers. Upgrade when you need more." }
}
