// The plan in data: the objective, how free becomes paid, what we don't know yet and how we find
// out. The cover page (/) and the plan (/prd) both read from here, so each line is written once.
// Every number is a starting point to test, not a finding. Nobody has used this product yet.

import { FREE_QUESTIONS, RESET_LABEL } from "@/lib/demo"
import { getPlan, topUps, usd } from "@/lib/plans"

/** Free credits a signed-up person gets each week. Four weeks of it is the 100 a month Graphon gives today. */
export const WEEKLY_FREE = getPlan("free").credits ?? 0
/** Credits reset on the same day for everyone, free or paid. */
export const RESET_DAY = RESET_LABEL

const personal = getPlan("personal")
const smallestPack = topUps[0]

export const objective = {
  title: "First, learn what’s working. Then charge for it.",
  body: "Graphon’s technology can answer almost anything. Nobody knows yet which everyday problem people will pay it to solve. So Spark starts free and open, and every step on the way in is built to tell us something.",
}

/** The three things the free product exists to tell us. */
export const learn: { q: string; how: string }[] = [
  {
    q: "How much free does it take?",
    how: "How many free weeks, and how many credits, before someone pays for the first time.",
  },
  {
    q: "What do people who pay use most?",
    how: "The sources, searches, dashboards and tools that paying people use and everyone else doesn’t.",
  },
  {
    q: "What do they do just before they pay?",
    how: "The actions that keep showing up in the days before a first purchase.",
  },
]

export type StageId = "visitor" | "signup" | "weekly" | "paid"

/** From first visit to paying, in four steps. `shape` picks the drawing in the chart. */
export const stages: { id: StageId; who: string; gets: string; ask: string; learn: string; status: "Built" | "New" }[] = [
  {
    id: "visitor",
    who: "Just arrived",
    gets: `${FREE_QUESTIONS} free tries`,
    ask: "No account. Nothing to sign.",
    learn: "What people ask first, and which sample or source they open.",
    status: "Built",
  },
  {
    id: "signup",
    who: "Signs up",
    gets: `${WEEKLY_FREE} free credits`,
    ask: "An email, asked for only when the tries run out. No card.",
    learn: "Who they are, what they came to do, and what they connect.",
    status: "Built",
  },
  {
    id: "weekly",
    who: "Comes back",
    gets: `${WEEKLY_FREE} more, every week`,
    ask: `Nothing. Free credits reset every ${RESET_DAY}.`,
    learn: "Who returns, how often, and how many free weeks it takes.",
    status: "Built",
  },
  {
    id: "paid",
    who: "Pays",
    gets: `${personal.credits} credits a week`,
    ask: `${usd(personal.monthly ?? 0)} a month for Personal, or a top-up from ${usd(smallestPack.price)}. Billed monthly; credits still reset every ${RESET_DAY}.`,
    learn: "What paying people use most, and what they did just before.",
    status: "Built",
  },
]

/** The one choice the whole path leads to. */
export const moment = {
  title: `Out of credits on a Thursday. Wait for ${RESET_DAY}, or keep going now?`,
  body: "Everything above leads to this one choice. Waiting costs nothing, so nobody is forced. Paying means the work mattered enough not to wait. Each answer tells us something. A paid plan meets the same moment, with a higher limit.",
  wait: { title: `Wait until ${RESET_DAY}`, body: `Free. ${WEEKLY_FREE} credits come back. Nothing is lost in the meantime.` },
  pay: { title: "Keep going now", body: `A top-up from ${usd(smallestPack.price)}, or Personal at ${usd(personal.monthly ?? 0)} a month.` },
}

/** What we can turn to find the answer. `on` is where each one starts. */
export const dials: { name: string; options: string[]; on: number }[] = [
  { name: "Free tries before sign-up", options: ["3", String(FREE_QUESTIONS), "10"], on: 1 },
  { name: "Free credits a week", options: ["10", String(WEEKLY_FREE), "50"], on: 1 },
  { name: "When credits come back", options: [`Every ${RESET_DAY}`, "7 days after you run out", "7 days from sign-up"], on: 0 },
]

/** Before and after, as two paths a person walks. `wall` marks the step that stops people. */
export const paths: { name: string; note: string; steps: { label: string; wall?: boolean }[] }[] = [
  {
    name: "Today",
    note: "You have to sign up before you can see what it does.",
    steps: [
      { label: "A homepage about the research" },
      { label: "A pricing page" },
      { label: "Sign up", wall: true },
      { label: "A developer console" },
      { label: "Out of credits. Now what?", wall: true },
    ],
  },
  {
    name: "With Spark",
    note: "You are using it before anyone asks you for anything.",
    steps: [
      { label: "Land in the product" },
      { label: "Ask. Get an answer." },
      { label: "Sign up to keep going" },
      { label: "Free credits every week" },
      { label: "Pay when free isn’t enough" },
    ],
  },
]

