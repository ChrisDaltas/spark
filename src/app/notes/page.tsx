import type { Metadata } from "next"
import Link from "next/link"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteSection } from "@/components/site/site-section"
import { Logo } from "@/components/brand/logo"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export const metadata: Metadata = { title: "Notes" }

// What changed on /pricing compared with graphon.ai/pricing (captured Dec 4, 2026), and why.
const pricingChanges = [
  {
    change: "Free sits first in the plan row. Enterprise becomes the strip underneath.",
    why: "The live page puts Free in a dashed strip below the paid cards. For self-serve, Free is the front door.",
  },
  {
    change: "\"Queries\" become \"credits\", defined once under the heading.",
    why: "The site says queries and never defines one. The team says credits. One word, explained once.",
  },
  {
    change: "Yearly shows the amount charged, the per-month equivalent and the saving. Monthly cards show the yearly alternative.",
    why: "The live toggle says \"2 months free\" but no yearly figure is in the page source.",
  },
  {
    change: "Each plan gets one line on who it is for.",
    why: "Limits alone don't tell a new visitor which card is theirs.",
  },
  {
    change: "Every plan button carries the plan and billing interval into sign-up.",
    why: "Today all of them open the bare app URL, so the choice is lost at the moment of intent.",
  },
  {
    change: "New section: one-time credit top-ups (proposed, placeholder prices).",
    why: "Personal is 500 credits; Team is 25,000. There is nothing for someone who needs 1,500 this month.",
  },
  {
    change: "New section: what happens at 80% and 100%.",
    why: "The named pain: people run out of credits and don't know what to do.",
  },
  {
    change: "New section: nine billing questions.",
    why: "The live page has no FAQ. Its only reassurance is \"Switch or cancel at any time.\"",
  },
  {
    change: "The page ends on \"Start free\", with \"Book a demo\" second. The footer gains a Pricing link.",
    why: "The live page ends on \"Book a demo\" only, and the footer has no pricing or sign-up link.",
  },
  {
    change: "Kept as is: plan names, prices, limits, feature lists, \"Most popular\" on Business, Enterprise's playful limits.",
    why: "Pricing and packaging are Graphon's decisions. This pass changes how they are explained, not what they are.",
  },
]

const mobbin = (kind: "sites/sections" | "screens", id: string) => `https://mobbin.com/${kind}/${id}`

const references = [
  {
    name: "Zaro · top-up section",
    href: mobbin("sites/sections", "b65665c3-8943-42f1-90f4-cc28fb9a2343"),
    took: "Three packs, each with credits, price and the per-unit rate. The largest is tagged as the best rate.",
  },
  {
    name: "Town · overage section",
    href: mobbin("sites/sections", "ecb6f1a3-0e13-46af-bdf6-4a30498d3433"),
    took: "A section of its own for \"when you hit your monthly limit\", in plain sentences.",
  },
  {
    name: "Firecrawl · API credits",
    href: mobbin("sites/sections", "93f6e094-af99-44fe-92a7-d1564ac16319"),
    took: "States what one credit buys, on the pricing page itself.",
  },
  {
    name: "Chatbase · choose your plan",
    href: mobbin("screens", "8a74b51d-ea06-476e-b511-6c8a12544cb6"),
    took: "Yearly total shown next to the price. Enterprise as a horizontal strip under the self-serve cards.",
  },
  {
    name: "ElevenLabs · subscription",
    href: mobbin("screens", "8a08f8c9-e428-469e-b6dc-50de3c8a26e8"),
    took: "Free is the first card in the row. Credits are the first line of every plan.",
  },
  {
    name: "Lovable · plans and credits",
    href: mobbin("screens", "eba5dbbd-316a-46ea-863a-4a58b8d0861d"),
    took: "Credits, reset date and rollover rule shown together with the plans.",
  },
  {
    name: "Zaro · FAQ",
    href: mobbin("sites/sections", "faffeda3-f5a4-4bf9-8fb3-b404473b5c63"),
    took: "Leads with the credit questions: what is a credit, do they roll over, what happens when I run out.",
  },
  {
    name: "Figma · pricing FAQ",
    href: mobbin("sites/sections", "fe160aba-a2d8-4984-8223-d924e9069b64"),
    took: "Label on the left, questions on the right, separated by rules instead of boxes.",
  },
]

