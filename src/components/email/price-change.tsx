// The price-change notice. The introductory terms promise it everywhere a discounted price shows:
// "It can end at any time. We email you 30 days before your price changes." This is that email.
//
// A billing notice, not a usage email: no meter and no examples. It gives the date, the price on
// each side of it, what stays the same, and the one honest way to pay less (yearly).

import * as React from "react"
import { Actions, Button, Callout, EmailDoc, Feedback, Footer, Header, Headline, P, Row, Rows, TextLink, Thanks } from "@/components/email/parts"
import type { Email } from "@/components/email/emails"
import { getPlan, INTRO_NOTICE_DAYS, quote, usd, yearlyMonthly, yearlyTotal } from "@/lib/plans"

// Sent INTRO_NOTICE_DAYS before the first bill at the new price: Jan 2 for the Feb 1 bill.
const LAST_BILL = "Jan 1"
const CHANGE = "Feb 1"

export const priceChange: Email = (() => {
  const plan = getPlan("personal")
  // Always the introductory price against the list price: this email only goes out when one replaces the other.
  const intro = quote(plan, "monthly", true)
  const list = quote(plan, "monthly")
  const yearly = yearlyTotal(plan.monthly ?? 0)
  const yearlyPerMonth = yearlyMonthly(plan.monthly ?? 0)
  const subject = `Your Spark price changes on ${CHANGE}`
  const preheader = `${plan.name} goes from ${usd(intro.charged)} to ${usd(list.charged)} a month. Nothing else about your plan changes.`
  return {
    id: "price-change",
    group: "Billing",
    name: `Price change · ${INTRO_NOTICE_DAYS} days ahead`,
    subject,
    preheader,
    to: "Maya Ortiz <maya@example.com>",
    when: `${INTRO_NOTICE_DAYS} days before the first bill at a new price; on yearly billing, ${INTRO_NOTICE_DAYS} days before the yearly renewal. Owner (and Team admins). Always sent.`,
    app: "/spark/billing",
    render: (base) => (
      <EmailDoc title={subject} preheader={preheader}>
        <Header base={base} tag="Spark · Billing" />
        <Thanks verb="using" name="Maya" />
        <Row bottom={32}>
          <Headline kicker={`Price change · ${INTRO_NOTICE_DAYS} days' notice`}>Your price changes on {CHANGE}.</Headline>
          <P>
            Introductory pricing is ending. From your {CHANGE} bill, {plan.name} is {usd(list.charged)} a month, up from{" "}
            {usd(intro.charged)}. Your plan stays exactly as it is.
          </P>
          <Rows
            rows={[
              [`${LAST_BILL} bill`, `${usd(intro.charged)}, the introductory price (${intro.off}% off)`],
              [`From ${CHANGE}`, `${usd(list.charged)} a month`],
              ["Still includes", `${plan.creditsLabel} · ${plan.storage} · ${plan.users}`],
              ["Charged to", "Visa ending 4242"],
            ]}
          />
          {yearlyPerMonth < intro.charged && (
            <Callout title="Yearly costs less than you pay now">
              Pay {usd(yearly)} for the year and it works out to {usd(yearlyPerMonth)} a month. Your plan and your credits
              stay the same.
            </Callout>
          )}
          <Actions>
            <Button variant="brand" href={`${base}/spark/billing`}>Review your billing</Button>
            <TextLink href={`${base}/spark/billing`}>Switch to yearly</TextLink>
          </Actions>
          <P size={14} muted top={16}>
            You don&apos;t need to do anything. If the new price doesn&apos;t work for you, change or cancel your plan in
            Billing any time before {CHANGE}.
          </P>
        </Row>
        <Feedback href={`${base}/spark/feedback?from=price-change`} />
        <Footer
          why={`You're getting this because you pay for Maya's workspace. We always email ${INTRO_NOTICE_DAYS} days before a price changes.`}
          manage={[{ label: "Billing and invoices", href: `${base}/spark/billing` }]}
        />
      </EmailDoc>
    ),
  }
})()
