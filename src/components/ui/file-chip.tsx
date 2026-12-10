import * as React from "react"
import { cn } from "cn"

export type FileKind = "video" | "photo" | "audio" | "pdf" | "text" | "data"

const toneVar: Record<FileKind, string> = {
  video: "var(--tone-video)",
  photo: "var(--tone-photo)",
  audio: "var(--tone-audio)",
  pdf: "var(--tone-pdf)",
  text: "var(--tone-text)",
  data: "var(--tone-data)",
}

/** Citation / file chip: small label with a square in the file type's tone. */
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
        "inline-flex items-center gap-2 rounded-sm border border-border bg-transparent px-2 py-1 text-[length:var(--text-label)] leading-none text-foreground",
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
