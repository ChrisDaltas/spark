// The Spark emails. Each one is built from the same spine (see parts.tsx) and reads its numbers
// from the same mock account states as the app (src/lib/demo.ts), so a link lands where it says.

import * as React from "react"
import {
  Actions,
  Bars,
  Button,
  Callout,
  Community,
  EmailDoc,
  Feedback,
  Footer,
  Header,
  Headline,
  P,
  Row,
  Rows,
  TextLink,
  Thanks,
  TwoLists,
  Usage,
} from "@/components/email/parts"
import { creditAdvice, getPreset, PERIOD_DAYS, projection, RESET_LABEL, runOutDay, type DemoPresetId } from "@/lib/demo"
import { getPlan, INTRO_TERMS, priceNow, usd, type PlanId } from "@/lib/plans"
import { priceChange } from "@/components/email/price-change"
import { getExample, type Example } from "@/lib/spark-examples"

const fmt = (n: number) => n.toLocaleString("en-US")
const money = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
const pick = (...slugs: string[]) => slugs.map((s) => getExample(s)!)

export type EmailGroup = "Usage, every 20%" | "Receipts" | "Billing" | "Team"

export type EmailMeta = {
  id: string
  group: EmailGroup
  name: string
  subject: string
  preheader: string
  to: string
  /** When it goes out and who gets it. */
  when: string
  /** The app in the state this email describes. */
  app: string
}

export type Email = EmailMeta & { render: (base: string) => React.ReactElement }

/** One line that puts the reader's balance next to what the examples cost. */
function reference(left: number, examples: Example[]) {
  if (left <= 0) return "Out of credits? Every example still opens with its saved answer, free."
  const cheapest = [...examples].sort((a, b) => a.credits - b.credits)[0]
  const n = Math.floor(left / cheapest.credits)
  if (n < 1) return `Your ${fmt(left)} credits left cover ${fmt(left)} more questions on any of these.`
  const times = n === 1 ? "once" : n === 2 ? "twice" : `${fmt(n)} times`
  return `For scale: your ${fmt(left)} credits left would make ${cheapest.title} (${cheapest.credits} credits) ${times}.`
}

function personalFooter(base: string, canTurnOff: boolean) {
  return (
    <Footer
      why={
        <>
          You&apos;re getting this because you own Maya&apos;s workspace on the Personal plan. We email at every 20% of your
          monthly credits.{canTurnOff ? "" : " The 80% and 100% emails can't be turned off."}
        </>
      }
      manage={[
        { label: "Email settings", href: `${base}/spark` },
        ...(canTurnOff ? [{ label: "Turn off the 20, 40 and 60% emails", href: `${base}/spark` }] : []),
      ]}
    />
  )
}

// ── Usage, every 20% ─────────────────────────────────────────────────────────

type Step = {
  pct: 20 | 40 | 60 | 80 | 100
  preset: DemoPresetId
  examples: Example[]
}

const steps: Step[] = [
  { pct: 20, preset: "p20", examples: pick("bakery-line", "nasa-spacewalk", "lecture-hall") },
  { pct: 40, preset: "p40", examples: pick("deal-room", "podcast-archive", "game-film") },
  { pct: 60, preset: "p60", examples: pick("customer-calls", "lecture-hall", "nasa-spacewalk") },
  { pct: 80, preset: "p80", examples: pick("lecture-hall", "bakery-line", "nasa-spacewalk") },
  { pct: 100, preset: "p100", examples: pick("nasa-spacewalk", "bakery-line", "wind-farm") },
]

