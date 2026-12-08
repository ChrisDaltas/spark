import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "cn"
import { FileChip, type FileKind } from "@/components/ui/file-chip"
import { MOSAIC_COLS, mosaicCells } from "@/lib/mosaic"
import type { Example } from "@/lib/spark-examples"

const kinds: FileKind[] = ["video", "audio", "pdf", "text", "data"]
const toneVar: Record<FileKind, string> = {
  video: "var(--tone-video)",
  audio: "var(--tone-audio)",
  pdf: "var(--tone-pdf)",
  text: "var(--tone-text)",
  data: "var(--tone-data)",
}

export function FileMosaic({ mix, seed, className }: { mix: Example["mix"]; seed: string; className?: string }) {
  const cells = mosaicCells(mix, seed)
  return (
    <div
      aria-hidden
      className={cn("grid gap-px bg-background", className)}
      style={{ gridTemplateColumns: `repeat(${MOSAIC_COLS}, minmax(0, 1fr))` }}
    >
      {cells.map((k, i) => (
        <i key={i} className="aspect-square" style={{ background: toneVar[k] }} />
      ))}
    </div>
  )
}

/**
 * A community example: the dataset, its first question, and who shared it.
 * `compact` (in the right pane) drops the file-type chips (the mosaic already shows the mix) and
 * shortens the footer so it stays on one line in the narrow pane.
 */
export function ExampleCard({ example, compact = false, className }: { example: Example; compact?: boolean; className?: string }) {
  return (
    <Link
      href={`/spark/${example.slug}`}
      data-slot="example-card"
      className={cn("group flex flex-col border bg-card hover:border-foreground", className)}
    >
      <FileMosaic mix={example.mix} seed={example.slug} className="border-b" />
      <div className="flex flex-1 flex-col px-5 pt-4 pb-4">
        <p className="flex items-baseline justify-between gap-3">
          <span className="shrink-0 key-mono">{example.category}</span>
          <span className="min-w-0 truncate label-mono">{example.by}</span>
        </p>
        <h3 className="mt-2 type-heading-md">{example.title}</h3>
        <p className="mt-1.5 type-body-sm text-muted-foreground">“{example.primary.q}”</p>
        <div className={cn("mt-4 flex flex-wrap gap-1.5", compact && "hidden")}>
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
            <span className="text-foreground">{compact ? `${example.credits} credits` : `Made with ${example.credits} credits`}</span>
            {!compact && ` · ${example.fileCount} files`}
          </span>
          <span className="grid justify-items-end">
            <span className="label-mono whitespace-nowrap [grid-area:1/1] group-hover:opacity-0 group-focus-visible:opacity-0">
              {example.opens.toLocaleString("en-US")} opens
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium opacity-0 [grid-area:1/1] group-hover:opacity-100 group-focus-visible:opacity-100">
              Open <ArrowRight className="size-3.5" strokeWidth={1.5} />
            </span>
          </span>
        </p>
        </div>
      </div>
    </Link>
  )
}
