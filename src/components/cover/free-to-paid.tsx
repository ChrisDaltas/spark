import { Badge } from "@/components/ui/badge"
import { cn } from "cn"
import { dials, learn, moment, stages, type StageId } from "@/lib/free-path"

// How free becomes paid, drawn. Four panels read left to right as one line of credits over time:
// a few free tries, more for signing up, the same again every week, then a plan. The stretches at
// zero are where a person waits for the reset, and that wait is where the choice to pay is made.
// A plan resets every week too: it is the same clock with a higher limit, billed by the month.
//
// Each panel is its own small drawing on a shared scale (the height of 25 credits is the same in
// all of them), so the row reads as one chart on a wide screen and still works stacked on a phone.
// Paid credits are off that scale and say so with their number.

/** One run of credits being used: where it starts (x, and how tall), and where it reaches zero. */
type Run = { from: number; top: number; to: number }
/** `top` is the distance from the top of the panel, out of 100. 25 credits sits at 50; 5 at 90. */
const shapes: Record<StageId, { runs: Run[]; waits: [number, number][]; marks: { x: number; top: number; label: string }[]; paid?: boolean }> = {
  visitor: { runs: [{ from: 2, top: 90, to: 100 }], waits: [], marks: [{ x: 2, top: 90, label: "5" }] },
  signup: { runs: [{ from: 2, top: 50, to: 84 }], waits: [[84, 100]], marks: [{ x: 2, top: 50, label: "25" }] },
  weekly: {
    runs: [
      { from: 2, top: 50, to: 25 },
      { from: 35, top: 50, to: 53 },
      { from: 68, top: 50, to: 81 },
    ],
    waits: [
      [25, 35],
      [53, 68],
      [81, 100],
    ],
    marks: [
      { x: 2, top: 50, label: "25" },
      { x: 35, top: 50, label: "25" },
      { x: 68, top: 50, label: "25" },
    ],
  },
  paid: {
    runs: [
      { from: 0, top: 10, to: 33 },
      { from: 33, top: 10, to: 67 },
      { from: 67, top: 10, to: 100 },
    ],
    waits: [],
    marks: [
      { x: 0, top: 10, label: "125" },
      { x: 33, top: 10, label: "125" },
      { x: 67, top: 10, label: "125" },
    ],
    paid: true,
  },
}

function Panel({ id }: { id: StageId }) {
  const s = shapes[id]
  return (
    <div className="relative h-40 border-b bg-background">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className="absolute inset-0 size-full">
        {s.runs.map((r) =>
          s.paid ? (
            // A plan: five times as much each week, so the week ends before the credits do.
            <polygon key={r.from} points={`${r.from},${r.top} ${r.to},30 ${r.to},100 ${r.from},100`} className="fill-foreground" />
          ) : (
            <g key={r.from}>
              <polygon points={`${r.from},${r.top} ${r.to},100 ${r.from},100`} className="fill-muted" />
              <line x1={r.from} y1={r.top} x2={r.to} y2={100} vectorEffect="non-scaling-stroke" className="stroke-foreground stroke-[1.5]" />
              {/* Free credits arriving: the brand orange, the color of credit just added. */}
              <line x1={r.from} y1={100} x2={r.from} y2={r.top} vectorEffect="non-scaling-stroke" className="stroke-brand stroke-[3]" />
            </g>
          )
        )}
        {/* Out of credits, waiting for the reset. */}
        {s.waits.map(([a, b]) => (
          <rect key={a} x={a} y={96} width={b - a} height={4} className="fill-destructive" />
        ))}
      </svg>
      {s.marks.map((m) => (
        <span
          key={m.x}
          className={cn("absolute -translate-y-full pb-1 pl-1.5 text-xs leading-none font-semibold tabular-nums", s.paid && "translate-y-0 pt-3.5 pb-0 text-primary-foreground")}
          style={{ left: `${m.x}%`, top: `${m.top}%` }}
        >
          {m.label}
        </span>
      ))}
    </div>
  )
}

const key = [
  { cls: "bg-brand", label: "Free credits added" },
  { cls: "bg-destructive", label: "Out of credits, waiting for the reset" },
  { cls: "bg-foreground", label: "Paid credits" },
]

