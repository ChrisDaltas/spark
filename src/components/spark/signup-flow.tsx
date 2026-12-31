"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Mail, X } from "lucide-react"
import { cn } from "cn"
import { SparkMark, SparkWordmark } from "@/components/brand/spark-logo"
import { planPricing } from "@/components/plan-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChoiceGroup, ChoiceItem, ChoicePrice } from "@/components/ui/choice"
import { FileChip } from "@/components/ui/file-chip"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { OptionCard, OptionChip, OptionGroup } from "@/components/ui/option"
import { Segmented, SegmentedItem, SegmentedNote } from "@/components/ui/segmented"
import { fieldOptions, saveProfile, sourceOptions, suggestPlan, useOptions } from "@/lib/profile"
import { getPlan, INTRO_TERMS, INTRO_YEARLY_BONUS, usd, YEARLY_MONTHS_FREE, type BillingInterval, type PlanId } from "@/lib/plans"

// Sign-up, Perplexity-style: one full screen, one question at a time, earlier answers stacked
// faded above the current one, then a plan. Nothing is collected: the account buttons are
// placeholders, answers stay in this browser, and paid plans stop at a Stripe placeholder.

type Step = "account" | "welcome" | "fields" | "uses" | "sources" | "plan" | "checkout" | "done"

const QUESTIONS = {
  fields: "Which of these best describes your work?",
  uses: "What do you want Spark to do?",
  sources: "Where do your files live today?",
} as const

const SIGNUP_PLANS: PlanId[] = ["free", "personal", "team"]

/** ⌘↵ on the primary button, from sm up. */
function Shortcut() {
  return (
    <span aria-hidden className="hidden text-xs font-normal sm:inline">
      ⌘↵
    </span>
  )
}

/** An earlier answer, Perplexity-style: the question in muted ink (no fading, so it keeps 4.5:1), the answer in a bubble on the right. */
function Answered({ question, answer, onEdit }: { question: string; answer: string; onEdit: () => void }) {
  return (
    <button
      type="button"
      onClick={onEdit}
      className="group grid w-full cursor-pointer gap-2 text-left"
    >
      <span className="type-body-sm text-muted-foreground transition-colors group-hover:text-foreground group-focus-visible:text-foreground">{question}</span>
      <span className="max-w-[85%] justify-self-end rounded-lg rounded-br-xs bg-accent px-3.5 py-2 type-body-sm">
        {answer}
        <span className="sr-only">. Change this answer.</span>
      </span>
    </button>
  )
}

/** Shared header for each screen: a title that takes focus when the step changes, and one line. */
function StepTitle({ children, lead, size = "lg" }: { children: React.ReactNode; lead?: React.ReactNode; size?: "lg" | "xl" }) {
  const ref = React.useRef<HTMLHeadingElement>(null)
  React.useEffect(() => {
    ref.current?.focus({ preventScroll: true })
  }, [])
  return (
    <div className="grid gap-2">
      <h1 ref={ref} tabIndex={-1} className={cn(size === "xl" ? "type-heading-xl" : "type-heading-lg", "outline-none")}>
        {children}
      </h1>
      {lead && <p className="type-body text-muted-foreground">{lead}</p>}
    </div>
  )
}

/** The two welcome cards: a title, one line, and one small piece of the product. No box inside a box. */
function WelcomeCards() {
  const card = "grid content-start gap-5 rounded-lg border bg-card p-5"
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className={card}>
        <div aria-hidden className="flex gap-1.5">
          <FileChip kind="video">Video</FileChip>
          <FileChip kind="pdf">PDF</FileChip>
          <FileChip kind="data">Sheet</FileChip>
        </div>
        <div className="grid gap-1">
          <h2 className="type-heading-sm">Ask across every kind of file</h2>
          <p className="type-body-sm text-muted-foreground">One answer from all of them.</p>
        </div>
      </div>
      <div className={card}>
        <div aria-hidden className="flex">
          <FileChip kind="pdf">Oven manual · p. 87</FileChip>
        </div>
        <div className="grid gap-1">
          <h2 className="type-heading-sm">Every answer shows its sources</h2>
          <p className="type-body-sm text-muted-foreground">Jump to the page, second or row.</p>
        </div>
      </div>
    </div>
  )
}

