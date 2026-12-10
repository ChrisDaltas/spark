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

/**
 * The kinds of data you can connect, as buttons over the home's prompt box. Each lists where that
 * kind usually lives. Names only, no borrowed logos; all concept apart from uploading.
 */
export type ConnectKind = {
  id: "photos" | "videos" | "health" | "sheets" | "docs" | "assets"
  label: string
  /** Menu title: "Connect a video library". */
  title: string
  sources: string[]
  upload: string
  /** What connecting it lets you do, for the connect dialog. */
  what: string
}

export const connectKinds: ConnectKind[] = [
  { id: "photos", label: "Photos", title: "Connect a photo library", sources: ["Google Photos", "iCloud Photos", "Adobe Lightroom"], upload: "Upload photos", what: "Find any moment across your photos and videos, then turn what it finds into an album or a video." },
  { id: "videos", label: "Videos", title: "Connect a video library", sources: ["YouTube channel", "Vimeo", "Frame.io", "Zoom recordings"], upload: "Upload videos", what: "Search inside every video for what's said and what's shown, then cut the moments together." },
  { id: "health", label: "Health", title: "Connect health and fitness data", sources: ["Apple Health", "Garmin Connect", "Strava", "Golf shot tracker (CSV export)"], upload: "Upload CSV exports", what: "Ask across your sleep, workouts, rounds and rides, and get charts and summaries back." },
  { id: "sheets", label: "Sheets", title: "Connect spreadsheets", sources: ["Google Sheets", "Excel on OneDrive", "Airtable"], upload: "Upload spreadsheets", what: "Ask across all your spreadsheets at once and get tables and charts back." },
  { id: "docs", label: "Docs", title: "Connect documents", sources: ["Google Drive", "Dropbox", "SharePoint", "Notion"], upload: "Upload PDFs and docs", what: "Search and ask across every document, with the page each result came from." },
  { id: "assets", label: "Assets", title: "Connect an asset library", sources: ["Bynder", "Adobe Experience Manager", "Box"], upload: "Upload assets", what: "Find the right asset by what's in it, not by its file name." },
]

// ── API ─────────────────────────────────────────────────────────────────────

/** A key as the app lists it: never the secret, only its last four characters. */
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

/** Maya's personal connections, for the Personal tab. `items` when connected; otherwise not yet. */
export const personalConnections: { kind: ConnectKind["id"]; name: string; items?: string }[] = [
  { kind: "photos", name: "iCloud Photos", items: "8,412 items" },
  { kind: "videos", name: "YouTube channel", items: "214 videos" },
  { kind: "docs", name: "Google Drive", items: "38 files" },
  { kind: "health", name: "Apple Health" },
  { kind: "health", name: "Garmin Connect" },
  { kind: "sheets", name: "Google Sheets" },
]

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