function usageEmail(step: Step): Email {
  const p = getPreset(step.preset)
  const plan = getPlan(p.plan)
  const left = p.total - p.used
  const advice = creditAdvice(p.plan, p.used, p.total, p.day)
  const pace = projection(p.used, p.total, p.day)
  const id = `usage-${step.pct}`

  const subject = {
    20: "You've used 20% of your Spark credits",
    40: "40% of your credits used, right on pace",
    60: "60% of your credits used",
    80: `You have ${left} credits left`,
    100: `You're out of credits until ${RESET_LABEL}`,
  }[step.pct]

  const preheader = {
    20: "Thanks for trying Spark. 400 credits left, and three examples worth a look.",
    40: "300 credits left, on pace to last the month. Here's what people are asking.",
    60: `${pace} A ${advice.pack.credits}-credit top-up is ${usd(advice.pack.price)} if you need it.`,
    80: `${pace} A ${advice.pack.credits}-credit top-up is ${usd(advice.pack.price)}.`,
    100: `Your files are safe. Add ${advice.pack.credits} credits for ${usd(advice.pack.price)} to keep going today.`,
  }[step.pct]

  const app = (q = "") => `/spark?demo=${step.preset}${q}`

  return {
    id,
    group: "Usage, every 20%",
    name: step.pct === 100 ? "100% · out of credits" : `${step.pct}% used`,
    subject,
    preheader,
    to: "Maya Ortiz <maya@example.com>",
    when:
      step.pct < 80
        ? `When a workspace passes ${step.pct}% of its monthly credits, once per period. Owner only. Can be turned off.`
        : step.pct === 80
          ? "When a workspace passes 80% of its monthly credits, once per period. Owner only. Always sent."
          : "The moment the last credit is used. Owner only. Always sent.",
    app: app(step.pct >= 80 ? `&credits=${advice.pick}` : ""),
    render: (base) => {
      const href = (path: string) => `${base}${path}`
      const exampleHref = (e: Example) => href(`/spark/${e.slug}?demo=${step.preset}`)
      return (
        <EmailDoc title={subject} preheader={preheader}>
          <Header base={base} tag={`Spark · ${plan.name} plan`} />
          <Thanks name="Maya" />
          <Usage
            label={`This month · ${plan.name}`}
            used={p.used}
            total={p.total}
            reset={`Resets ${RESET_LABEL}`}
            note={left <= 0 ? `Used up on Dec ${p.day}, ${PERIOD_DAYS - p.day} days before they reset.` : pace}
          />
          <Row bottom={32}>
            {step.pct === 20 && (
              <>
                <Headline kicker="20% used · Dec 7">You&apos;re off to a good start.</Headline>
                <P>
                  {fmt(p.used)} credits in your first week, with plenty of room left to try something new.
                </P>
                <Callout tone="info" title="Try a research run">
                  It reads across every file at once and writes up what it finds. Good for a question you&apos;d normally spend an
                  afternoon on. One credit, like any other question.
                </Callout>
                <Actions>
                  <Button variant="brand" href={href(app())}>Start a new Spark</Button>
                </Actions>
              </>
            )}
            {step.pct === 40 && (
              <>
                <Headline kicker="40% used · Dec 13">Right on pace.</Headline>
                <P>
                  {fmt(left)} credits left with {PERIOD_DAYS - p.day} days to go: about {Math.floor(left / (PERIOD_DAYS - p.day))} a
                  day, and you&apos;ve been using {Math.round(p.used / p.day)}.
                </P>
                <Callout tone="info" title="One answer, every file type">
                  The best answers pull from a video, a PDF and a spreadsheet at once, with a source for every claim. It still
                  costs one credit.
                </Callout>
                <Actions>
                  <Button variant="brand" href={href(app())}>Try a community example</Button>
                </Actions>
              </>
            )}
            {step.pct === 60 && (
              <>
                <Headline kicker="60% used · Dec 15">Past halfway, and picking up.</Headline>
                <P>
                  If the pace holds, you&apos;ll run out {PERIOD_DAYS - (runOutDay(p.used, p.total, p.day) ?? PERIOD_DAYS)} days
                  before your credits reset. Nothing to do yet: if it happens, a {advice.pack.credits}-credit top-up is{" "}
                  {usd(advice.pack.price)}, or turn on auto top-up and never be stopped.
                </P>
                <Actions>
                  <Button variant="brand" href={href(app())}>Keep exploring</Button>
                  <TextLink href={href(app("&credits=topup"))}>Set up auto top-up</TextLink>
                </Actions>
              </>
            )}
            {step.pct === 80 && (
              <>
                <Headline kicker="80% used · Dec 18">{left} credits left.</Headline>
                <P>
                  When they run out, new questions pause until {RESET_LABEL}. Your files and answers stay.
                </P>
                <Callout title={`Our suggestion: ${advice.pick === "topup" ? `a ${advice.pack.credits}-credit top-up` : `${advice.next.name}, monthly`}`}>
                  {advice.reason}
                </Callout>
                <Actions>
                  <Button variant="brand" href={href(app(`&credits=${advice.pick}`))}>
                    {advice.pick === "topup" ? `Top up · ${usd(advice.pack.price)}` : `Upgrade to ${advice.next.name}`}
                  </Button>
                  <TextLink href={href(app())}>Or keep exploring</TextLink>
                </Actions>
              </>
            )}
            {step.pct === 100 && (
              <>
                <Headline kicker={`Out of credits · Dec ${p.day}`}>You&apos;re out of credits until {RESET_LABEL}.</Headline>
                <P>You used all {fmt(p.total)} of this month&apos;s credits. Nothing is lost.</P>
                <TwoLists
                  left={{ title: "Still works", items: ["Your files and storage", "Past answers and their sources", "Uploading new files", "Community examples (saved answers)"] }}
                  right={{ title: `Paused until ${RESET_LABEL}`, items: ["New answers", "New searches", "Research runs"] }}
                />
                <Callout title={`Our suggestion: a ${advice.pack.credits}-credit top-up`}>{advice.reason}</Callout>
                <Actions>
                  <Button variant="brand" href={href(app("&credits=topup"))}>
                    Add {advice.pack.credits} credits · {usd(advice.pack.price)}
                  </Button>
                  <TextLink href={href(app("&credits=monthly"))}>Compare with {advice.next.name}</TextLink>
                </Actions>
                <P size={14} muted top={12}>Opens checkout with this pack chosen. Nothing is charged until you confirm.</P>
              </>
            )}
          </Row>
          <Community
            examples={step.examples}
            hrefFor={exampleHref}
            reference={reference(left, step.examples)}
            title={left <= 0 ? "Still free to explore" : "From the community"}
          />
          <Feedback href={href(`/spark/feedback?from=${id}`)} />
          {personalFooter(base, step.pct < 80)}
        </EmailDoc>
      )
    },
  }
}