export function SignupFlow({ initialPlan, initialBilling, signIn = false, intro = false }: { initialPlan?: PlanId; initialBilling: BillingInterval; signIn?: boolean; /** Came from /pricing on introductory pricing. */ intro?: boolean }) {
  const router = useRouter()
  const [step, setStep] = React.useState<Step>("account")
  const [fields, setFields] = React.useState<string[]>([])
  const [uses, setUses] = React.useState<string[]>([])
  const [other, setOther] = React.useState("")
  const [sources, setSources] = React.useState<string[]>([])
  // A plan picked on /pricing comes along; otherwise the answers suggest one (until the person picks).
  const [picked, setPicked] = React.useState<PlanId | null>(initialPlan && initialPlan !== "enterprise" ? initialPlan : null)
  const [interval, setInterval] = React.useState<BillingInterval>(initialBilling)

  const suggestion = suggestPlan(uses)
  const plan = getPlan(picked ?? suggestion.plan)
  const planIds = plan.id === "business" ? [...SIGNUP_PLANS, "business" as PlanId] : SIGNUP_PLANS
  const paid = (plan.monthly ?? 0) > 0

  const labels = {
    fields: fields.map((id) => fieldOptions.find((f) => f.id === id)?.label).filter(Boolean).join(", "),
    uses: [...uses.map((id) => useOptions.find((u) => u.id === id)?.title), other.trim() || undefined].filter(Boolean).join(", "),
    sources: sources.map((id) => sourceOptions.find((s) => s.id === id)?.label).filter(Boolean).join(", "),
  }

  // Every way in on the first screen goes to the same place: nothing is checked or kept.
  const enter = signIn ? () => router.push("/spark?demo=p40") : () => setStep("welcome")

  function finish() {
    saveProfile({ fields, uses, other: other.trim() || undefined, sources, plan: plan.id })
    setStep("done")
    // A beat to read "Setting up", then the new workspace.
    window.setTimeout(() => router.push(`/spark?demo=new-${plan.id}`), 900)
  }

  const next: Partial<Record<Step, () => void>> = {
    welcome: () => setStep("fields"),
    fields: () => setStep("uses"),
    uses: () => setStep("sources"),
    sources: () => setStep("plan"),
    plan: () => (paid ? setStep("checkout") : finish()),
    checkout: finish,
  }
  const back: Partial<Record<Step, Step>> = { fields: "welcome", uses: "fields", sources: "uses", plan: "sources", checkout: "plan" }

  // ⌘↵ / Ctrl+↵ runs the step's primary action. Re-subscribed every render so it sees current answers.
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && next[step]) {
        e.preventDefault()
        next[step]!()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  })

  // Earlier answers, stacked above the current question. The plan is its own screen, as in Perplexity.
  const history = (["fields", "uses", "sources"] as const)
    .slice(0, step === "uses" ? 1 : step === "sources" ? 2 : 0)
    .map((id) => ({ id, question: QUESTIONS[id], answer: labels[id] || "Skipped" }))

  const footer = (primary: React.ReactNode) => (
    <div className="mt-8 flex items-center justify-between gap-3">
      {back[step] ? (
        <Button variant="ghost" onClick={() => setStep(back[step]!)}>
          <ArrowLeft className="translate-y-px" /> Back
        </Button>
      ) : (
        <span />
      )}
      {primary}
    </div>
  )

  const nextButton = (chosen: number) =>
    footer(
      <Button size="lg" onClick={next[step]}>
        {chosen > 0 ? "Next" : "Skip"} <Shortcut />
      </Button>
    )

  return (
    <div className="glow flex min-h-dvh flex-col bg-background">
      <header className="flex h-14 shrink-0 items-center justify-between px-4 sm:px-6">
        <Link href="/spark" aria-label="Spark, home" className="inline-flex h-9 items-center px-1.5">
          <SparkWordmark />
        </Link>
        <Button asChild variant="ghost" size="icon" aria-label="Close sign-up">
          <Link href="/spark">
            <X />
          </Link>
        </Button>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-5 py-10 sm:px-8">
        <div
          key={step}
          className={cn(
            "w-full animate-in fade-in slide-in-from-bottom-2 duration-300",
            step === "welcome" ? "max-w-chat" : "max-w-155"
          )}
        >
          {history.length > 0 && (
            <div className="mb-10 grid gap-6">
              {history.map((h) => (
                <Answered key={h.id} question={h.question} answer={h.answer} onEdit={() => setStep(h.id)} />
              ))}
            </div>
          )}

          {step === "account" && (
            <div className="mx-auto grid w-full max-w-110 gap-6 rounded-xl border bg-card p-6 sm:p-8">
              <div className="grid justify-items-center gap-6 text-center">
                <SparkMark className="size-9" />
                <StepTitle lead={signIn ? "Welcome back." : "Free to start. No card needed."}>
                  {signIn ? "Sign in to Spark" : "Create your Spark account"}
                </StepTitle>
              </div>
              <div className="grid gap-3">
                {["Continue with Google", "Continue with Microsoft"].map((label) => (
                  <Button key={label} variant="outline" size="lg" className="h-12 w-full" onClick={enter}>
                    {label}
                  </Button>
                ))}
              </div>
              <div aria-hidden className="flex items-center gap-3 type-label">
                <span className="h-px flex-1 bg-border" />
                or
                <span className="h-px flex-1 bg-border" />
              </div>
              <form
                className="grid gap-3"
                onSubmit={(e) => {
                  e.preventDefault()
                  enter()
                }}
              >
                <div className="grid gap-1.5">
                  <Label htmlFor="signup-email">Email</Label>
                  <Input id="signup-email" type="email" autoComplete="off" placeholder="you@example.com" className="h-12" />
                </div>
                <Button type="submit" variant="brand" size="lg" className="h-12 w-full">
                  <Mail /> Continue with email
                </Button>
              </form>
              <p className="text-center type-label">
                Concept: these buttons don&rsquo;t sign in to anything. You&rsquo;ll continue as Maya Ortiz, a sample account.
              </p>
              <p className="border-t pt-5 text-center type-body-sm text-muted-foreground">
                {signIn ? "New to Spark? " : "Already have an account? "}
                <Link href={signIn ? "/signup" : "/signup?mode=signin"} className="font-medium text-foreground underline hover:decoration-2">
                  {signIn ? "Create an account" : "Sign in"}
                </Link>
              </p>
            </div>
          )}

          {step === "welcome" && (
            <div className="grid gap-8">
              <div className="grid justify-items-center gap-4 text-center">
                <p className="type-label">Welcome to Spark</p>
                <StepTitle size="xl" lead="Connect your sources. Ask across all of them. Your data stays private, and every answer shows where it came from.">
                  See how all your data connects
                </StepTitle>
              </div>
              <WelcomeCards />
              <div className="grid justify-items-center gap-3">
                <Button size="lg" onClick={next.welcome} className="min-w-50">
                  Get started <Shortcut />
                </Button>
                <p className="type-label">Three quick questions, then pick a plan</p>
              </div>
            </div>
          )}

          {step === "fields" && (
            <>
              <StepTitle lead="Choose all that apply. We'll start you with sample data from your field.">{QUESTIONS.fields}</StepTitle>
              <OptionGroup value={fields} onValueChange={setFields} aria-label={QUESTIONS.fields} className="mt-6 flex flex-wrap gap-2">
                {fieldOptions.map((f) => (
                  <OptionChip key={f.id} value={f.id}>
                    {f.label}
                  </OptionChip>
                ))}
              </OptionGroup>
              {nextButton(fields.length)}
            </>
          )}

          {step === "uses" && (
            <>
              <StepTitle lead="Choose all that apply.">{QUESTIONS.uses}</StepTitle>
              <OptionGroup value={uses} onValueChange={setUses} aria-label={QUESTIONS.uses} className="mt-6 grid gap-2 sm:grid-cols-2">
                {useOptions.map((u) => (
                  <OptionCard key={u.id} value={u.id} title={u.title} description={u.description} />
                ))}
              </OptionGroup>
              <label htmlFor="signup-other" className="sr-only">
                Something else
              </label>
              <Input id="signup-other" value={other} onChange={(e) => setOther(e.target.value)} placeholder="Something else…" className="mt-2" />
              {nextButton(uses.length + (other.trim() ? 1 : 0))}
            </>
          )}

          {step === "sources" && (
            <>
              <StepTitle lead="We'll put those first on Connections. Nothing connects until you say so.">{QUESTIONS.sources}</StepTitle>
              <OptionGroup value={sources} onValueChange={setSources} aria-label={QUESTIONS.sources} className="mt-6 flex flex-wrap gap-2">
                {sourceOptions.map((s) => (
                  <OptionChip key={s.id} value={s.id} className="pl-2">
                    <span aria-hidden className="inline-flex size-6 items-center justify-center rounded-full border border-edge bg-background text-[length:var(--text-micro)] font-medium text-foreground">
                      {s.mark}
                    </span>
                    {s.label}
                  </OptionChip>
                ))}
              </OptionGroup>
              {nextButton(sources.length)}
            </>
          )}

          {step === "plan" && (
            <>
              <StepTitle lead="Change it any time. Credits reset every Monday; 1 credit = 1 question.">Pick a plan</StepTitle>
              <Segmented value={interval} onValueChange={(v) => setInterval(v as BillingInterval)} aria-label="Billing" className="mt-6">
                <SegmentedItem value="monthly">Monthly</SegmentedItem>
                <SegmentedItem value="yearly">
                  Yearly <SegmentedNote>{intro ? `Extra ${INTRO_YEARLY_BONUS}% off` : `${YEARLY_MONTHS_FREE} months free`}</SegmentedNote>
                </SegmentedItem>
              </Segmented>
              <ChoiceGroup value={plan.id} onValueChange={(v) => setPicked(v as PlanId)} aria-label="Plan" className="mt-4">
                {planIds.map((id) => {
                  const p = getPlan(id)
                  const price = planPricing(p, interval, intro)
                  return (
                    <ChoiceItem
                      key={id}
                      value={id}
                      title={p.name}
                      badge={id === suggestion.plan ? <Badge variant="brand">Suggested</Badge> : null}
                      description={`${p.creditsLabel} · ${p.storage} · ${p.users}`}
                      aside={<ChoicePrice amount={usd(price.price ?? 0)} was={price.was !== undefined ? usd(price.was) : undefined} note={price.period} off={price.off ? `${price.off}% off` : undefined} />}
                    />
                  )
                })}
              </ChoiceGroup>
              <p className="mt-4 flex items-start gap-2.5 type-body-sm text-muted-foreground">
                <SparkMark className="mt-0.5 size-4 text-foreground" />
                <span>
                  <span className="text-foreground">Suggested: {getPlan(suggestion.plan).name}.</span> {suggestion.reason}
                </span>
              </p>
              <p className="mt-2 type-body-sm text-muted-foreground">
                Need more?{" "}
                <Link href={intro ? "/pricing" : "/pricing/list"} className="text-foreground underline hover:decoration-2">
                  Compare all plans
                </Link>
                , including Business and Enterprise.
              </p>
              {footer(
                <Button variant="brand" size="lg" onClick={next.plan}>
                  {paid ? `Continue with ${plan.name}` : "Continue with Free"} <Shortcut />
                </Button>
              )}
            </>
          )}

          {step === "checkout" && (
            <>
              <StepTitle lead="One step left: payment, on Stripe.">Check out</StepTitle>
              <div className="mt-6 grid gap-1 rounded-lg border bg-card px-5 py-4">
                <p className="type-label">You picked</p>
                <p className="flex flex-wrap items-baseline gap-x-3">
                  <span className="type-heading-md">{plan.name}</span>
                  <span className="type-body-sm text-muted-foreground">
                    {usd(planPricing(plan, interval, intro).price ?? 0)} {planPricing(plan, interval, intro).period}, billed {interval}
                  </span>
                </p>
                <p className="type-body-sm text-muted-foreground">
                  {plan.creditsLabel} · {plan.storage} · {plan.users}
                </p>
                {planPricing(plan, interval, intro).off ? (
                  <p className="mt-2 border-t pt-3 type-body-sm text-muted-foreground">
                    <span className="text-foreground">Introductory price: {planPricing(plan, interval, intro).off}% off</span> the{" "}
                    {usd(planPricing(plan, interval, intro).was ?? 0)} list price. {INTRO_TERMS}
                  </p>
                ) : null}
              </div>
              <p className="mt-4 type-label">
                In the product this opens Stripe Checkout. In this concept nothing is charged and no card is asked for: you go straight to your workspace.
              </p>
              {footer(
                <Button variant="brand" size="lg" onClick={next.checkout}>
                  Continue to checkout <span className="hidden sm:inline">(Stripe)</span> <Shortcut />
                </Button>
              )}
            </>
          )}

          {step === "done" && (
            <div role="status" className="grid justify-items-center gap-4 text-center">
              <SparkMark thinking className="size-9" />
              <p className="type-heading-md">Setting up your workspace…</p>
            </div>
          )}
        </div>
      </main>

      {/* Ink, not muted: it sits on the brightest part of the glow. */}
      <footer className="shrink-0 px-5 pb-5 text-center type-label text-foreground">Nothing you enter here is collected.</footer>
    </div>
  )
}
