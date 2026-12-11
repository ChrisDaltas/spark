import Link from "next/link"
import { CreditPackCard } from "@/components/plan-card"
import { PlansSection } from "@/components/pricing/plans-section"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteNav } from "@/components/site/site-nav"
import { SiteSection, SiteSectionTitle } from "@/components/site/site-section"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Meter } from "@/components/ui/meter"
import { getPlan, INTRO_NOTICE_DAYS, INTRO_YEARLY_BONUS, quote, topUps, usd } from "@/lib/plans"

const topUpFacts = [
  { key: "One-time", text: "Pay once. Your plan stays as it is." },
  { key: "Instant", text: "Credits land the moment you pay." },
  { key: "Used last", text: "Weekly credits go first. Top-up credits keep for 12 months." },
]

// The three moments of running low, drawn with the same meter the app uses.
const runOut = [
  {
    key: "At 80%",
    meter: { used: 100, total: 125 },
    title: "A heads-up, with a day",
    text: "An email and a banner in the app tell you which day you'll run out at your current pace.",
  },
  {
    key: "At 100%",
    meter: { used: 125, total: 125 },
    title: "Queries pause. Nothing is lost.",
    text: "New searches, answers and research runs wait until Monday. Your files and past answers stay where they are.",
  },
  {
    key: "Your call",
    meter: { used: 125, total: 375, added: 250 },
    title: "Top up or upgrade",
    text: "Wait for Monday, add credits now, or move up a plan for every week. We show what each one costs.",
  },
]

type Faq = { q: string; a: string }

/** Asked only while introductory pricing is on. */
const introFaqs: Faq[] = [
  {
    q: "How long does introductory pricing last?",
    a: `It has no end date, and it can end at any time. The price on this page today is the price you pay today. If it ends while you're subscribed, we email you ${INTRO_NOTICE_DAYS} days before your price changes, with the new price and the date.`,
  },
  {
    q: "Why is the discount bigger on bigger plans?",
    a: `The more you commit, the more you save. A bigger plan gets more off, and paying yearly takes another ${INTRO_YEARLY_BONUS}% off whichever plan you pick. Free stays free, and top-ups are the same price for everyone.`,
  },
]

const yearlyFaq = (intro: boolean): Faq => ({
  q: "How does yearly billing work?",
  a: intro
    ? `You pay once for the year. On introductory pricing a yearly plan takes another ${INTRO_YEARLY_BONUS}% off; at list prices it's two months free. Your credits still reset every week.`
    : "You pay for ten months and get twelve. Your credits still reset every week.",
})

const baseFaqs: Faq[] = [
  {
    q: "What is a credit?",
    a: "One credit is one query: a search, an answer or a research run. Uploading, storing and browsing your files doesn't use credits.",
  },
  {
    q: "When do credits reset, and when am I billed?",
    a: "They are two separate clocks. Credits reset every Monday, on every plan, paid ones included. Billing is once a month, or once a year. A bigger plan raises how much you can use each week; it doesn't change the day it resets.",
  },
  {
    q: "What happens when I run out?",
    a: "New searches, answers and research runs pause until your credits reset on Monday, or until you add more. This can happen on a paid plan too. Nothing is deleted: your files, your graph and your past answers stay where they are. We warn you at 80% with the day you're likely to run out, so it shouldn't come as a surprise.",
  },
  {
    q: "How do top-ups work?",
    a: "A top-up is a one-time pack of credits. It lands the moment you pay and doesn't change your plan. Your weekly credits are used first. Top-up credits are used after that and keep for 12 months.",
  },
  {
    q: "Should I top up or upgrade?",
    a: "Top up if you ran short once. Upgrade if it happens most weeks. In the app we put both costs next to your real usage and recommend one, with the math.",
  },
  {
    q: "Do unused credits roll over?",
    a: "Weekly credits reset every Monday and don't roll over. Top-up credits do carry over, for 12 months.",
  },
  {
    q: "Can I switch plans or cancel?",
    a: "Yes, at any time. Upgrades start right away. If you cancel or move down, your current plan runs to the end of the period you've paid for. Payments aren't refundable.",
  },
  {
    q: "Who gets the warnings on a team?",
    a: "Workspace admins get the emails and can top up or upgrade. Members see how much is left and a one-click way to ask an admin.",
  },
  {
    q: "Do I need a card to start?",
    a: "No. Free is 25 credits a week and 100 GB of storage, with no card and no trial clock.",
  },
]

