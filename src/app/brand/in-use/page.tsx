import type { Metadata } from "next"
import Image from "next/image"
import { SparkLockup, SparkMark } from "@/components/brand/spark-logo"
import { DsPage, DsSection, Spec, Specimen } from "@/components/design-system/kit"
import { FILMS, films } from "@/lib/films"
import { ramps } from "@/lib/ramps"

export const metadata: Metadata = { title: "Brand in use" }

/** The sticker set: the mark in orange's three ways, and once in ink on aqua, Graphon Labs' color. */
const stickers = [
  { ground: "bg-brand", mark: "text-brand-foreground", name: "White on orange" },
  { ground: "bg-foreground", mark: "text-brand", name: "Orange on ink" },
  { ground: "bg-card", mark: "text-brand", name: "Orange on white" },
  { ground: "bg-brand-alt", mark: "text-brand-alt-foreground", name: "Ink on aqua" },
]

const kit = [
  { id: "tee", name: "Tee", spec: "Black heavyweight cotton. Lockup in white, 80mm wide, left chest. Aqua woven neck label: the maker's label in the maker's color, Graphon Labs." },
  { id: "mug", name: "Mug", spec: "Matte bone stoneware. Mark in ink, one third of the height. Orange glaze inside." },
  { id: "cards", name: "Business cards", spec: "Uncoated cotton stock, 600gsm. Lockup on the front, details on the back. Orange painted edges." },
  { id: "tote", name: "Tote", spec: "Undyed 12oz canvas. Lockup in ink, half the bag's width. Orange side tag." },
  { id: "cap", name: "Cap", spec: "Black cotton twill. Mark embroidered in white thread, 45mm. Orange under the brim." },
  { id: "notebook", name: "Notebook", spec: "Black book cloth. Lockup foil-stamped in white, lower left. Orange ribbon." },
  { id: "stickers", name: "Stickers", spec: "Matte vinyl, die-cut. The mark white on orange, orange on ink and orange on white; one in ink on aqua. The lockup on white and on ink." },
]

/** Print artwork keeps the light theme whatever the page wears: ink means ink on the press.
 * A business card at 3.5 × 2 in (the box is 350 × 200, so 1px = 0.01in). Margins are 24 all round. */
function CardFace({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div data-surface="tool" data-theme="light" className={`relative h-50 w-87.5 max-w-full rounded-xs border border-edge bg-card text-foreground shadow-float ${className}`}>
      {children}
      <span aria-hidden className="absolute inset-x-0 -bottom-px h-0.75 bg-brand" />
    </div>
  )
}

