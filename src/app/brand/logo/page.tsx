import type { Metadata } from "next"
import { SparkLockup, SparkLogo, SparkMark, SparkWordmark } from "@/components/brand/spark-logo"
import { DsPage, DsSection, Dual, Rules, Spec, Specimen } from "@/components/design-system/kit"

export const metadata: Metadata = { title: "Logo" }

/** The logo's colorways: the core three, then orange as a ground, then the aqua alternate. */
const colorways: { theme: "light" | "dark"; ground: string; ink: string; mark?: string; form?: "icon"; by?: boolean; label: string }[] = [
  { theme: "light", ground: "bg-card", ink: "text-foreground", label: "Ink on white · the default" },
  { theme: "dark", ground: "bg-card", ink: "text-foreground", label: "White on ink · dark mode, dark goods" },
  { theme: "light", ground: "bg-card", ink: "text-foreground", mark: "text-brand", label: "Orange mark · as the product shows it" },
  { theme: "light", ground: "bg-brand", ink: "text-brand-foreground", label: "White on orange · social, stickers, print" },
  { theme: "light", ground: "bg-card", ink: "", form: "icon", label: "App icon · white mark on an orange tile" },
  { theme: "light", ground: "bg-brand-alt", ink: "text-brand-alt-foreground", by: true, label: "Ink on aqua · the alternate, beside Graphon Labs" },
]

/** A logo on a centred stage of a fixed height, so every form sits on the same baseline grid. */
function Plate({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className="grid gap-2">
      <div className={`flex h-32 items-center justify-center rounded-md border ${className}`}>{children}</div>
      <p className="type-label">{label}</p>
    </div>
  )
}