/** The calls already made, each with the screen that shows it. */
export const calls: { title: string; why: string; href: string; screen: string }[] = [
  {
    title: "No sign-up wall.",
    why: "A wall hides what people try first. Without it, every visitor teaches us something.",
    href: "/spark?demo=anonymous",
    screen: "Home, as a visitor",
  },
  {
    title: "Free comes back every week.",
    why: "A weekly reset gives people a reason to return, and gives us four chances a month to see what they do.",
    href: "/spark?demo=new-free",
    screen: "Home, new account",
  },
  {
    title: "Your sources, by name.",
    why: "People know where their photos and their health data live. Each source they pick tells us what to build next.",
    href: "/spark/connections",
    screen: "Connections",
  },
  {
    title: "Try it on sample data first.",
    why: "A real answer, with its sources, before anyone hands over their own data. It costs almost nothing to serve.",
    href: "/spark/explore",
    screen: "Sample data",
  },
  {
    title: "Running out is never a dead end.",
    why: "A warning at 80%. Nothing lost at zero. One clear next step, with the math shown.",
    href: "/spark/photo-library?demo=p100",
    screen: "Out of credits",
  },
  {
    title: "A name of its own: Spark.",
    why: "Graphon Labs stays the research company. Spark talks to everyone else, in plain words.",
    href: "/brand",
    screen: "Brand story",
  },
]

/** What we don't know, and how we are going to change that. */
export const unknowns: { q: string; guess: string; plan: string; when: string }[] = [
  {
    q: "How much free it takes before someone pays.",
    guess: `${FREE_QUESTIONS} tries, then ${WEEKLY_FREE} credits a week.`,
    plan: `Run the weekly amount at 10, ${WEEKLY_FREE} and 50. Count the free weeks before each first payment.`,
    when: "Phase 3",
  },
  {
    q: "What people who pay use most.",
    guess: "Their own connected sources, more than the samples.",
    plan: "Tag every action with its feature. Compare people who pay with everyone else, every week.",
    when: "Phase 3",
  },
  {
    q: "What people do just before they pay.",
    guess: "They run out twice in one week, on something they connected themselves.",
    plan: "Keep the last ten actions before every first purchase. Look for the ones that repeat.",
    when: "Phase 3",
  },
  {
    q: "Who shows up, and what they ask first.",
    guess: "Mostly people with photos, video and health data. Developers second.",
    plan: "Label every first question by what it is for and which source it touches. This needs no sign-up.",
    when: "Phase 1",
  },
  {
    q: "Whether people will connect personal data to a product they just met.",
    guess: "They will, if the first step is small: one album, not the whole library.",
    plan: "Show the connect step cold to eight people. Then measure where people leave it.",
    when: "Phase 2",
  },
  {
    q: "What free costs us to serve.",
    guess: "Close to nothing on sample data. Unknown on a person’s own data.",
    plan: "Build a cost model with engineering: per question, per gigabyte, per visitor. It sets every number on this page.",
    when: "Phase 0",
  },
]

export const alsoWatching = "Also watching: whether this is a weekly habit or a once-a-year need, by source, and whether self-serve accounts grow into teams."

/** The one number, and the four behind it. */
export const success = {
  number: "People who get an answer from their own data, each week.",
  why: "It only counts real use, and it only moves when the product is working.",
  behind: [
    { name: "Visitors who ask a first question", tells: "Is the front door open?" },
    { name: "Sign-ups who return in week two", tells: "Is there a habit?" },
    { name: "Free weeks before a first payment", tells: "How much free does it take?" },
    { name: "People who pay within 7 days of running out", tells: "Does the moment work?" },
  ],
  guardrail: "One guardrail: the cost of a free user stays under a ceiling agreed with engineering.",
}

export const phases: { n: string; name: string; ships: string; learn: string }[] = [
  { n: "0", name: "Check", ships: "A cost model and answers from engineering.", learn: "Whether free is affordable." },
  { n: "1", name: "Try", ships: "Home, sample data, free tries, sign-up.", learn: "What people ask first." },
  { n: "2", name: "Connect", ships: "The first two sources. Weekly free credits.", learn: "Who connects, who comes back." },
  { n: "3", name: "Pay", ships: "Warnings, top-ups, upgrades, emails, billing.", learn: "What it takes to convert." },
  { n: "4", name: "Tune", ships: "One test at a time on the dials.", learn: "The right numbers." },
]