const questions = [
  "Yearly prices: is yearly exactly ten times monthly ($250, $1,000, $5,000)? The live page computes it in the browser and I could not confirm the figures.",
  "Does a search cost the same as an answer or a research run? The self-serve docs count each as one query. The Enterprise Engine API weights them (answer 1, research 4, indexing 12).",
  "The API hard-stops at 200% of the plan limit today (403 plan_limit_reached). What is meant to happen between 100% and 200%? This concept pauses new queries at 100% and offers a top-up.",
  "Top-ups don't exist yet. Pack sizes, prices and the 12-month expiry are placeholders. Can a Free workspace buy a pack without subscribing?",
  "Personal works out to 5¢ a credit and Team to 0.4¢. Packs priced for Personal make no sense on Team, so Team and Business need their own packs.",
  "Does Personal include the Claude / Codex / Grok plugin? The live page lists it on Free only, and names Grok nowhere else on the site.",
  "What happens on downgrade or cancel: end of period, or prorated? The terms say payments are non-refundable.",
  "Can sign-up accept a plan and billing interval in the URL, so the pricing choice carries through to checkout?",
  "\"No card needed\" appears on the About page only. Confirm it holds for Free before it goes on the pricing page.",
]

const buildLog = [
  { date: "Dec 4", what: "Read all 13 pages of graphon.ai and 222 docs pages into two research digests." },
  { date: "Dec 4", what: "Extracted the site's design tokens and delivered them as a shadcn/ui theme, with a living reference at /design-system and a matching Paper file." },
  { date: "Dec 4", what: "Drew the current sitemap and two paths for where Spark could live." },
  { date: "Dec 5", what: "Built /pricing from the system, after reviewing eight shipped pricing pages on Mobbin." },
]

export default function NotesPage() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="wrap flex h-[60px] items-center">
        <Link href="/" aria-label="Concept index">
          <Logo />
        </Link>
      </header>
      <main className="flex-1">
        <div className="wrap pt-16 pb-20">
          <p className="mb-5 label-mono">Spark · self-serve concept · rationale</p>
          <h1 className="type-display-xl">Notes.</h1>
          <p className="mt-6 max-w-[620px] type-body-lg opacity-85">
            Why each screen is the way it is, what it borrows from, and what needs an answer from engineering before it
            could ship.
          </p>
        </div>

        <SiteSection id="pricing" label="01 · Pricing page">
          <h2 id="pricing-title" className="type-heading-lg">
            What changed from graphon.ai/pricing, and why
          </h2>
          <p className="mt-3 max-w-[640px] type-body text-muted-foreground">
            Same plans, same prices, same look. The changes are about a self-serve visitor understanding the unit, the
            limits and what happens at the edge of them.{" "}
            <Link href="/pricing" className="text-foreground underline underline-offset-[3px] hover:text-brand-strong">
              Open /pricing
            </Link>
          </p>
          <Table className="mt-8">
            <TableHeader>
              <TableRow>
                <TableHead className="w-1/2">Change</TableHead>
                <TableHead>Why</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pricingChanges.map((r) => (
                <TableRow key={r.change} className="hover:bg-transparent">
                  <TableCell className="align-top whitespace-normal">{r.change}</TableCell>
                  <TableCell className="align-top whitespace-normal text-muted-foreground">{r.why}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </SiteSection>

        <SiteSection id="references" label="02 · References">
          <h2 id="references-title" className="type-heading-lg">
            Pricing pages reviewed on Mobbin
          </h2>
          <p className="mt-3 max-w-[640px] type-body text-muted-foreground">
            What the good ones share: the unit is defined on the page, Free is in the row, the yearly figure is the one
            you are charged, top-ups show a per-unit rate, and running out is explained before it happens. Structure comes
            from these; the look comes from Graphon.
          </p>
          <ul className="mt-8 border-t border-foreground">
            {references.map((r) => (
              <li key={r.href} className="grid gap-x-8 gap-y-1 border-b py-4 md:grid-cols-[260px_1fr]">
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="type-heading-sm underline underline-offset-[3px] hover:text-brand-strong"
                >
                  {r.name}
                </a>
                <span className="type-body-sm text-muted-foreground">{r.took}</span>
              </li>
            ))}
          </ul>
        </SiteSection>

        <SiteSection id="questions" label="03 · Questions for engineering">
          <h2 id="questions-title" className="type-heading-lg">
            Assumptions to verify
          </h2>
          <ol className="mt-8 border-t border-foreground">
            {questions.map((q, i) => (
              <li key={q} className="grid grid-cols-[40px_1fr] gap-x-4 border-b py-4">
                <span className="label-mono pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                <span className="max-w-[720px] type-body-sm">{q}</span>
              </li>
            ))}
          </ol>
        </SiteSection>

        <SiteSection id="build-log" label="04 · Build log">
          <h2 id="build-log-title" className="type-heading-lg">
            What shipped
          </h2>
          <ul className="mt-8 border-t border-foreground">
            {buildLog.map((b) => (
              <li key={b.what} className="grid grid-cols-[72px_1fr] gap-x-4 border-b py-4">
                <span className="label-mono pt-0.5">{b.date}</span>
                <span className="max-w-[720px] type-body-sm">{b.what}</span>
              </li>
            ))}
          </ul>
        </SiteSection>
      </main>
      <SiteFooter />
    </div>
  )
}
