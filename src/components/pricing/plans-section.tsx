"use client"

import * as React from "react"
import Link from "next/link"
import { PlanCard, PlanFeatures, PlanLimits, PlanName, PlanPrice } from "@/components/plan-card"
import { SiteSection, SiteSectionTitle } from "@/components/site/site-section"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Segmented, SegmentedItem, SegmentedNote } from "@/components/ui/segmented"
import { getPlan, plans, type BillingInterval, type PlanId } from "@/lib/plans"

/** Every plan button carries the plan and interval, so sign-up starts from the choice made here. */
const signupHref = (plan: PlanId, interval: BillingInterval) =>
  plan === "free" ? "/signup?plan=free" : `/signup?plan=${plan}&billing=${interval}`

export function PlansSection() {
  const [interval, setInterval] = React.useState<BillingInterval>("monthly")
  const selfServe = plans.filter((p) => p.id !== "enterprise")
  const enterprise = getPlan("enterprise")

  return (
    <SiteSection id="plans" label="01 · Plans" wide>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div>
          <SiteSectionTitle id="plans">Plans.</SiteSectionTitle>
          <p className="mt-4 type-body-sm text-muted-foreground">
            1 credit = 1 query: one search, one answer or one research run.
          </p>
        </div>
        <Segmented
          value={interval}
          onValueChange={(v) => setInterval(v as BillingInterval)}
          aria-label="Billing interval"
        >
          <SegmentedItem value="monthly">Monthly</SegmentedItem>
          <SegmentedItem value="yearly">
            Yearly <SegmentedNote>2 months free</SegmentedNote>
          </SegmentedItem>
        </Segmented>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {selfServe.map((p) => (
          <PlanCard key={p.id} plan={p} interval={interval} href={signupHref(p.id, interval)} />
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
        <Link href="#faq" className="text-foreground underline underline-offset-[3px] hover:text-brand-strong">
          How billing works
        </Link>
      </p>
    </SiteSection>
  )
}
