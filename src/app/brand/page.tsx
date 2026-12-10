import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SparkMark } from "@/components/brand/spark-logo"
import { DsPage, DsSection, Rules, Spec, Specimen } from "@/components/design-system/kit"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { beside, idea, ideaNote, lines, nameAndMark, pair, shared, story, traits, underneath, voice } from "@/lib/brand-story"

export const metadata: Metadata = { title: { absolute: "Story · Spark brand" } }

export default function BrandStoryPage() {
  return (
    <DsPage
      group="Brand"
      title="Story"
      lede="What Spark means, in words. Use this page to brief a writer, a film, a campaign or a new screen. The logo and the kit show how the brand looks; this is what it says."
    >
      <DsSection id="idea" title="The idea">
        <div className="grid gap-4 rounded-lg border bg-card p-6 sm:p-10">
          <p className="max-w-[720px] type-stat leading-[1.1] text-balance">{idea}</p>
          <p className="max-w-[640px] type-body-lg text-muted-foreground">{ideaNote}</p>
        </div>
      </DsSection>

      <DsSection id="story" title="The story" note="Four beats. Read in order they are the whole narrative; each also stands alone as a caption, a slide or the opening of a film.">
        <ol className="grid gap-3 sm:grid-cols-2">
          {story.map((beat, i) => (
            <li key={beat.title} className="grid content-start gap-2 rounded-lg border bg-background p-5">
              <span className="type-label tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span className="type-heading-md">{beat.title}</span>
              <span className="type-body text-muted-foreground">{beat.body}</span>
            </li>
          ))}
        </ol>
        <p className="type-heading-lg">{pair}</p>
      </DsSection>

      <DsSection id="name" title="The name and the mark">
        <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
          <Specimen title="The mark" note="nine strokes, one centre" className="flex h-full min-h-48 items-center justify-center">
            <SparkMark className="size-20" />
          </Specimen>
          <Spec rows={nameAndMark} />
        </div>
      </DsSection>

      <DsSection
        id="beside-graphon"
        title="Beside Graphon"
        note="Two brands, one family. Spark is a product of Graphon Labs, as Claude is a product of Anthropic. Each line on the right finishes the line on its left."
      >
        <div className="overflow-hidden rounded-lg border bg-background">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-24 sm:w-[132px]">
                  <span className="sr-only">Attribute</span>
                </TableHead>
                <TableHead>Graphon Labs</TableHead>
                <TableHead>Spark</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {beside.map((r) => (
                <TableRow key={r.row}>
                  <TableHead scope="row">{r.row}</TableHead>
                  <TableCell className="whitespace-normal text-muted-foreground">{r.graphon}</TableCell>
                  <TableCell className="whitespace-normal">{r.spark}</TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableHead scope="row">Shared</TableHead>
                <TableCell colSpan={2} className="whitespace-normal">
                  {shared}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </DsSection>

      <DsSection id="personality" title="Personality" note="Four traits, in order. When two pull against each other, the earlier one wins.">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {traits.map((t, i) => (
            <li key={t.title} className="grid content-start gap-1 rounded-lg border bg-background p-4">
              <span className="type-label tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span className="type-heading-sm">{t.title}</span>
              <span className="type-body-sm text-muted-foreground">{t.body}</span>
            </li>
          ))}
        </ul>
      </DsSection>

      <DsSection id="voice" title="Voice" note="How the traits sound in the product, an email or a film. Lead with what people get, not with how it works.">
        <Rules yes={voice.yes} no={voice.no} />
      </DsSection>

      <DsSection id="underneath" title="What is true underneath" note="The technology, said plainly. A writer can make any of these claims, and no others, without checking with engineering.">
        <Spec rows={underneath} first={200} />
      </DsSection>

      <DsSection id="lines" title="Lines to use">
        <Spec rows={lines} first={200} />
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {[
            { href: "/brand/logo", label: "Logo" },
            { href: "/brand/in-use", label: "Brand in use" },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="group flex items-center gap-1.5 type-ui leading-normal underline-offset-[3px] hover:underline">
              {l.label} <ArrowRight className="size-4 translate-y-px transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </Link>
          ))}
        </div>
      </DsSection>
    </DsPage>
  )
}
