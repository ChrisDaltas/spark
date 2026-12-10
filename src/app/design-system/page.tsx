import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SparkMark } from "@/components/brand/spark-logo"
import { DsPage, DsSection, Spec } from "@/components/design-system/kit"
import { dsNav } from "@/components/design-system/nav-data"

export const metadata: Metadata = { title: { absolute: "Overview · Spark design system" } }

const principles = [
  { title: "Paper and ink", body: "A warm off-white ground and near-black ink. No pure white, no gray chrome." },
  { title: "One brand color", body: "Cyan marks what Spark made or remembered. It is never a button and never behind text." },
  { title: "Text stays ink", body: "Status color lives on bars, edges and icons. Words are ink or muted, never colored." },
  { title: "Hairlines, not shadows", body: "Structure is 1px lines. Shadows are kept for things that float." },
  { title: "One type family", body: "Instrument Sans runs the whole product. No serif in the tool, no monospace anywhere." },
  { title: "Say what happens", body: "Buttons name the result: Connect, Add 250 credits, Upgrade to Team." },
]

export default function OverviewPage() {
  return (
    <DsPage
      group="Spark"
      title="Design system"
      lede="Everything Spark is built from: the colors and type, every component in every state, and the page layouts for web and mobile. Each page here is rendered from the real code, so what you see is what ships."
    >
      <DsSection id="contents" title="Contents">
        <div className="grid gap-8">
          {dsNav.slice(1).map((group) => (
            <div key={group.title} className="grid gap-3">
              <p className="type-label">{group.title}</p>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group grid h-full content-start gap-1 rounded-lg border bg-card p-4 hover:border-edge focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                    >
                      <span className="flex items-center justify-between gap-3 type-heading-sm">
                        {item.label}
                        <ArrowRight className="size-4 shrink-0 translate-y-px text-muted-foreground group-hover:text-foreground" />
                      </span>
                      <span className="type-body-sm text-muted-foreground">{item.what}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </DsSection>

      <DsSection id="principles" title="Principles" note="Six rules that decide most questions before they are asked.">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <li key={p.title} className="grid content-start gap-1 rounded-lg border bg-background p-4">
              <span className="type-label tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span className="type-heading-sm">{p.title}</span>
              <span className="type-body-sm text-muted-foreground">{p.body}</span>
            </li>
          ))}
        </ul>
      </DsSection>

      <DsSection id="build" title="Building with it" note="The order to reach for things when you make a new screen.">
        <Spec
          rows={[
            ["1. A template", <>Start from the page layout that fits: home, workspace, gallery, settings, full-screen flow or empty. See <Link className="underline underline-offset-[3px]" href="/design-system/templates/web">Page templates</Link>.</>],
            ["2. Components", <>Fill it with parts from <code>src/components/ui</code>. Every state you need is drawn in <Link className="underline underline-offset-[3px]" href="/design-system/components">Components</Link>.</>],
            ["3. Tokens", <>Anything left is spacing, type and color utilities: <code>type-heading-md</code>, <code>bg-card</code>, <code>border-edge</code>. No raw hex, no one-off radius or shadow.</>],
            ["4. Missing?", "Add it to the system first (DESIGN.md, globals.css, this reference, the Paper file), then use it."],
          ]}
        />
      </DsSection>

      <DsSection id="where" title="Where it lives">
        <Spec
          rows={[
            ["Spec", <><code>DESIGN.md</code> at the root: principles, tokens, a row per component.</>],
            ["Tokens", <><code>src/app/globals.css</code>: colors, radius, shadows and the type utilities.</>],
            ["Components", <><code>src/components/ui/*</code> for primitives, <code>src/components/spark/*</code> for product parts.</>],
            ["This reference", <><code>src/app/design-system/*</code>, built with <code>src/components/design-system/kit.tsx</code>.</>],
            ["Paper file", "“graphon spark”: one page per item in this navigation, in the same order."],
          ]}
        />
        <p className="flex items-center gap-2 type-label">
          <SparkMark className="size-4" /> A concept for Graphon Labs. Spark is their self-serve product.
        </p>
      </DsSection>
    </DsPage>
  )
}