/**
 * The pricing page. `intro` shows it on introductory pricing (/pricing); without it, the same page
 * at list prices (/pricing/list). The rules live in lib/plans.
 */
export function PricingPage({ intro = false }: { intro?: boolean }) {
  const team = getPlan("team")
  const largest = topUps[topUps.length - 1]
  // Yearly billing sits after "Do unused credits roll over?", where it was; the offer's questions come first.
  const faqs = [...(intro ? introFaqs : []), ...baseFaqs.slice(0, 6), yearlyFaq(intro), ...baseFaqs.slice(6)]

  return (
    <div className="flex flex-1 flex-col">
      <SiteNav current="/pricing" />

      <main className="flex-1">
        <header className="wrap pt-16 pb-20">
          <h1 className="type-display-2xl">Pricing.</h1>
          <p className="mt-6 max-w-155 type-body-lg">
            {intro
              ? "Start free, then pay as your workspace grows. Every paid plan is on introductory pricing, with more off when you pay yearly."
              : "Start free, then pay as your workspace grows. Monthly or yearly, with two months free on a yearly plan."}
          </p>
        </header>

        <PlansSection intro={intro} />

        <SiteSection
          id="top-ups"
          label="02 · Top-ups"
          aside={<Badge variant="outline">Proposed · prices TBD</Badge>}
        >
          <SiteSectionTitle id="top-ups">Run short? Top up.</SiteSectionTitle>
          <p className="mt-5 max-w-140 type-body-lg">
            A busy week shouldn&apos;t force a bigger plan, or a wait until Monday. Add a pack of credits and carry on.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {topUps.map((pack) => (
              <CreditPackCard key={pack.id} pack={pack} />
            ))}
          </div>

          <dl className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-3">
            {topUpFacts.map((f) => (
              <div key={f.key} className="border-t border-foreground pt-3">
                <dt className="type-key">{f.key}</dt>
                <dd className="mt-2 type-body-sm">{f.text}</dd>
              </div>
            ))}
          </dl>

          <Alert variant="brand" className="mt-10">
            <AlertTitle>Topping up every week? Upgrading is cheaper.</AlertTitle>
            <AlertDescription>
              <p>
                {largest.credits.toLocaleString("en-US")} extra credits is {usd(largest.price)}. Team is{" "}
                {usd(quote(team, "monthly", intro).charged)} a month for {team.credits!.toLocaleString("en-US")} a week, with 10 users and 1 TB. In
                the app we tell you when the switch pays for itself.
              </p>
            </AlertDescription>
          </Alert>
          <p className="mt-4 type-label">
            Packs shown are for Free and Personal. Larger packs for Team and Business are still to be priced.
          </p>
        </SiteSection>

        <SiteSection id="running-out" label="03 · Running low">
          <SiteSectionTitle id="running-out">Running out is never a surprise.</SiteSectionTitle>
          <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-3">
            {runOut.map((step) => (
              <li key={step.key}>
                <Meter label={step.key} {...step.meter} />
                <h3 className="mt-6 type-heading-md">{step.title}</h3>
                <p className="mt-2 type-body-sm text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </SiteSection>

        <SiteSection id="faq" label="04 · FAQ">
          <SiteSectionTitle id="faq">Questions.</SiteSectionTitle>
          <Accordion type="single" collapsible defaultValue={intro ? "q-0" : "q-2"} className="mt-10">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`q-${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </SiteSection>

        <section aria-labelledby="start-title" className="border-t border-foreground">
          <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-8 pt-16 pb-20">
            <div>
              <h2 id="start-title" className="type-display-xl">
                Start with {getPlan("free").credits} free credits a week.
              </h2>
              <p className="mt-4 type-body-lg">No card needed. Your files stay yours.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="display">
                <Link href="/signup?plan=free">Start free</Link>
              </Button>
              <Button asChild variant="outline" size="display">
                <a href="https://graphon.ai/trial-request" target="_blank" rel="noreferrer">
                  Book a demo
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
