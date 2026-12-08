import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "cn"
import { FileChip, type FileKind } from "@/components/ui/file-chip"
import Image from "next/image"
import { coverSrc, type Example } from "@/lib/spark-examples"

const kinds: FileKind[] = ["video", "audio", "pdf", "text", "data"]
const toneVar: Record<FileKind, string> = {
  video: "var(--tone-video)",
  audio: "var(--tone-audio)",
  pdf: "var(--tone-pdf)",
  text: "var(--tone-text)",
  data: "var(--tone-data)",
}

/**
 * The dataset's file mix as one thin bar: a segment per file type, sized by its share of the files,
 * in the file-type tones. Sits under the cover so the card still says what the dataset is made of.
 */
export function FileMixBar({ mix, className }: { mix: Example["mix"]; className?: string }) {
  const total = kinds.reduce((n, k) => n + (mix[k] ?? 0), 0) || 1
  return (
    <div aria-hidden className={cn("flex h-1.5 gap-px bg-card", className)}>
      {kinds
        .filter((k) => mix[k])
        .map((k) => (
          <i key={k} style={{ flexGrow: (mix[k] ?? 0) / total, background: toneVar[k] }} />
        ))}
    </div>
  )
}

/**
 * A community example: the dataset, its first question, and who shared it.
 * `compact` (in the right pane) drops the file-type chips (the file-mix bar already shows the mix) and
 * shortens the footer so it stays on one line in the narrow pane.
 */
export function ExampleCard({ example, compact = false, className }: { example: Example; compact?: boolean; className?: string }) {
  return (
    <Link
      href={`/spark/${example.slug}`}
      data-slot="example-card"
      className={cn("group flex flex-col overflow-hidden rounded-lg border bg-card hover:border-edge", className)}
    >
      <div className="relative aspect-[16/9] overflow-hidden border-b bg-muted">
        <Image
          src={coverSrc(example.slug)}
          alt=""
          fill
          sizes="(min-width: 1280px) 360px, (min-width: 768px) 45vw, 100vw"
          className="scale-[1.02] object-cover"
        />
      </div>
      <FileMixBar mix={example.mix} className="border-b" />
      <div className="flex flex-1 flex-col px-5 pt-4 pb-4">
        <p className="flex items-baseline justify-between gap-3">
          <span className="shrink-0 type-key">{example.category}</span>
          <span className="min-w-0 truncate type-label">{example.by}</span>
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
          <span className="type-label">
            <span className="text-foreground">{compact ? `${example.credits} credits` : `Made with ${example.credits} credits`}</span>
            {!compact && ` · ${example.fileCount} files`}
          </span>
          <span className="grid justify-items-end">
            <span className="type-label whitespace-nowrap [grid-area:1/1] group-hover:opacity-0 group-focus-visible:opacity-0">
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
