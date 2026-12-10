// Maya's workspace for the concept: her projects, pinned and recent questions, data sources,
// connections and API access. All scripted. Facts about the real product (buckets, the S3 API,
// the CLI, the MCP server, the plugin, curated datasets) follow docs.graphon.ai as of Dec 4, 2026;
// anything the docs don't describe is marked `concept`.

import type { FileKind } from "@/components/ui/file-chip"

// ── Side nav ────────────────────────────────────────────────────────────────

/** A project: one data source and the questions asked of it. Opens its workspace. */
export type Project = { id: string; name: string; slug: string; source: string }

export const projects: Project[] = [
  { id: "line-2", name: "Line 2 quality", slug: "bakery-line", source: "line-2-quality" },
  { id: "q3", name: "Q3 diligence", slug: "deal-room", source: "q3-diligence" },
  { id: "turbines", name: "Turbine service", slug: "wind-farm", source: "turbine-service" },
]

export type Chat = { slug: string; q: string }

export const pinned: Chat[] = [{ slug: "bakery-line", q: "Why is the bread coming out dry?" }]

export const recent: Chat[] = [
  { slug: "deal-room", q: "Does management’s margin guidance match our model?" },
  { slug: "wind-farm", q: "Which turbines showed gearbox vibration before failing?" },
  { slug: "customer-calls", q: "What do customers say about onboarding, and does the survey agree?" },
  { slug: "bakery-line", q: "Show me the damper reset step" },
]

// ── Data sources ────────────────────────────────────────────────────────────

/** A data source is a bucket: files Graphon stores and indexes so you can ask across them. */
export type DataSource = {
  id: string
  name: string
  files: number
  /** GB stored. */
  size: number
  mix: Partial<Record<FileKind, number>>
  from: string
  updated: string
  /** Indexed, or still indexing with a percentage. */
  status: { state: "indexed" } | { state: "indexing"; pct: number }
}

export const dataSources: DataSource[] = [
  {
    id: "line-2-quality",
    name: "Line 2 quality",
    files: 38,
    size: 12.4,
    mix: { pdf: 6, video: 9, data: 17, text: 6 },
    from: "Google Drive",
    updated: "Dec 8",
    status: { state: "indexed" },
  },
  {
    id: "q3-diligence",
    name: "Q3 diligence",
    files: 24,
    size: 4.1,
    mix: { audio: 4, pdf: 11, data: 6, text: 3 },
    from: "Uploaded",
    updated: "Dec 6",
    status: { state: "indexed" },
  },
  {
    id: "turbine-service",
    name: "Turbine service",
    files: 112,
    size: 21.5,
    mix: { data: 41, video: 28, pdf: 9, audio: 31, text: 3 },
    from: "Amazon S3, with the CLI",
    updated: "Today",
    status: { state: "indexing", pct: 64 },
  },
]

/** Public data Graphon curates and keeps indexed. Counts toward none of your storage. */
export const curated = [
  { id: "us-case-law", name: "US case law", source: "CourtListener", license: "Public domain", documents: 412904 },
]

// ── Connections ─────────────────────────────────────────────────────────────

export type Connection = {
  id: string
  name: string
  blurb: string
  /** Two letters for the tile. No borrowed logos. */
  mark: string
  group: "storage" | "apps" | "web"
  /** Not described in Graphon's docs: shown as an idea to check with engineering. */
  concept?: boolean
  /** Connected for Maya: what it feeds. */
  connected?: string
}