// ── Receipts ─────────────────────────────────────────────────────────────────

const topUpReceipt: Email = (() => {
  const p = getPreset("topped") // out of credits on Dec 22, then a 250-credit top-up
  const left = p.total - p.used
  const examples = pick("game-film", "lecture-hall", "bakery-line")
  const receipt = `GR-12${p.day}-${String(1000 + p.used).slice(-4)}`
  const subject = `Receipt: ${p.added} credits added`
  return {
    id: "receipt-topup",
    group: "Receipts",
    name: "Top-up receipt",
    subject,
    preheader: `$15.00 paid. ${left} credits ready to use; top-up credits keep for 12 months.`,
    to: "Maya Ortiz <maya@example.com>",
    when: "Straight after a top-up is paid, including automatic ones. Owner (and Team admins). Always sent.",
    app: "/spark?demo=topped",
    render: (base) => (
      <EmailDoc title={subject} preheader={`$15.00 paid. ${left} credits ready to use.`}>
        <Header base={base} tag="Spark · Receipt" />
        <Thanks verb="using" name="Maya" />
        <Usage
          label="This month · Personal"
          used={p.used}
          total={p.total}
          added={p.added}
          reset={`Resets ${RESET_LABEL}`}
          note="Top-up credits are used after your monthly ones run out, and keep for 12 months."
        />
        <Row bottom={32}>
          <Headline kicker={`Receipt ${receipt}`}>{p.added} credits added.</Headline>
          <P>You&apos;re back to asking. Here&apos;s the receipt for your records.</P>
          <Rows
            rows={[
              ["Item", `${p.added}-credit top-up, one-time`],
              ["Paid", "$15.00 with the card on file"],
              ["Date", `Dec ${p.day}, 2026`],
              ["Receipt", receipt],
              ["Auto top-up", "Off. Turn it on in Billing to never be stopped (you set the monthly cap)."],
            ]}
          />
          <Actions>
            <Button variant="brand" href={`${base}/spark?demo=topped`}>Put them to work</Button>
          </Actions>
        </Row>
        <Community examples={examples} hrefFor={(e) => `${base}/spark/${e.slug}?demo=topped`} reference={reference(left, examples)} />
        <Feedback href={`${base}/spark/feedback?from=receipt-topup`} />
        <Footer
          why="You're getting this because you bought credits for Maya's workspace. Receipts always email."
          manage={[{ label: "Billing and invoices", href: `${base}/spark/billing?demo=topped` }]}
        />
      </EmailDoc>
    ),
  }
})()