/** The four stages as one chart, with what each gives, asks and teaches under it. */
export function FreeToPaidChart({ className }: { className?: string }) {
  return (
    <figure className={cn("grid min-w-0 gap-3", className)}>
      <ol className="grid overflow-hidden rounded-lg border bg-card sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((s, i) => (
          <li key={s.id} className="-mr-px -mb-px grid content-start border-r border-b">
            <Panel id={s.id} />
            <div className="grid content-start gap-4 p-5">
              <div className="grid gap-1.5">
                <p className="flex min-h-6 items-center justify-between gap-2 type-label">
                  <span>
                    <span className="tabular-nums">{i + 1}</span> · {s.who}
                  </span>
                  {s.status === "New" && <Badge variant="outline">New in this plan</Badge>}
                </p>
                <p className="type-heading-lg text-balance">{s.gets}</p>
                <p className="type-body-sm text-muted-foreground">{s.ask}</p>
              </div>
              <div className="grid gap-1 border-t pt-3">
                <p className="type-label">We learn</p>
                <p className="type-body-sm">{s.learn}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="flex flex-wrap gap-x-5 gap-y-1.5">
        {key.map((k) => (
          <span key={k.label} className="flex items-center gap-2 type-label">
            <span aria-hidden className={cn("size-2.5 rounded-xs", k.cls)} /> {k.label}
          </span>
        ))}
        <span className="type-label">Credits over time. Every number is a starting point to test.</span>
      </figcaption>
    </figure>
  )
}

/** The choice the whole path leads to: wait for the reset, or pay to keep going. */
export function TheMoment({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-x-12 gap-y-6 rounded-lg border bg-card p-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:p-8", className)}>
      <div className="grid content-start gap-2">
        <p className="type-label">The moment that matters</p>
        <p className="type-heading-lg text-balance">{moment.title}</p>
        <p className="type-body-sm text-muted-foreground">{moment.body}</p>
      </div>
      <div className="grid content-start gap-3 sm:grid-cols-2">
        <div className="grid content-start gap-1 rounded-md border border-dashed border-edge p-4">
          <p className="type-heading-sm">{moment.wait.title}</p>
          <p className="type-body-sm text-muted-foreground">{moment.wait.body}</p>
        </div>
        <div className="grid content-start gap-1 rounded-md border border-foreground bg-background p-4">
          <p className="type-heading-sm">{moment.pay.title}</p>
          <p className="type-body-sm text-muted-foreground">{moment.pay.body}</p>
        </div>
      </div>
    </div>
  )
}

/** What we can turn to find the answer, and where each one starts. */
export function Dials({ className }: { className?: string }) {
  return (
    <dl className={cn("grid gap-x-8 gap-y-5 sm:grid-cols-3", className)}>
      {dials.map((d) => (
        <div key={d.name} className="grid content-start gap-2">
          <dt className="type-heading-sm">{d.name}</dt>
          <dd className="flex flex-wrap gap-1.5">
            {d.options.map((o, i) => (
              <span
                key={o}
                className={cn(
                  "rounded-sm border px-2.5 py-1.5 text-xs leading-none font-medium tabular-nums",
                  i === d.on ? "border-foreground bg-primary text-primary-foreground" : "border-border text-muted-foreground"
                )}
              >
                {o}
                {i === d.on && <span className="sr-only"> (where we start)</span>}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  )
}

/** The three things the free product exists to tell us, as large numbered questions. */
export function LearnList({ className, large = false }: { className?: string; large?: boolean }) {
  return (
    <ol className={cn("grid", large ? "gap-4 md:grid-cols-3" : "divide-y border-y", className)}>
      {learn.map((l, i) =>
        large ? (
          <li key={l.q} className="grid content-start gap-3 rounded-lg border bg-card p-6">
            <span className="type-stat">{i + 1}</span>
            <span className="type-heading-lg text-balance">{l.q}</span>
            <span className="type-body-sm text-muted-foreground">{l.how}</span>
          </li>
        ) : (
          <li key={l.q} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 py-4">
            <span className="w-4 type-heading-md tabular-nums text-muted-foreground">{i + 1}</span>
            <span className="grid gap-0.5">
              <span className="type-heading-md">{l.q}</span>
              <span className="type-body-sm text-muted-foreground">{l.how}</span>
            </span>
          </li>
        )
      )}
    </ol>
  )
}
