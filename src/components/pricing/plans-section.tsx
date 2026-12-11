"use client"

import * as React from "react"
import Link from "next/link"
import { PlanCard, PlanFeatures, PlanLimits, PlanName, PlanPrice } from "@/components/plan-card"
import { SiteSection, SiteSectionTitle } from "@/components/site/site-section"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Segmented, SegmentedItem, SegmentedNote } from "@/components/ui/segmented"
import { getPlan, INTRO_NOTICE_DAYS, INTRO_YEARLY_BONUS, introOff, plans, YEARLY_MONTHS_FREE, type BillingInterval, type PlanId } from "@/lib/plans"

/** Every plan button carries the plan, the interval and the offer, so sign-up starts from the choice made here. */
const signupHref = (plan: PlanId, interval: BillingInterval, intro: boolean) =>
  plan === "free" ? "/signup?plan=free" : `/signup?plan=${plan}&billing=${interval}${intro ? "&offer=intro" : ""}`

/** "Personal is 10% off, Team 20% and Business 30%", read from the rules in lib/plans. */
const introLine = () => {
  const parts = plans.filter((p) => introOff[p.id]).map((p, i) => (i === 0 ? `${p.name} is ${introOff[p.id]}% off` : `${p.name} ${introOff[p.id]}%`))
  return `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`
}

/**
 * The plans. `intro` shows introductory pricing: a notice with the terms, each paid plan's list
 * price struck through with its percent off, and the yearly toggle saying what yearly adds.
 */
export function PlansSection({ intro = false }: { intro?: boolean }) {
  const [interval, setInterval] = React.useState<BillingInterval>("monthly")
  const selfServe = plans.filter((p) => p.id !== "enterprise")
  const enterprise = getPlan("enterprise")

  return (
    <SiteSection
      id="plans"
      label="01 · Plans"
      wide
      aside={
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {intro && <Badge variant="outline">Proposed · discounts TBD</Badge>}
          <Link href={intro ? "/pricing/list" : "/pricing"} className="type-label text-foreground underline hover:decoration-2">
            {intro ? "See it at list prices" : "See it with introductory pricing"}
          </Link>
        </span>
      }
    >
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div>
          <SiteSectionTitle id="plans">Plans.</SiteSectionTitle>
          <p className="mt-4 type-body-sm text-muted-foreground">
            1 credit = 1 query: one search, one answer or one research run. Credits reset every Monday on every plan; billing
            is monthly or yearly.
          </p>
        </div>
        <Segmented
          value={interval}
          onValueChange={(v) => setInterval(v as BillingInterval)}
          aria-label="Billing interval"
        >
          <SegmentedItem value="monthly">Monthly</SegmentedItem>
          <SegmentedItem value="yearly">
            Yearly <SegmentedNote>{intro ? `Extra ${INTRO_YEARLY_BONUS}% off` : `${YEARLY_MONTHS_FREE} months free`}</SegmentedNote>
          </SegmentedItem>
        </Segmented>
      </div>

      {intro && (
        <Alert variant="brand" className="mt-10">
          <AlertTitle>Introductory pricing is on.</AlertTitle>
          <AlertDescription>
            <p>
              {introLine()}. Pay yearly and each takes another {INTRO_YEARLY_BONUS}% off. It can end at any time. If
              you&apos;re subscribed when it does, we email you {INTRO_NOTICE_DAYS} days before your price changes.
            </p>
          </AlertDescription>
        </Alert>
      )}

      <div className={intro ? "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" : "mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"}>
        {selfServe.map((p) => (
          <PlanCard key={p.id} plan={p} interval={interval} intro={intro} href={signupHref(p.id, interval, intro)} />
        ))}
      </div>

      <Card className="mt-4 grid gap-x-10 gap-y-7 px-6 py-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,2fr)]">
        <div className="grid content-start gap-3">
          <PlanName plan={enterprise} />
          <p className="type-body-sm text-muted-foreground">{enterprise.blurb}</p>
          <PlanPrice plan={enterprise} />
          <Button asChild variant="outline" className="mt-1 w-full sm:w-fit">
            <a href="https://graphon.ai/trial-request" target="_blank" rel="noreferrer">
              {enterprise.cta}
            </a>
          </Button>
        </div>
        <PlanLimits plan={enterprise} className="content-start" />
        <PlanFeatures plan={enterprise} className="content-start gap-x-8 sm:grid-cols-2" />
      </Card>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Pick the plan that fits your workspace. Switch or cancel at any time.{" "}
        <Link href="#faq" className="text-foreground underline hover:decoration-2">
          How billing works
        </Link>
      </p>
    </SiteSection>
  )
}
