"use client"

// The ramps, drawn from src/lib/ramps.ts and the stylesheet's own steps. This and the colors page
// are the only feature files that may name a step.
import { hueNames, ramps, rampGroups, type Step } from "@/lib/ramps"
import { resolve } from "./tokens"

// The neutral tokens, and the four scopes that pick steps for them.
const neutralTokens = [
  "background",
  "card",
  "control",
  "muted",
  "accent",
  "border",
  "edge",
  "input",
  "foreground",
  "muted-foreground",
  "subtle-foreground",
  "primary-hover",
]
const scopes = [
  { label: "light", theme: "light", surface: "tool" },
  { label: "dark", theme: "dark", surface: "tool" },
  { label: "paper", theme: "light", surface: "paper" },
  { label: "paper dark", theme: "dark", surface: "paper" },
] as const

const chip = (step: Step) => ({ background: `var(--${step})` })

/** Which tokens point at a step, read from the page: "background (light, paper) · foreground (dark)". */
function UsedBy({ step }: { step: Step }) {
  return (
    <span
      className="type-body-sm text-muted-foreground"
      ref={(el) => {
        if (!el) return
        const uses: string[] = []
        for (const token of neutralTokens) {
          const where = scopes.filter((s) => resolve(el, `--${token}`, s.theme, s.surface)?.step === step).map((s) => s.label)
          if (where.length) uses.push(where.length === scopes.length ? token : `${token} (${where.join(", ")})`)
        }
        el.textContent = uses.length ? uses.join(" · ") : "Unused"
      }}
    />
  )
}

/** The neutral ramp as a table: step, value, and the tokens that point at it. */
export function SandRamp() {
  const sand = rampGroups[0]
  return (
    <div className="divide-y rounded-lg border bg-background">
      <div className="grid grid-cols-[148px_minmax(0,1fr)] gap-x-4 rounded-t-lg bg-card px-4 sm:grid-cols-[148px_96px_minmax(0,1fr)]">
        <span className="flex h-9 items-center type-label">Step</span>
        <span className="hidden h-9 items-center type-label sm:flex">Value</span>
        <span className="flex h-9 items-center type-label">Tokens that point at it</span>
      </div>
      {sand.steps.map((step) => (
        <div key={step} className="grid grid-cols-[148px_minmax(0,1fr)] items-center gap-x-4 px-4 py-2 sm:grid-cols-[148px_96px_minmax(0,1fr)]">
          <span className="flex items-center gap-2.5">
            <i className="size-9 shrink-0 rounded-md border" style={chip(step)} />
            <span className="type-body-sm font-medium">{step}</span>
          </span>
          <span className="hidden type-label tabular-nums sm:block">{ramps[step]}</span>
          <UsedBy step={step} />
        </div>
      ))}
    </div>
  )
}

const hueSteps = [
  { n: "50", use: "Soft ground, light" },
  { n: "300", use: "Icon, dark" },
  { n: "500", use: "Solid, both themes" },
  { n: "600", use: "Stop, light (red only)" },
  { n: "700", use: "Icon, light" },
  { n: "950", use: "Soft ground, dark" },
]

/** The eight hue ramps: one row per hue, the same steps in the same columns. */
export function HueRamps() {
  return (
    <div className="overflow-x-auto rounded-lg border bg-background">
      <div className="min-w-205 divide-y">
        <div className="grid grid-cols-[96px_repeat(6,minmax(0,1fr))] gap-x-3 bg-card px-4">
          <span className="flex h-11 items-center type-label">Ramp</span>
          {hueSteps.map((s) => (
            <span key={s.n} className="grid content-center py-1.5">
              <span className="type-caption text-foreground">{s.n}</span>
              <span className="type-label">{s.use}</span>
            </span>
          ))}
        </div>
        {hueNames.map((hue) => (
          <div key={hue} className="grid grid-cols-[96px_repeat(6,minmax(0,1fr))] items-center gap-x-3 px-4 py-2">
            <span className="type-body-sm font-medium">{hue}</span>
            {hueSteps.map((s) => {
              const step = `${hue}-${s.n}` as Step
              return step in ramps ? (
                <span key={s.n} className="flex items-center gap-2">
                  <i className="size-9 shrink-0 rounded-md border" style={chip(step)} />
                  <span className="grid min-w-0">
                    <span className="truncate type-caption text-foreground">{step}</span>
                    <span className="truncate type-label tabular-nums">{ramps[step]}</span>
                  </span>
                </span>
              ) : (
                <span key={s.n} />
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

/** Every ramp as bare strips of color: the whole palette at a glance (the overview page). */
export function RampStrips() {
  const sand = rampGroups[0]
  return (
    <div className="grid gap-4">
      <div className="grid gap-1.5">
        <div className="flex h-16 overflow-hidden rounded-md border">
          {sand.steps.map((step) => (
            <i key={step} title={step} className="flex-1" style={chip(step)} />
          ))}
        </div>
        <span className="type-label">sand · paper to ink, {sand.steps.length} steps</span>
      </div>
      <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
        {hueNames.map((hue) => (
          <div key={hue} className="grid gap-1.5">
            <div className="flex h-16 flex-col overflow-hidden rounded-md border">
              {(["50", "300", "500", "700", "950"] as const).map((n) => (
                <i key={n} title={`${hue}-${n}`} className="flex-1" style={chip(`${hue}-${n}` as Step)} />
              ))}
            </div>
            <span className="type-label">{hue}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