export const connections: Connection[] = [
  { id: "s3", name: "Amazon S3", blurb: "Copy a bucket in with the CLI. Also R2, GCS and MinIO.", mark: "S3", group: "storage", connected: "Turbine service" },
  { id: "upload", name: "Upload from your computer", blurb: "Drag files or folders in. Up to 200 MB a file in one go, larger in parts.", mark: "UP", group: "storage" },
  { id: "s3api", name: "S3-compatible API", blurb: "Point any S3 tool at your workspace and write files straight in.", mark: "API", group: "storage" },
  { id: "gdrive", name: "Google Drive", blurb: "Keep a folder in sync. New files are indexed as they land.", mark: "GD", group: "apps", concept: true, connected: "Line 2 quality" },
  { id: "dropbox", name: "Dropbox", blurb: "Keep a folder in sync.", mark: "DB", group: "apps", concept: true },
  { id: "onedrive", name: "OneDrive and SharePoint", blurb: "Sites, libraries and folders.", mark: "OD", group: "apps", concept: true },
  { id: "box", name: "Box", blurb: "Folders you choose, with their permissions.", mark: "BX", group: "apps", concept: true },
  { id: "zoom", name: "Zoom recordings", blurb: "Meetings and their transcripts, as they finish.", mark: "ZM", group: "apps", concept: true },
  { id: "youtube", name: "YouTube channel", blurb: "Paste a channel. Spark builds a dataset from its videos.", mark: "YT", group: "web", concept: true },
  { id: "website", name: "Website", blurb: "Paste a site. Spark reads its pages and PDFs.", mark: "WW", group: "web", concept: true },
]

// ── Personal sources ─────────────────────────────────────────────────────────────

export type SourceKind = "photos" | "health" | "watch" | "ring" | "water" | "food" | "rides" | "mail" | "sheets"

/**
 * A personal source someone can connect: their photo library, their health data, their rides.
 * Named for the thing in a person's life, not for one company's app (Chris, Dec 10, 2026): it is
 * "Photo Library" on whatever device they use, and "Health", where Apple Health is one option.
 * These are the consumer product (decided Dec 9, 2026): connecting one is free and needs no
 * account, and it then gets its own place in the left nav, where you prompt it.
 * Names only, no borrowed logos. All concept: see "Questions for engineering" on /notes.
 */
export type Source = {
  id: string
  name: string
  kind: SourceKind
  /** For "Ask your photo library". */
  noun: string
  /** What connecting it lets you do. */
  what: string
  /** What you can bring in to try it, with no account. */
  tryLimit: string
  /**
   * Where it can come from: the device or service you pick while connecting. The source is the
   * kind of thing ("Photo Library", "Health"); Apple Health is one place a person's health data lives.
   */
  from?: string[]
  /** Photo libraries: the albums to pick one from. */
  albums?: { name: string; items: number }[]
  /** The sample that plays this source's part in the concept. */
  sample?: string
  /**
   * Its numbers are in `src/lib/metrics.ts`, so connecting it builds a project with a dashboard,
   * alerts and a data table (decided Dec 10, 2026). A source with neither this nor a sample is "Soon".
   */
  dashboard?: boolean
}

/** Can be connected in the concept: it has a sample to stand in for it, or numbers of its own. */
export const isReady = (s: Source) => !!s.sample || !!s.dashboard

const albums = [
  { name: "Favorites", items: 86 },
  { name: "Birthdays", items: 64 },
  { name: "Recents", items: 100 },
]
const photosWhat = "Find any moment across your photos and videos, then turn what it finds into an album or a video."
const healthWhat = "Ask across your sleep, workouts and heart rate, and get charts and summaries back."