const upgradeReceipt: Email = (() => {
  const heavy = getPreset("heavy") // 1,400 of 1,500 on Dec 14, then Personal → Team
  const team = getPlan("team")
  const carried = heavy.total - heavy.used // unused top-up credits come along
  const total = (team.credits ?? 0) + carried
  // Both plans at what they cost today, as the upgrade dialog charges them.
  const price = priceNow(team)
  const credit = Math.round((priceNow(getPlan("personal")).charged * (PERIOD_DAYS - heavy.day)) / PERIOD_DAYS * 100) / 100
  const paid = Math.round((price.charged - credit) * 100) / 100
  const examples = pick("studio-dailies", "wind-farm", "customer-calls")
  const receipt = `GR-12${heavy.day}-${String(1000 + heavy.used).slice(-4)}`
  const subject = `You're on Team. Receipt for ${usd(paid)}`
  return {
    id: "receipt-upgrade",
    group: "Receipts",
    name: "Upgrade receipt",
    subject,
    preheader: `${fmt(team.credits ?? 0)} credits a month and room for 10 people, starting today.`,
    to: "Maya Ortiz <maya@example.com>",
    when: "Straight after a plan change is paid. Owner (and Team admins). Always sent.",
    app: "/spark?demo=heavy&credits=monthly",
    render: (base) => (
      <EmailDoc title={subject} preheader={`${fmt(team.credits ?? 0)} credits a month, starting today.`}>
        <Header base={base} tag="Spark · Receipt" />
        <Thanks verb="using" name="Maya" />
        <Usage
          label="This month · Team"
          used={0}
          total={total}
          added={carried}
          reset="Resets Jan 14"
          note={`A fresh start: ${fmt(team.credits ?? 0)} credits for this month, plus your ${carried} unused top-up credits.`}
        />
        <Row bottom={32}>
          <Headline kicker={`Receipt ${receipt}`}>You&apos;re on Team.</Headline>
          <P>{fmt(team.credits ?? 0)} credits a month, 1 TB of storage and room for 10 people, starting today.</P>
          <Rows
            rows={[
              ["Plan", "Team, monthly"],
              ["Paid today", `${usd(paid)}: ${money(price.charged)} less ${usd(credit)} for the unused days of Personal`],
              ["Next charge", `${money(price.charged)} on Jan 14`],
              ...(price.off ? ([["Introductory price", `${price.off}% off the ${usd(price.list)} list price. ${INTRO_TERMS}`]] as [string, string][]) : []),
              ["Date", `Dec ${heavy.day}, 2026`],
              ["Receipt", receipt],
            ]}
          />
          <Actions>
            <Button variant="brand" href={`${base}/spark`}>Invite your team</Button>
            <TextLink href={`${base}/spark`}>Or start asking</TextLink>
          </Actions>
        </Row>
        <Community
          examples={examples}
          hrefFor={(e) => `${base}/spark/${e.slug}`}
          reference={reference(total, examples)}
          title="Bigger projects, now in reach"
        />
        <Feedback href={`${base}/spark/feedback?from=receipt-upgrade`} />
        <Footer
          why="You're getting this because you changed the plan for Maya's workspace. Receipts always email."
          manage={[{ label: "Billing and invoices", href: `${base}/spark/billing?demo=heavy` }]}
        />
      </EmailDoc>
    ),
  }
})()

// ── Team ─────────────────────────────────────────────────────────────────────
// Admins hear about usage; members only hear when they're stopped, and are told the admins know.

const TEAM = { name: "Northside Ops", plan: "team" as PlanId, total: 25_000 }
const members = [
  { label: "Sam Lee", note: "member", count: 8420 },
  { label: "Priya Nair", note: "member", count: 6180 },
  { label: "Maya Ortiz", note: "admin · you", count: 3900 },
  { label: "Jonah Weiss", note: "admin", count: 1500 },
]

