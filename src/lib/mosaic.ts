// The file mosaic: a dataset drawn as its file mix, one square per share of the files.
// Used by the example cards in the app and, as a table, in emails.

import type { FileKind } from "@/components/ui/file-chip"
import type { Example } from "@/lib/spark-examples"

const kinds: FileKind[] = ["video", "audio", "pdf", "text", "data"]

export const MOSAIC_COLS = 16
const ROWS = 5

/** Deterministic shuffle, so a dataset always draws the same picture. */
function seeded(seed: string) {
  let h = 2166136261
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619)
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507)
    h = Math.imul(h ^ (h >>> 13), 3266489909)
    return ((h ^= h >>> 16) >>> 0) / 4294967296
  }
}

/**
 * A dataset drawn as its file mix: one square per share of the files, in the file-type tones.
 * Stands in for a thumbnail without borrowing anyone's imagery. Emails draw the same cells as a table.
 */
export function mosaicCells(mix: Example["mix"], seed: string, cols = MOSAIC_COLS, rows = ROWS): FileKind[] {
  const size = cols * rows
  const total = kinds.reduce((n, k) => n + (mix[k] ?? 0), 0) || 1
  const cells: FileKind[] = []
  for (const k of kinds) {
    const n = Math.round(((mix[k] ?? 0) / total) * size)
    for (let i = 0; i < n; i++) cells.push(k)
  }
  while (cells.length < size) cells.push(cells[cells.length - 1] ?? "text")
  cells.length = size
  const rand = seeded(seed)
  for (let i = cells.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[cells[i], cells[j]] = [cells[j], cells[i]]
  }
  return cells
}

