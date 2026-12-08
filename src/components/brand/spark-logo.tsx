import { cn } from "cn"

/**
 * The Spark mark: a four-point spark, ink on a small cyan-paint tile. Cyan is Graphon's "remembered"
 * color, so the product's mark carries the parent brand without its lockup. Concept: the real mark
 * is a founder decision.
 */
export function SparkMark({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("inline-flex size-7 shrink-0 items-center justify-center rounded-md border border-(--brand-edge) bg-paint", className)}>
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
        <path d="M12 1.5c.7 5.6 3.3 9.4 10.5 10.5-7.2 1.1-9.8 4.9-10.5 10.5C11.3 16.9 8.7 13.1 1.5 12 8.7 10.9 11.3 7.1 12 1.5Z" />
      </svg>
    </span>
  )
}

/**
 * Spark's logo: the mark, the word "Spark", and "by Graphon" after it. The product is Spark by
 * Graphon Labs, the way Claude is by Anthropic: the Graphon Labs lockup stays on the marketing site.
 * `by={false}` drops the endorsement where space is tight (phone top bar).
 */
export function SparkLogo({ by = true, className }: { by?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex min-w-0 items-center gap-2", className)}>
      <SparkMark />
      <span className="type-heading-sm leading-none">Spark</span>
      {by && <span className="truncate type-label leading-none">by Graphon</span>}
    </span>
  )
}