export const sources: Source[] = [
  { id: "photos", name: "Photo Library", kind: "photos", noun: "photo library", what: photosWhat, tryLimit: "One album, up to 100 photos and videos", from: ["iPhone or iPad", "Android phone", "Mac", "Windows PC", "Google Photos"], albums, sample: "photo-library" },
  { id: "health", name: "Health", kind: "health", noun: "health data", what: healthWhat, tryLimit: "Your health export, up to 5 GB", from: ["Apple Health", "Google Health", "Samsung Health"], sample: "apple-health", dashboard: true },
  // Devices and apps that keep one kind of number each (decided Dec 10, 2026): what a combined dashboard pulls together.
  { id: "watch", name: "Watch", kind: "watch", noun: "watch data", what: "Ask across your workouts, steps and the calories you burn, hour by hour.", tryLimit: "Your last 90 days of activity", from: ["Apple Watch", "Fitbit", "Pixel Watch", "Whoop"], dashboard: true },
  { id: "ring", name: "Ring", kind: "ring", noun: "ring data", what: "Ask across your heart rate, HRV, sleep and readiness.", tryLimit: "Your last 90 days of readings", from: ["Oura", "Ultrahuman", "Galaxy Ring"], dashboard: true },
  { id: "water", name: "Water", kind: "water", noun: "water intake", what: "See how much you drink, when, and what changes on the days you drink more.", tryLimit: "Your last 90 days of sips", from: ["HidrateSpark bottle", "WaterMinder", "LARQ bottle"], dashboard: true },
  { id: "food", name: "Food log", kind: "food", noun: "food log", what: "Ask across every meal you've logged: calories, protein, and what you eat when.", tryLimit: "Your last 90 days of meals", from: ["Cal AI", "MyFitnessPal", "Lose It!", "Cronometer"], dashboard: true },
  { id: "garmin", name: "Garmin", kind: "watch", noun: "Garmin data", what: "Ask across your activities, rounds and shot tracking, and get charts and tables back.", tryLimit: "Your activities and rounds, up to 5 GB", sample: "garmin" },
  { id: "strava", name: "Strava", kind: "rides", noun: "Strava data", what: "Ask across every ride and run, your segments and your photos.", tryLimit: "Your activities, up to 5 GB", sample: "strava" },
  { id: "email", name: "Email", kind: "mail", noun: "email", what: "Find anything across years of email and its attachments.", tryLimit: "One folder, up to 1,000 messages", from: ["Gmail", "Outlook", "iCloud Mail"] },
  { id: "spreadsheets", name: "Spreadsheets", kind: "sheets", noun: "spreadsheets", what: "Ask across all your spreadsheets at once.", tryLimit: "Up to 10 spreadsheets", from: ["Google Sheets", "Excel", "Numbers"] },
]

export const getSource = (id: string) => sources.find((s) => s.id === id)

/** The button and dialog title: "Connect your photo library", or "Connect Garmin" for a named service. */
export const connectLabel = (s: Source) => (s.from ? `Connect your ${s.noun}` : `Connect ${s.name}`)

export const apiKeys = [
  { name: "Default", last4: "3f9a", created: "Nov 14", lastUsed: "Today", role: "Editor" },
  { name: "Notebook", last4: "c21e", created: "Dec 2", lastUsed: "Dec 6", role: "Viewer" },
]

export const apis = [
  { name: "Storage", what: "Buckets and objects, plus an S3-compatible endpoint.", href: "https://docs.graphon.ai/api/s3" },
  { name: "Search", what: "Rank the files or passages that match a text. Returns in milliseconds.", href: "https://docs.graphon.ai/guides/search" },
  { name: "Answer", what: "One written answer, every claim marked with its source.", href: "https://docs.graphon.ai/guides/answer" },
  { name: "Research", what: "Works on its own for minutes and returns a cited report.", href: "https://docs.graphon.ai/guides/research" },
]

export const agentSetups = [
  { name: "Claude Code, Codex, Cursor", what: "The Graphon plugin: the MCP server, the CLI and Graphon skills in one install.", href: "https://docs.graphon.ai/plugin", plan: "Free" },
  { name: "MCP server", what: "One remote server for any MCP client. Sign in with OAuth, or send an API key.", line: "https://api.graphon.ai/mcp", href: "https://docs.graphon.ai/mcp", plan: "Personal" },
  { name: "CLI", what: "Upload, sync, search and ask from a terminal.", line: "curl -fsSL https://get.graphon.ai/install.sh | sh", href: "https://docs.graphon.ai/cli", plan: "Free" },
]

// ── The home's right panel ───────────────────────────────────────────────────

/**
 * Things people made with Spark, for "Made with Spark" (scripted for the concept). Videos cut from
 * the moments a search found. Placeholders until real walkthrough videos replace them.
 */
export const madeWithSpark: { title: string; by: string; length: string; thumb: string; slug: string }[] = [
  { title: "Birthday candles, 2019 to 2026", by: "@nora.and.theo", length: "0:58", thumb: "/examples/moments/candles-4.jpg", slug: "photo-library" },
  { title: "The arm repair in 90 seconds", by: "@orbitnotes", length: "1:30", thumb: "/examples/nasa-spacewalk.jpg", slug: "nasa-spacewalk" },
  { title: "Every pricing take, two minutes", by: "@lowfreq", length: "2:04", thumb: "/examples/podcast-archive.jpg", slug: "podcast-archive" },
  { title: "#22 after first contact, all season", by: "@filmroom", length: "3:12", thumb: "/examples/game-film.jpg", slug: "game-film" },
]
