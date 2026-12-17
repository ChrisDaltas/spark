import { cn } from "cn"

// The parts every design system page is made of. One left edge for everything on a page: the
// title, each section title, each specimen frame and each table start on the same line. Frames are
// Spark's cards (12px, a hairline, the canvas color) on the gray page, so a specimen sits on the same
// ground it has in the product; table heads take the muted band, as Spark's tables do.

export function DsPage({ group, title, lede, children }: { group: string; title: string; lede?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-280 px-5 pt-8 pb-24 sm:px-10 sm:pt-12">
      <p className="type-label">{group}</p>
      <h1 className="mt-1.5 type-heading-xl">{title}</h1>
      {lede && <p className="mt-3 max-w-measure type-body text-muted-foreground">{lede}</p>}
      <div className="mt-10 grid gap-14">{children}</div>
    </div>
  )
}

export function DsSection({ id, title, note, children }: { id: string; title: string; note?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} data-ds-section={title} className="grid min-w-0 scroll-mt-20 gap-5 border-t pt-6">
      <div className="grid gap-1">
        <h2 className="type-heading-lg">{title}</h2>
        {note && <p className="max-w-measure type-body-sm text-muted-foreground">{note}</p>}
      </div>
      {children}
    </section>
  )
}

/** A framed example with a caption under it. `flush` drops the padding (for full-bleed parts). */
export function Specimen({
  title,
  note,
  flush = false,
  className,
  children,
}: {
  title?: string
  note?: React.ReactNode
  flush?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <figure data-ds-specimen={title} className="grid min-w-0 content-start gap-2">
      <div className={cn("min-w-0 rounded-lg border bg-card", !flush && "p-6", className)}>{children}</div>
      {(title || note) && (
        <figcaption className="type-label">
          {title && <span className="font-medium text-foreground">{title}</span>}
          {title && note && " · "}
          {note}
        </figcaption>
      )}
    </figure>
  )
}

/**
 * A state table: one row per variant, one column per state, every cell on the same grid so the
 * same state lines up down the page. Scrolls sideways on small screens instead of squeezing.
 */
export function States({
  title,
  cols,
  rows,
  first = 148,
  min = 760,
}: {
  title?: string
  cols: string[]
  rows: { label: string; note?: string; cells: React.ReactNode[] }[]
  /** Width of the label column. */
  first?: number
  min?: number
}) {
  const template = { gridTemplateColumns: `${first}px repeat(${cols.length}, minmax(0, 1fr))` }
  return (
    <figure data-ds-specimen={title} className="grid min-w-0 gap-2">
      <div className="overflow-x-auto rounded-lg border bg-card">
        <div className="divide-y" style={{ minWidth: min }}>
          <div className="grid bg-muted" style={template}>
            <span />
            {cols.map((c) => (
              <span key={c} className="flex h-9 items-center px-4 type-label">
                {c}
              </span>
            ))}
          </div>
          {rows.map((row) => (
            <div key={row.label} className="grid" style={template}>
              <div className="grid content-center px-4 py-4">
                <span className="type-body-sm font-medium">{row.label}</span>
                {row.note && <span className="type-label">{row.note}</span>}
              </div>
              {cols.map((c, i) => (
                <div key={c} className="flex min-h-18 min-w-0 items-center px-4 py-4">
                  {row.cells[i] ?? <span className="type-label">–</span>}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      {title && <figcaption className="type-label"><span className="font-medium text-foreground">{title}</span></figcaption>}
    </figure>
  )
}

/** The same content on the tool surface in light and in dark, side by side. */
export function Dual({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className="grid min-w-0 gap-4 lg:grid-cols-2">
      {(["light", "dark"] as const).map((theme) => (
        <div key={theme} data-surface="tool" data-theme={theme} className="min-w-0 rounded-lg border bg-card p-6 text-foreground">
          <p className="mb-4 type-label">{theme === "light" ? "Light" : "Dark"}</p>
          <div className={className}>{children}</div>
        </div>
      ))}
    </div>
  )
}

/** Name and value rows: measurements, rules, where a thing is used. */
export function Spec({ rows, first = 148 }: { rows: [string, React.ReactNode][]; first?: number }) {
  return (
    <dl className="divide-y rounded-lg border bg-card">
      {rows.map(([k, v]) => (
        <div key={k} className="grid gap-x-4 gap-y-0.5 px-4 py-2.5 sm:grid-cols-[var(--first)_1fr]" style={{ "--first": `${first - 16}px` } as React.CSSProperties}>
          <dt className="type-body-sm font-medium">{k}</dt>
          <dd className="type-body-sm text-muted-foreground">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Do and don't, as two short lists. */
export function Rules({ yes, no }: { yes: string[]; no: string[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {[
        { title: "Do", items: yes, bar: "bg-success" },
        { title: "Don't", items: no, bar: "bg-destructive" },
      ].map((col) => (
        <div key={col.title} className="overflow-hidden rounded-lg border bg-card">
          <div aria-hidden className={cn("h-1", col.bar)} />
          <div className="grid gap-2 p-4">
            <p className="type-heading-sm">{col.title}</p>
            <ul className="grid gap-1.5">
              {col.items.map((t) => (
                <li key={t} className="type-body-sm text-muted-foreground">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  )
}
