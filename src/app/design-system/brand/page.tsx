import type { Metadata } from "next"
import { SparkLockup, SparkLogo, SparkMark, SparkWordmark } from "@/components/brand/spark-logo"
import { DsPage, DsSection, Dual, Rules, Spec, Specimen } from "@/components/design-system/kit"

export const metadata: Metadata = { title: "Logo" }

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
      lede="Spark is a product of Graphon Labs, as Claude is a product of Anthropic. It has three forms: the lockup, the wordmark and the mark. All three are one color, ink or paper."
    >
      <DsSection id="forms" title="Three forms" note="Drawn from the supplied artwork (public/brand/spark). The mark is nine strokes turning around a centre.">
        <Dual className="grid gap-4">
          <Plate label="Lockup · outside the product">
            <SparkLockup className="text-[28px]" />
          </Plate>
          <Plate label="Wordmark · the app's corner">
            <SparkWordmark className="h-[28px]" />
          </Plate>
          <Plate label="Mark · the product's voice">
            <SparkMark className="size-14" />
          </Plate>
        </Dual>
        <Spec
          rows={[
            ["Lockup", "Merchandise, business cards, social, slides, the sign-up page. Never inside the app."],
            ["Wordmark", "The top-left corner of the app, alone, 15px cap height. Add “by Graphon Labs” where the product is being introduced."],
            ["Mark", "Beside the home heading, under the latest result, turning while Spark reads, at the top of the collapsed rail, and as the tab icon."],
          ]}
        />
      </DsSection>

      <DsSection id="clear-space" title="Clear space and size" note="Keep one cap height of the wordmark (x) clear on every side. Nothing else enters that space.">
        <div className="grid gap-4 lg:grid-cols-2">
          <Specimen title="Clear space" note="x = the wordmark's cap height" className="flex h-64 items-center justify-center">
            <div className="relative text-[32px]">
              <div className="rounded-xs border border-dashed border-muted-foreground p-[1em]">
                <div className="bg-accent/60">
                  <SparkLockup className="text-[32px]" />
                </div>
              </div>
              <span className="absolute top-0 left-1/2 flex h-[1em] -translate-x-1/2 items-center type-label">x</span>
              <span className="absolute top-1/2 left-0 flex w-[1em] -translate-y-1/2 justify-center type-label">x</span>
              <span className="absolute top-1/2 right-0 flex w-[1em] -translate-y-1/2 justify-center type-label">x</span>
              <span className="absolute bottom-0 left-1/2 flex h-[1em] -translate-x-1/2 items-center type-label">x</span>
            </div>
          </Specimen>
          <Specimen title="Sizes" note="by cap height" className="grid h-64 content-center gap-5">
            {[
              { size: 40, use: "Posters, slides" },
              { size: 24, use: "Print, sign-up" },
              { size: 15, use: "App corner (wordmark)" },
              { size: 12, use: "Smallest lockup" },
            ].map((s) => (
              <div key={s.size} className="grid grid-cols-[1fr_auto] items-center gap-6">
                <SparkLockup style={{ fontSize: s.size }} />
                <span className="w-44 type-label">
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

      <DsSection id="color" title="Color" note="The logo is ink on paper or paper on ink. In print the mark may sit in ink on cyan; in the product it never does.">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { theme: "light", ground: "bg-background", label: "Ink on paper · the default", mark: false },
            { theme: "dark", ground: "bg-background", label: "Paper on ink · dark mode, dark goods", mark: false },
            { theme: "light", ground: "bg-brand", label: "Mark in ink on cyan · print and stickers only", mark: true },
          ].map((c) => (
            <div key={c.label} className="grid gap-2">
              <div data-surface="tool" data-theme={c.theme} className={`flex h-40 items-center justify-center rounded-lg border text-foreground ${c.ground}`}>
                {c.mark ? <SparkMark className="size-14" /> : <SparkLockup />}
              </div>
              <p className="type-label">{c.label}</p>
            </div>
          ))}
        </div>
        <Rules
          yes={[
            "Use the supplied artwork, in ink or in paper.",
            "Give it one cap height of clear space.",
            "Put it on a flat, quiet ground: paper, ink, natural materials.",
          ]}
          no={[
            "Recolor it, outline it, or add a shadow or gradient.",
            "Stretch, rotate or rearrange the mark and the wordmark.",
            "Set “Spark” in a font, or put the lockup inside the app.",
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
              <SparkMark className="size-7" /> What are you working on?
            </span>
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center gap-4">
            <span className="type-label">Reading</span>
            <span className="flex items-center gap-2 type-body-sm">
              <SparkMark thinking className="size-4" /> Reading 3 files…
            </span>
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center gap-4">
            <span className="type-label">Tab and app icon</span>
            <span className="flex items-end gap-3">
              {[64, 40, 24, 16].map((s) => (
                <span key={s} className="inline-flex items-center justify-center rounded-[22%] bg-foreground text-background" style={{ width: s, height: s }}>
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