const teamAdmin80: Email = (() => {
  const used = members.reduce((n, m) => n + m.count, 0) // 20,000
  const day = 18
  const left = TEAM.total - used
  const advice = creditAdvice(TEAM.plan, used, TEAM.total, day)
  const pace = projection(used, TEAM.total, day)
  const examples = pick("customer-calls", "wind-farm", "deal-room")
  const subject = `${TEAM.name} has used 80% of its credits`
  return {
    id: "team-admin-80",
    group: "Team",
    name: "Admin · 80% used",
    subject,
    preheader: `${fmt(left)} credits left. ${pace}`,
    to: "Maya Ortiz, Jonah Weiss (admins)",
    when: "At 20% steps, like Personal, but only to admins. This one: 80%, with who used what. Always sent.",
    app: "/pricing",
    render: (base) => (
      <EmailDoc title={subject} preheader={`${fmt(left)} credits left. ${pace}`}>
        <Header base={base} tag="Spark · Team plan · admin" />
        <Thanks verb="using" name="Maya" />
        <Usage label={`${TEAM.name} · Team`} used={used} total={TEAM.total} reset={`Resets ${RESET_LABEL}`} note={pace} />
        <Row bottom={32}>
          <Headline kicker="80% used · Dec 18">Your team has {fmt(left)} credits left.</Headline>
          <P>
            When they run out, new questions pause for everyone until {RESET_LABEL}. Here&apos;s who has been using them this
            month.
          </P>
          <Bars rows={members} />
          <Callout title={`Our suggestion: ${advice.pick === "topup" ? `a ${fmt(advice.pack.credits)}-credit top-up` : `${advice.next.name}, monthly`}`}>
            {advice.reason}
          </Callout>
          <Actions>
            <Button variant="brand" href={`${base}/pricing`}>
              {advice.pick === "topup" ? `Top up · ${usd(advice.pack.price)}` : `Upgrade to ${advice.next.name}`}
            </Button>
            <TextLink href={`${base}/pricing`}>Or add a one-time pack</TextLink>
          </Actions>
          <P size={14} muted top={16}>
            Members don&apos;t get usage emails. If credits run out, anyone who tries to ask is told you&apos;ve been notified.
          </P>
        </Row>
        <Community examples={examples} hrefFor={(e) => `${base}/spark/${e.slug}`} reference={reference(left, examples)} title="What other teams are making" />
        <Feedback href={`${base}/spark/feedback?from=team-admin-80`} />
        <Footer
          why={`Sent to the two admins of ${TEAM.name}, Maya Ortiz and Jonah Weiss.`}
          manage={[
            { label: "Who gets usage emails", href: `${base}/spark` },
            { label: "Usage by member", href: `${base}/spark` },
          ]}
        />
      </EmailDoc>
    ),
  }
})()

const teamMemberOut: Email = (() => {
  const examples = pick("nasa-spacewalk", "bakery-line", "podcast-archive")
  const subject = `${TEAM.name} is out of credits`
  return {
    id: "team-member-out",
    group: "Team",
    name: "Member · out of credits",
    subject,
    preheader: "Your admins know. Your files and past answers are safe.",
    to: "Sam Lee <sam@example.com> (member)",
    when: "Only to a member who tries to ask after the team runs out, once per period. Admins get their own email.",
    app: "/spark?demo=p100",
    render: (base) => (
      <EmailDoc title={subject} preheader="Your admins know. Your files and past answers are safe.">
        <Header base={base} tag={`Spark · ${TEAM.name}`} />
        <Thanks verb="using" name="Sam" />
        <Usage label={`${TEAM.name} · Team`} used={TEAM.total} total={TEAM.total} reset={`Resets ${RESET_LABEL}`} note={`New questions return on ${RESET_LABEL}, or as soon as an admin adds credits.`} />
        <Row bottom={32}>
          <Headline kicker="Out of credits · Dec 21">Your team is out of credits.</Headline>
          <P>
            New questions are paused for everyone in {TEAM.name}. Your files and past answers are safe, and you can still open
            them.
          </P>
          <Callout tone="info" title="We've told your admins">
            Maya Ortiz and Jonah Weiss know, and only they can add credits or change the plan. You don&apos;t need to do
            anything else.
          </Callout>
          <Actions>
            <Button variant="brand" href={`${base}/spark?demo=p100`}>Browse examples, free</Button>
            <TextLink href={`${base}/spark?demo=p100`}>Remind your admins</TextLink>
          </Actions>
        </Row>
        <Community examples={examples} hrefFor={(e) => `${base}/spark/${e.slug}?demo=p100`} reference={reference(0, examples)} title="Still free to explore" />
        <Feedback href={`${base}/spark/feedback?from=team-member-out`} />
        <Footer
          why={`You're getting this because you tried to ask a question in ${TEAM.name} after its credits ran out. We send it once.`}
          manage={[{ label: "Email settings", href: `${base}/spark` }]}
        />
      </EmailDoc>
    ),
  }
})()

export const emails: Email[] = [...steps.map(usageEmail), topUpReceipt, upgradeReceipt, priceChange, teamAdmin80, teamMemberOut]

export const emailMeta: EmailMeta[] = emails.map(({ id, group, name, subject, preheader, to, when, app }) => ({ id, group, name, subject, preheader, to, when, app }))
export const getEmail = (id: string) => emails.find((e) => e.id === id)
export const FROM = "Spark by Graphon <spark@graphon.ai>"