export default function LogoPage() {
  return (
    <DsPage
      group="Brand"
      title="Logo"
      lede="Spark is a product of Graphon Labs, as Claude is a product of Anthropic. It has three forms: the lockup, the wordmark and the mark. The logo is ink or white; orange, Spark's one color, belongs to the mark."
    >
      <DsSection id="forms" title="Three forms" note="Drawn from the supplied artwork (public/brand/spark). The mark is nine strokes turning around a centre.">
        <Dual className="grid gap-4">
          <Plate label="Lockup · outside the product">
            <SparkLockup className="text-[28px]" />
          </Plate>
          <Plate label="Wordmark · the app's corner">
            <SparkWordmark className="h-7" />
          </Plate>
          <Plate label="Mark · the product's voice, in orange">
            <SparkMark className="size-14 text-brand" />
          </Plate>
        </Dual>
        <Spec
          rows={[
            ["Lockup", "Merchandise, business cards, social, slides, the sign-up page. Never inside the app."],
            ["Wordmark", "The top-left corner of the app, alone, 15px cap height. Add “by Graphon Labs” where the product is being introduced."],
            ["Mark", "In orange: beside the home heading, under the latest result, turning while Spark reads, at the top of the collapsed rail. White on an orange tile, it is the app and tab icon."],
          ]}
        />
      </DsSection>

      <DsSection id="clear-space" title="Clear space and size" note="Keep one cap height of the wordmark (x) clear on every side. Nothing else enters that space.">
        <div className="grid gap-4 lg:grid-cols-2">
          <Specimen title="Clear space" note="x = the wordmark's cap height" className="flex h-64 items-center justify-center">
            <div className="relative text-[32px]">
              <div className="rounded-xs border border-dashed border-muted-foreground p-[1em]">
                <div className="bg-muted">
                  <SparkLockup className="text-[32px]" />
                </div>
              </div>
              <span className="absolute top-0 left-1/2 flex h-[1em] -translate-x-1/2 items-center type-label">x</span>
              <span className="absolute top-1/2 left-0 flex w-[1em] -translate-y-1/2 justify-center type-label">x</span>
              <span className="absolute top-1/2 right-0 flex w-[1em] -translate-y-1/2 justify-center type-label">x</span>
              <span className="absolute bottom-0 left-1/2 flex h-[1em] -translate-x-1/2 items-center type-label">x</span>
            </div>
          </Specimen>
          <Specimen title="Sizes" note="by cap height" className="grid min-h-64 content-center gap-5">
            {[
              { size: 40, use: "Posters, slides" },
              { size: 24, use: "Print, sign-up" },
              { size: 15, use: "App corner (wordmark)" },
              { size: 12, use: "Smallest lockup" },
            ].map((s) => (
              <div key={s.size} className="grid items-center gap-x-6 gap-y-1 sm:grid-cols-[1fr_auto]">
                <SparkLockup style={{ fontSize: s.size }} />
                <span className="type-label sm:w-44">
                  {s.size}px · {s.use}
                </span>
              </div>
            ))}
          </Specimen>
        </div>
        <Spec
          rows={[
            ["Proportions", "The mark is 1.71 cap heights tall and sits 0.45 of a cap height from the wordmark. Don't rebuild the lockup by eye; use SparkLockup."],
            ["Smallest", "Lockup 12px cap height. Mark alone 16px (the tab icon). Under that, use the wordmark alone."],
            ["Alignment", "Centre the lockup on the wordmark's cap height, not on its box: the p hangs below the line."],
          ]}
        />
      </DsSection>

      <DsSection
        id="color"
        title="Color"
        note="Orange is Spark's color and the mark wears it. On an orange ground the whole logo turns white. Graphon Labs' aqua is the alternate: it shows where Spark stands beside its parent, never beside orange, and never in the product."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {colorways.map((c) => (
            <div key={c.label} className="grid content-start gap-2">
              <div data-surface="tool" data-theme={c.theme} className={`flex h-40 flex-col items-center justify-center gap-3 rounded-lg border ${c.ground}`}>
                {c.form === "icon" ? (
                  <span className="flex size-16 items-center justify-center rounded-[22%] bg-brand text-brand-foreground">
                    <SparkMark className="size-[62%]" />
                  </span>
                ) : (
                  <SparkLockup className={c.ink} markClassName={c.mark} />
                )}
                {c.by && <span className="type-label text-brand-alt-foreground">by Graphon Labs</span>}
              </div>
              <p className="type-label">{c.label}</p>
            </div>
          ))}
        </div>
        <Spec
          rows={[
            ["Orange", "orange-500. The mark in the product, the app icon, stickers, the painted edge of a card, the inside of a mug. Once per object."],
            ["Ink and white", "The wordmark and the lockup are always one of these. On orange, white; on aqua, ink."],
            ["Aqua, the alternate", "cyan-500, Graphon Labs' color. For “Spark by Graphon Labs” moments: an event shared with Graphon, the maker's label in a garment, one sticker in a set. Never on the same object as orange, never a button, never in the product."],
          ]}
        />
        <Rules
          yes={[
            "Use the supplied artwork in ink or white; let the mark alone be orange.",
            "Put it on a flat, quiet ground: white, ink, natural materials, or flat orange.",
            "Give it one cap height of clear space.",
          ]}
          no={[
            "Color the wordmark, outline it, or add a shadow or gradient.",
            "Use aqua on its own for Spark, or put orange and aqua on one object.",
            "Stretch, rotate or rearrange the mark and the wordmark, or set “Spark” in a font.",
          ]}
        />
      </DsSection>

      <DsSection id="in-product" title="In the product" note="Used the way Claude uses its own: the name in the corner, the mark wherever the product speaks.">
        <Dual className="grid gap-5">
          <div className="grid grid-cols-[120px_1fr] items-center gap-4">
            <span className="type-label">App corner</span>
            <SparkLogo />
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center gap-4">
            <span className="type-label">Introducing it</span>
            <SparkLogo by />
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center gap-4">
            <span className="type-label">Home heading</span>
            <span className="flex items-center gap-3 type-heading-lg">
              <SparkMark className="size-7 text-brand" /> What are you working on?
            </span>
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center gap-4">
            <span className="type-label">Reading</span>
            <span className="flex items-center gap-2 type-body-sm">
              <SparkMark thinking className="size-4 text-brand" /> Reading 3 files…
            </span>
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center gap-4">
            <span className="type-label">Tab and app icon</span>
            <span className="flex items-end gap-3">
              {[64, 40, 24, 16].map((s) => (
                <span key={s} className="inline-flex items-center justify-center rounded-[22%] bg-brand text-brand-foreground" style={{ width: s, height: s }}>
                  <SparkMark className="size-[62%]" />
                </span>
              ))}
            </span>
          </div>
        </Dual>
      </DsSection>
    </DsPage>
  )
}
