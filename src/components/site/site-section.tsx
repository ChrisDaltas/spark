import { cn } from "cn"

/**
 * Marketing section rhythm from DESIGN.md §4: a 1px ink rule on top,
 * a 240px label column and a content column on wide screens.
 * `wide` stacks the label above so the content gets the full wrap (plan cards).
 */
export function SiteSection({
  id,
  label,
  aside,
  wide = false,
  className,
  children,
}: {
  id: string
  label: string
  /** Extra content under the label: a tag, a short note. */
  aside?: React.ReactNode
  wide?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 border-t border-foreground">
      <div className={cn("wrap grid gap-8 pt-8 pb-24", !wide && "md:grid-cols-[240px_1fr]", className)}>
        <div className="grid content-start justify-items-start gap-3">
          <p className="label-mono">{label}</p>
          {aside}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}

/** Section headline. Display scale: marketing pages only. */
export function SiteSectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={`${id}-title`} className="type-display-lg">
      {children}
    </h2>
  )
}
