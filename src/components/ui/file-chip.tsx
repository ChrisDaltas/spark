import * as React from "react"
import { cn } from "cn"

export type FileKind = "video" | "audio" | "pdf" | "text" | "data"

const toneVar: Record<FileKind, string> = {
  video: "var(--tone-video)",
  audio: "var(--tone-audio)",
  pdf: "var(--tone-pdf)",
  text: "var(--tone-text)",
  data: "var(--tone-data)",
}

/** Citation / file chip: mono label with a square in the file type's tone. */
function FileChip({
  kind,
  children,
  className,
  ...props
}: React.ComponentProps<"span"> & { kind: FileKind }) {
  return (
    <span
      data-slot="file-chip"
      data-kind={kind}
      className={cn(
        "inline-flex items-center gap-2 border border-border bg-transparent px-2 py-1 font-mono text-[length:var(--text-label)] leading-none tracking-mono text-foreground",
        className
      )}
      {...props}
    >
      <i aria-hidden className="size-2 shrink-0" style={{ background: toneVar[kind] }} />
      {children}
    </span>
  )
}

export { FileChip }
