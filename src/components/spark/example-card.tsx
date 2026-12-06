import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "cn"
import { FileChip, type FileKind } from "@/components/ui/file-chip"
import type { Example } from "@/lib/spark-examples"

const kinds: FileKind[] = ["video", "audio", "pdf", "text", "data"]
const toneVar: Record<FileKind, string> = {
  video: "var(--tone-video)",
  audio: "var(--tone-audio)",
  pdf: "var(--tone-pdf)",
  text: "var(--tone-text)",
  data: "var(--tone-data)",
}

const COLS = 16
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
 * Stands in for a thumbnail without borrowing anyone's imagery.
 */
export function FileMosaic({ mix, seed, className }: { mix: Example["mix"]; seed: string; className?: string }) {
  const total = kinds.reduce((n, k) => n + (mix[k] ?? 0), 0) || 1
  const cells: FileKind[] = []
  for (const k of kinds) {
    const n = Math.round(((mix[k] ?? 0) / total) * COLS * ROWS)
    for (let i = 0; i < n; i++) cells.push(k)
  }
  while (cells.length < COLS * ROWS) cells.push(cells[cells.length - 1] ?? "text")
  cells.length = COLS * ROWS
  const rand = seeded(seed)
  for (let i = cells.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[cells[i], cells[j]] = [cells[j], cells[i]]
  }
  return (
    <div
      aria-hidden
      className={cn("grid gap-px bg-background", className)}
      style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
    >
      {cells.map((k, i) => (
        <i key={i} className="aspect-square" style={{ background: toneVar[k] }} />
      ))}
    </div>
  )
}

/** A community example on the Spark home: the dataset, its first question, and who shared it. */
export function ExampleCard({ example, className }: { example: Example; className?: string }) {
  return (
    <Link
      href={`/spark/${example.slug}`}
      data-slot="example-card"
      className={cn("group flex flex-col border bg-card hover:border-foreground", className)}
    >
      <FileMosaic mix={example.mix} seed={example.slug} className="border-b" />
      <div className="flex flex-1 flex-col px-5 pt-4 pb-4">
        <p className="flex items-baseline justify-between gap-3">
          <span className="key-mono">{example.category}</span>
          <span className="label-mono">{example.by}</span>
        </p>
        <h3 className="mt-2 type-heading-md">{example.title}</h3>
        <p className="mt-1.5 type-body-sm text-muted-foreground">“{example.primary.q}”</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {kinds
            .filter((k) => example.mix[k])
            .map((k) => (
              <FileChip key={k} kind={k}>
                {k}
              </FileChip>
            ))}
        </div>
        <div className="mt-auto pt-4">
        <p className="flex items-center justify-between gap-3 border-t pt-3">
          <span className="label-mono">
            {example.fileCount} files · {example.opens.toLocaleString("en-US")} opens
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
            Open <ArrowRight className="size-3.5" strokeWidth={1.5} />
          </span>
        </p>
        </div>
      </div>
    </Link>
  )
}