export default function BrandInUsePage() {
  return (
    <DsPage
      group="Brand"
      title="Brand in use"
      lede="How Spark looks off the screen. The rule is the same as on it: ink and white carry everything, and orange appears once per object, as a small surprise (the inside of the mug, the edge of the card). Graphon Labs' aqua shows up once in the set, where the maker signs: the tee's neck label and one sticker."
    >
      <DsSection id="kit" title="The kit">
        <figure className="grid gap-2">
          <div className="relative aspect-[16/9] overflow-hidden rounded-lg border">
            <Image src="/brand/spark/kit/kit.jpg" alt="The Spark kit laid out on a grid: a black tee, a mug, business cards, a notebook and pen, a canvas tote, a cap and four round stickers." fill priority sizes="(min-width: 1100px) 1040px, 100vw" className="object-cover" />
          </div>
          <figcaption className="type-label">One orange accent per object, one aqua in the set. Everything squares to the same grid.</figcaption>
        </figure>
      </DsSection>

      <DsSection
        id="films"
        title="Films"
        note="Two short films show what Spark is for before anyone sees the product: a person asks for a moment, and gets it back. Both end on the same six-second slug."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {films.map((f) => (
            <figure key={f.id} className="grid content-start gap-3">
              <video
                src={`${FILMS}/${f.id}.mp4`}
                poster={`${FILMS}/${f.id}.jpg`}
                controls
                playsInline
                preload="none"
                aria-label={`${f.title}, a Spark film, ${f.length}`}
                className="aspect-video w-full rounded-lg border bg-muted object-cover"
              />
              <figcaption className="grid gap-1">
                <span className="flex items-baseline justify-between gap-3">
                  <span className="type-ui font-semibold">{f.title}</span>
                  <span className="type-label">{f.length}</span>
                </span>
                <span className="type-body-sm text-muted-foreground">{f.line}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <figure className="grid content-start gap-3">
            <video
              src={`${FILMS}/end-slug.mp4`}
              poster={`${FILMS}/end-slug.jpg`}
              controls
              playsInline
              preload="none"
              aria-label="The Spark end slug, 6 seconds"
              className="aspect-video w-full rounded-lg border bg-muted object-cover"
            />
            <figcaption className="grid gap-1">
              <span className="flex items-baseline justify-between gap-3">
                <span className="type-ui font-semibold">End slug</span>
                <span className="type-label">0:06</span>
              </span>
              <span className="type-body-sm text-muted-foreground">The closing six seconds, as its own file, to put on the end of any film.</span>
            </figcaption>
          </figure>
          <Spec
            rows={[
              ["Shape", "Open on a person and a real question. Show the question being typed. Let the footage answer. No voice-over about how it works."],
              ["End slug", "The lockup in white on ink, centred, with one line under it in small spaced capitals: Relive every moment."],
              ["In the film", "When the product appears, it is the real interface: the wordmark alone in the top-left corner, a white canvas in a gray shell, ink type, the mark in orange."],
              ["Sound", "Plays muted by default anywhere it autoplays; the films here start on a press."],
            ]}
          />
        </div>
      </DsSection>

      <DsSection id="items" title="Each piece" note="Seven pieces, shot the same way: daylight from the left, a warm white ground, the object centred.">
        <ul className="grid gap-x-4 gap-y-8 sm:grid-cols-2">
          {kit.map((item) => (
            <li key={item.id}>
              <figure className="grid gap-2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border">
                  <Image src={`/brand/spark/kit/${item.id}.jpg`} alt={`Spark ${item.name.toLowerCase()}`} fill sizes="(min-width: 640px) 520px, 100vw" className="object-cover" />
                </div>
                <figcaption className="grid gap-0.5">
                  <span className="type-heading-sm">{item.name}</span>
                  <span className="type-body-sm text-muted-foreground">{item.spec}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="type-label">Mockups made with an image model (Nano Banana 3) from the logo artwork, to show the look. They are not print files.</p>
      </DsSection>

      <DsSection id="print" title="Print artwork" note="The flat artwork behind the mockups, drawn from the real logo and type so sizes and margins are exact.">
        <div className="grid gap-4 lg:grid-cols-2">
          <Specimen title="Business card, front" note="3.5 × 2 in · lockup centred, 22px cap height" className="flex justify-center bg-background py-10">
            <CardFace className="flex items-center justify-center">
              <SparkLockup className="text-[22px]" />
            </CardFace>
          </Specimen>
          <Specimen title="Business card, back" note="0.24 in margins · name 16/500, the rest 12/400" className="flex justify-center bg-background py-10">
            <CardFace className="flex flex-col justify-between p-6">
              <div className="grid gap-0.5">
                <span className="type-heading-sm">Maya Ortiz</span>
                <span className="type-label">Product Design</span>
              </div>
              <div className="flex items-end justify-between">
                <span className="type-label text-foreground">graphon.ai/spark</span>
                <SparkMark className="size-5" />
              </div>
            </CardFace>
          </Specimen>
        </div>
        <div>
          <Specimen title="Sticker set" note="48mm circles in orange's three ways and one aqua, 88 × 32mm bars, 2mm white border" className="bg-card">
            <div data-surface="tool" data-theme="light" className="mx-auto grid max-w-140 gap-6">
              <div className="grid grid-cols-2 justify-items-center gap-6 sm:grid-cols-4">
                {stickers.map((st) => (
                  <span key={st.name} role="img" aria-label={`Sticker: the mark, ${st.name.toLowerCase()}`} className={`flex size-24 items-center justify-center rounded-full border-4 border-card shadow-float ${st.ground}`}>
                    <SparkMark className={`size-14 ${st.mark}`} />
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-2 justify-items-center gap-6">
                <span className="flex h-16 w-44 items-center justify-center rounded-xl border-4 border-card bg-background text-foreground shadow-float">
                  <SparkLockup className="text-[length:var(--text-cta)]" />
                </span>
                <span className="flex h-16 w-44 items-center justify-center rounded-xl border-4 border-card bg-foreground shadow-float">
                  <SparkLockup className="text-[length:var(--text-cta)] text-background" />
                </span>
              </div>
            </div>
          </Specimen>
        </div>
        <Spec
          rows={[
            ["Ink", `${ramps["gray-900"]}. The logo on light goods. One-color print, embroidery and foil use ink or white.`],
            ["White", `${ramps["gray-0"]}. The logo on dark goods and on orange. Light goods keep their own color: uncoated stock, undyed canvas, bone ceramic.`],
            ["Orange", `${ramps["orange-500"]}. Spark's color. Once per object, on an edge or an inside; the whole ground only on a sticker or an app icon. Match to the nearest spot color at the printer (to be confirmed).`],
            ["Aqua", `${ramps["cyan-500"]}. Graphon Labs' color, the alternate. Once per set, on a piece that carries no orange: the tee's neck label, one sticker. Never Spark's only color.`],
            ["Type", "Inter Display for every word that isn't the logo. Name 16/500, details 12/400."],
          ]}
        />
      </DsSection>
    </DsPage>
  )
}
