# Spark: product requirements

**A self-serve, consumer-facing product built on Graphon's technology.**

| | |
|---|---|
| Status | Working concept, built in code. Not an official Graphon project. |
| Written by | Product and design, together |
| Last updated | December 10, 2026 |
| Stack | Next.js 16, React 19, TypeScript, Tailwind 4, shadcn/ui. All data is mocked. |

Spark is a private AI that runs on all of a person's data sources and finds the connections between them. Someone can put their sleep app next to their running app, or anything else they connect, and see what one does to the other. It reads video, audio and photos as well as files and numbers. Nothing is shared between the sources, and personal files are not handed to a third party. It is free to try with no account. This document says what we built, what we assumed in order to build it, why we made the main decisions, and how we would know whether it is working.

**Short on time?** The same plan is told in nine screens, with pictures and live previews, at `/prd` in the running build. This document is the long written version behind it.

Everything below is marked one of three ways:

- **Built**: it exists in this repo and can be clicked through.
- **Decided**: we have made the call, but it is not in the build yet.
- **Assumed**: we needed an answer to keep building and picked one. It needs to be checked.

---

## Contents

1. [Open questions](#1-open-questions)
2. [The research we would have done](#2-the-research-we-would-have-done)
3. [Objective](#3-objective)
4. [Who it is for](#4-who-it-is-for)
5. [Key decisions and why](#5-key-decisions-and-why)
6. [The interface](#6-the-interface)
7. [The free-to-paid path](#7-the-free-to-paid-path)
8. [Credits, running out, and paying](#8-credits-running-out-and-paying)
9. [How we measure success](#9-how-we-measure-success)
10. [What we would test](#10-what-we-would-test)
11. [Assumptions we made to finish the build](#11-assumptions-we-made-to-finish-the-build)
12. [Risks](#12-risks)
13. [Not in scope](#13-not-in-scope)
14. [Rollout](#14-rollout)
15. [What is in this repo](#15-what-is-in-this-repo)

---

## 1. Open questions

We built this without access to users or usage data. These are the eight questions whose answers would change the product most. Open any one to see why it matters, what we assumed in the meantime, how we would find out, and what the answer would change.

<details>
<summary><strong>1. Who shows up, and what do they bring?</strong></summary>

**Why it matters.** Everything else depends on it. A developer testing an API, a team sizing up Enterprise and a parent looking for a birthday video need different first screens, different words and different prices. We also don't know how many visitors arrive with their own data ready, and how many only want to see what the product does.

**What we assumed.** Two audiences, personal and developer, with personal as the default. Most first-time visitors will not have data ready, which is why the sandbox comes first.

**How we would find out.** Referral source and first action for every visitor; a one-question prompt at sign-up ("what brought you here?"); eight to ten interviews with current self-serve users.

**What it would change.** Which tab is the default, what the home screen leads with, and whether landing pages should differ by where someone came from.

</details>

<details>
<summary><strong>2. What do people ask first?</strong></summary>

**Why it matters.** The first question is the clearest evidence of what someone believes the product is for. It could be a search ("find the clip where…"), a question about a trend ("how has my resting heart rate changed?") or a task ("make a one-page summary for my doctor"). Each points at a different product.

**What we assumed.** Search inside your own media is the main use, with questions and tasks close behind. So there is one input and no modes: people describe what they want and the product decides how to get it.

**How we would find out.** Label every first question by intent and by source. This is the single most valuable thing the free tier produces, and it needs no sign-up to collect.

**What it would change.** The starter prompts, the examples in the sandbox, the films and the headline. If one intent dominates, the product should be shaped around it.

</details>

<details>
<summary><strong>3. Will people connect personal data to a product they met two minutes ago?</strong></summary>

**Why it matters.** Without their own data, Spark is a demo. A photo library or a health export is about as personal as data gets, and we are asking for it before any relationship exists.

**What we assumed.** They will, if three things are true: they have already seen a real answer on sample data, the first step is small (one album, not the whole library), and the screen says plainly what is read, where it is kept and how to remove it.

**How we would find out.** A trust test: show the connect dialog cold and ask people what they think happens to their data. Then measure drop-off inside the dialog and how many disconnect within a day.

**What it would change.** The size of the first ask, the copy in the connect dialog, whether an account is required before connecting, and which sources are offered first.

</details>

<details>
<summary><strong>4. Where do people get stuck today?</strong></summary>

**Why it matters.** We are designing a path without knowing where the current one breaks. The loss could be before the first question, at sign-up, while data is being indexed, or after a weak answer. Each has a different fix.

**What we assumed.** The two biggest losses are finding the product in the first place and the wait between adding data and getting a first answer.

**How we would find out.** A funnel from the existing product: visit, first question, sign-up, first answer on own data, return in week two. Then interviews with people who signed up and left, to learn the reason behind the numbers.

**What it would change.** Where the design effort goes first. If indexing time is the problem, the answer is progress and partial results, not a better home screen.

</details>

<details>
<summary><strong>5. Do people understand credits, and what to do when they run out?</strong></summary>

**Why it matters.** Running out with no clear next step is the known pain. But we don't know whether people grasp what a credit is, whether they see the limit coming, or what they do when they hit it: leave, wait for the reset, or look for a way to pay.

**What we assumed.** One credit is one question. People want a warning before the limit, reassurance that nothing is lost at the limit, and one obvious action. We also assume a group exists who need more than 125 credits a week and far fewer than 6,250.

**How we would find out.** Support and sales messages about limits; what people do in the hour after reaching zero; the distribution of monthly usage per account, to see whether the middle group is real.

**What it would change.** The warning thresholds, the wording of the paused state, and whether top-ups are worth building at all.

</details>

<details>
<summary><strong>6. Is there a habit here, or a once-a-year need?</strong></summary>

**Why it matters.** A monthly subscription only makes sense if people come back. Finding one photo for an anniversary is real value, but it is a different business from a weekly look at your training data.

**What we assumed.** It differs by source. Health and fitness data bring people back weekly; photo and video search is occasional but high-value. That is one reason one-time top-ups sit beside the plans.

**How we would find out.** Repeat rate by source over the first eight weeks, and what brings people back: a new question, new data arriving, or an email.

**What it would change.** The pricing model (subscription, packs or both), which sources lead the home screen, and how much the emails should try to bring people back.

</details>

<details>
<summary><strong>7. What is it worth, and what does it cost to serve?</strong></summary>

**Why it matters.** Free by default is only affordable if the cost per visitor is small and known. Paid only works if an answer from your own data is worth more to a person than it costs to produce.

**What we assumed.** Saved answers on the sample data make exploring nearly free. Five free tries and size limits on connected data keep the rest bounded. Top-up prices in the build are placeholders.

**How we would find out.** A cost model with engineering: per question, per GB indexed, per anonymous visitor. A simple willingness-to-pay survey for packs and for Personal.

**What it would change.** The number of free tries, the size of the weekly free amount, the connect limits, and every price on the page.

</details>

<details>
<summary><strong>8. Does self-serve lead to teams and Enterprise?</strong></summary>

**Why it matters.** Spark could be a business of its own, a source of leads for the sales-led product, or both. The answer decides how much the product should push people toward a team plan or a sales conversation.

**What we assumed.** Some self-serve accounts will grow into teams, and team features (roles, SSO, audit logs) stay on the higher plans so the two do not compete.

**How we would find out.** Track accounts that add seats or ask for sales, and where they started. Watch demo requests on the marketing site for any drop after Spark launches.

**What it would change.** How prominent the team and Enterprise paths are inside Spark, and how the two products are described next to each other.

</details>

## 2. The research we would have done

| Method | What it would tell us | Effort |
|---|---|---|
| **Usage data review**: every query, by plan, source and outcome | What people use it for today, and where usage stops | Days |
| **Funnel analysis**: visit → first question → sign-up → day-7 return → paid | Which step loses the most people | Days |
| **8 to 10 interviews** with current self-serve users | Why they came, what they expected, what they did instead | 2 weeks |
| **8 to 10 interviews** with people who signed up and left | The reason behind the drop-off numbers | 2 weeks |
| **Support and sales inbox review** | The words people use for credits, limits and plans | Days |
| **Unmoderated usability test** of this build, 5 to 8 people per audience | Whether the home, the sandbox and the connect step are understood without help | 1 week |
| **Trust test**: show the connect dialog cold, ask what happens to the data | Whether people will connect personal data, and what copy they need | 1 week |
| **Pricing survey** (Van Westendorp or a simple willingness-to-pay ladder) | A starting price for top-ups and whether Personal is priced right | 2 weeks |
| **Competitor teardown**: NotebookLM, Perplexity, Google Photos and Apple Photos search, Dropbox Dash, Rewind-style memory tools | What people already get for free, and what Spark does that they don't | Days |
| **Cost model** with engineering: cost per query, per GB indexed, per anonymous visitor | Whether "free by default" is affordable, and where to cap it | Days |

What we did instead: read Graphon's public site, docs and pricing closely, and looked at how shipped products handle each pattern (home and first run, credit limits, top-ups, upgrade prompts, usage emails, onboarding, billing). Those references are listed on the `/notes` page of the build.

## 3. Objective

**First, learn what's working. Then charge for it.**

Graphon's technology can answer almost anything. Nobody knows yet which everyday problem people will pay it to solve. So Spark starts free and open, and every step on the way in is built to tell us something. It is a learning instrument first and a revenue channel second.

The free product is built to answer three questions:

1. **How much free does it take?** How many free weeks, and how many credits, before someone pays for the first time.
2. **What do people who pay use most?** The sources, searches, dashboards and tools that paying people use and everyone else doesn't.
3. **What do they do just before they pay?** The actions that keep showing up in the days before a first purchase.

Two things follow from that.

- **A growth path.** Someone should be able to arrive, get value, and pay without talking to anyone. Today the route from the marketing site to a working product is hard to find.
- **A viability test.** A free, open product is the fastest way to find out what this is for, because every question a person asks is evidence.

So the design optimises for two things in this order: **how much we learn per visitor**, then **how many of them convert**.

## 4. Who it is for

Two audiences use the same product. We keep them apart in the interface (see decision 5).

| | Personal | Developer and business |
|---|---|---|
| Who | Anyone whose life is spread across apps: sleep, runs, food, photos, video | Teams building on the APIs, from a small shop to a hospital |
| Wants | "Show me how one thing affects another", without giving the data away | Keys, an MCP server, a CLI, storage and predictable usage |
| Brings | Their photo library (from whatever device they use), their health data (Apple Health, Google Health and others), Garmin, Strava, email, spreadsheets | Files, buckets, their own apps and agents |
| Language | Photos, moments, rides, rounds | Endpoints, tokens, buckets, roles |
| First win | One connection between two of their own sources within a few minutes | First successful API call |
| Pays for | More searches, all of their data kept in sync | Volume, seats, roles, support |

The same idea, private insight across sources, carries to work of any size: small businesses, large businesses, supply chains, security cameras, hospitals, police body-cam footage. The larger and more regulated of these are Graphon Enterprise conversations. Spark is where people see what it does first.

## 5. Key decisions and why

### 1. Free is the default, and no sign-up is required
**Built.** A visitor lands in the working product and can ask questions straight away. They get five free tries.

*Why.* A sign-up wall hides the most useful data we could collect: what people try to do before they commit. Without the wall, we see far more first questions, from a wider range of people. It also matches what people now expect from products like this: use first, account later.

*Trade-off.* Anonymous use costs money and invites abuse. We limit it with a small number of tries, saved answers on the examples (decision 8), and size limits on what can be connected without an account.

### 2. Sign-up is asked for only when the free tries run out
**Built.** The request to sign up arrives at the moment the person wants to keep going, and the offer is to keep using it for free: free credits, all of their data, no card.

*Why.* Asking at the point of demonstrated interest converts better than asking at the door, and it tells us something: anyone who signs up has already had at least one useful answer.

### 3. Credits reset every week. Billing is monthly.
**Built.** These are two separate clocks. Credits reset every Monday on every plan, paid ones included. Billing is once a month, or once a year. Signing up gives 25 free credits, and every Monday a free account is back at 25. A paid plan works the same way with a higher limit: 125 a week on Personal, 6,250 on Team, 25,000 on Business. Each is a quarter of the monthly number on graphon.ai today, given a week at a time. Anyone, free or paid, who runs out on a Thursday has the same choice: wait for Monday, or keep going now with a top-up or a bigger plan.

*Why.* A monthly allowance gives a person one reason to come back a month, and gives us one reading a month. A weekly one gives four of each. It also means a heavy day costs someone the rest of a week, never the rest of a month. And keeping one clock for everyone means upgrading changes one thing only: how much you can use each week. It also turns the first question in section 3 into something we can count: the number of free weeks, and credits, before a first purchase. The moment someone chooses between waiting and paying is the most useful thing we can watch, and a weekly reset makes it happen often.

*This replaces* an earlier idea: three more days with a small daily allowance after the free credits ran out. A weekly reset does the same job (nobody is stopped cold for long) with one rule instead of two.

*Open.* The size of the weekly amount (on Free we would test 10, 25 and 50), whether a quarter of the monthly number is right for paid plans, and when credits come back (every Monday for everyone, or seven days from each person's start). See sections 7 and 10. Every number here is a starting point to test.

### 4. The free tier exists to teach us what people use it for
**Decided.** Decisions 1 to 3 are one decision: keep people in the product, and watch. What we record and how we read it is in section 9.

### 5. Separate tabs for Personal and Developer
**Built.** The home panel has two tabs. *Personal* shows your data and sample data. *Developer* shows API keys, the plugin, the MCP server, the CLI and storage.

*Why.* The two audiences need different words. A person looking for a birthday video should never see "S3-compatible endpoint", and an engineer should not have to dig through photo albums to find their key. Splitting them keeps the consumer side free of jargon and gives the technical side the tools, options and workflows they need in one place.

*Trade-off.* A tab is a choice the visitor has to make. Personal is the default, so nobody has to choose in order to start.

### 6. A new brand and product: Spark, by Graphon Labs
**Built** (brand story, logo, design system, brand kit, two short films). The story is at `/brand`: "Your own private AI, for all your data."

*Why.*
- **Focus.** Graphon Labs can stay a research company, and Spark can stay a customer product. Each gets its own voice. Spark's messaging can be simple ("relive every moment") without diluting the research story.
- **Cleaner messaging.** The consumer product does not need to explain graphs, benchmarks or enterprise deployment.
- **Separation of risk.** Consumer terms, privacy commitments and support sit under their own name, apart from the research and enterprise business.

*Assumed.* A brand name by itself does not limit legal liability; that depends on how the company is structured. Whether Spark should be a separate legal entity is a question for counsel, not a design decision. Naming and brand are also the founders' call. This is a proposal.

### 7. Connections are named up front
**Built.** The home screen offers named sources (Photo Library, Health, Garmin, Strava, with Email and Spreadsheets to come) instead of a generic "upload files" box. A source is named for the thing in a person's life, not for one company's app: Photo Library connects from whatever device they are on, and Apple Health is one option under Health. Each connected source gets its own item in the left navigation, and that is where you search it.

*Why.* See section 6. In short: people recognise where their stuff lives much faster than they understand an abstract capability, and which source they pick is the cleanest demand signal we can get.

### 8. Sample data as a sandbox
**Built.** Thirteen sample datasets with scripted, cited answers, covering personal use (a photo library, health, golf, cycling) and work use (a bakery line, a deal room, a NASA spacewalk, studio dailies, game film, lectures, customer calls, a wind farm, a podcast archive).

*Why.* See section 6. The sandbox shows the product working before the visitor has given us anything.

### 9. One composer, no modes
**Built.** There is one input. People are never asked to choose between Search, Answer and Research.

*Why.* Those are API names. A person describes what they want; the product should decide how to get it.

### 10. One unit: credits
**Built.** The live pricing page says "queries". We use "credits" everywhere and explain once that one credit is one question.

*Why.* People need one word for the thing they are running out of. "Credits" also leaves room for actions that cost more than one.

### 11. Running out never loses anything
**Built.** At zero credits, files and past answers stay and can be opened. New questions pause. The screen says exactly that, and offers one action.

*Why.* The fear behind "I'm out of credits" is "have I lost my work?" Answering that first makes the upgrade a calm decision instead of a forced one.

### 12. Top-ups, to fill the gap between plans
**Built as a proposal.** One-time packs of 250, 500 and 1,000 credits. Prices are placeholders.

*Why.* Personal gives 125 credits a week for $25 a month. The next plan gives 6,250 a week for $100. Someone who needs 350 in a busy week has no sensible option today. A top-up is that option, and it is also a lower-commitment first purchase than a subscription.

### 13. Show the math, then recommend one thing
**Built.** The upgrade screen compares a top-up, the next plan and yearly billing using the person's own usage, picks one, and says why in a line.

*Why.* "Upgrade" with no reason reads as a sales push. "You're on pace for 175 credits this week, 50 more than you have, so a $15 pack is cheaper than Team" reads as help.

### 14. Warn at 80% and at zero, nowhere else
**Built.** In-product banners appear at 80% used and when credits run out. There is no banner at 50%: the credit bar already shows that, and a banner that only repeats the bar trains people to ignore banners.

### 15. Checkout is a placeholder
**Built.** No card form, no real payment, no real sign-in. The flow stops at "Continue to checkout (Stripe)".

*Why.* This is a concept. It should never collect real payment details or credentials.

### 16. One design system, in code
**Built.** Every screen is made from the same tokens and components, documented at `/design-system`, in the same stack as the existing app (React, Tailwind, shadcn/ui) so engineering could lift it.

*Why.* A self-serve product is judged in its first minute. The marketing site and the app currently look like two different companies, and the jump between them is part of that first minute.

## 6. The interface

### The shape

Three regions, the same on every screen.

| Region | What it holds | Why |
|---|---|---|
| **Left navigation** | Home, Explore, *Your data* (one item per connected source), Projects, Pinned, Recent, and the account menu | Your sources are the product's main objects, so they are the main navigation |
| **Centre** | The composer and the answer | The one thing the visitor came to do is in the middle and already working |
| **Right panel** | Personal and Developer tabs: sources to connect, sample data, developer tools | Shows what is possible without getting in the way; folds away |

On a phone the left navigation becomes a drawer and the right panel opens as a sheet from a button in the corner.

### The home screen

The first screen is the product, not a page about the product. It has a composer, the named sources you can connect, and sample data you can open in one click. There is no hero, no feature list and no "start free trial" button, because the trial has already started.

### Why there is sandbox data

The sample datasets do four jobs.

1. **Proof before trust.** Connecting a photo library is a big ask. The sandbox lets someone see a real answer, with sources, before they hand over anything.
2. **It shows the one thing that is hard to describe.** A single answer that draws on a video, a PDF and a spreadsheet at once is the product's best moment. It is far easier to show than to explain, so every scripted answer cites at least three sources of different types.
3. **It costs almost nothing.** The first answer on each example can be saved and replayed, so opening one does not spend compute. Anonymous visitors can explore widely for close to zero cost.
4. **It is a signal.** Which example a visitor opens tells us what they hoped the product was for: personal memories, operations, finance, research, media or sport. That is the market-discovery question, answered by a click.

The sandbox also doubles as a set of demos for each industry Graphon already talks about, so the same content serves marketing and sales.

### Why connections are exposed up front

Most products of this kind open with a blank box and "upload files". We lead with named sources for five reasons.

1. **Recognition beats explanation.** "Photo Library" needs no explaining. "Multimodal retrieval over your personal corpus" does.
2. **The source sets the expectation.** If you connect Strava, you already know roughly what you can ask. A blank upload box leaves people wondering what to put in it.
3. **It is the strongest demand signal we have.** Which sources people click, including the ones we have not built, tells engineering what to build next. Each connector is a cheap test.
4. **It makes the product feel like yours.** Each connected source becomes a place in the navigation with its own search. People come back to "my photos", not to "a chat".
5. **Try before sign-up applies here too.** Connecting your own data is free and needs no account, within limits: one album of up to 100 photos and videos, a health or activity export up to 5 GB, one Gmail label up to 1,000 messages, up to 10 spreadsheets. Signing up removes the limits and keeps the data in sync.

**Assumed.** Graphon's public docs describe upload, an S3-compatible API and copying a bucket with the CLI. Every consumer connector in this build is a concept. Which are feasible, and in what order, is an engineering question.

### Answers

Every answer cites its sources. Each citation shows the file type and jumps to the exact place: a timestamp in a video, a page in a PDF, a row in a spreadsheet. Citations are what make an answer checkable, and being checkable is what makes it trustworthy.

### Personal and Developer

The Developer tab holds API keys, the plugin for coding agents, the MCP server, the CLI and S3 storage. All of it draws on the same credit pool as the Personal side, so a developer who prototypes in the interface and then moves to the API sees one balance.

## 7. The free-to-paid path

| Stage | What the person gets | What we ask for | Status |
|---|---|---|---|
| **1. Visitor** | Five free tries, the full sandbox, and their own data within size limits | Nothing | Built |
| **2. Free tries used** | An offer to keep going for free | Sign up (no card) | Built |
| **3. Free account** | 25 free credits, 100 GB, all of their data | A short onboarding: field, what they want to do, where their files are | Built |
| **4. Comes back** | 25 more free credits every Monday | Nothing. At zero, the choice is shown: wait for Monday, or keep going now | Built |
| **5. Out before Monday** | Files and past answers stay; new questions pause until the reset | Top up, or move to Personal | Built (pause, top-up, upgrade) |
| **6. Paying** | Personal, Team or Business, plus top-ups and optional auto top-up | A card, through Stripe | Built as placeholder |

**What each stage teaches us**

| Stage | We learn |
|---|---|
| Visitor | What people ask first, and which sample or source they open |
| Free account | Who they are, what they came to do, and what they connect |
| Comes back | Who returns, how often, and how many free weeks it takes |
| Paying | What paying people use most, and what they did just before |

**Open questions on stage 4**

- How many credits a week? We would test 10, 25 and 50.
- When do they come back: every Monday for everyone, or seven days from each person's start?
- Do unused free credits carry over? We would say no, to keep it simple.

## 8. Credits, running out, and paying

**Built**, all with mocked data.

- **Credit bar and panel.** Always visible. Shows credits used and left this week, the reset day (Monday), where they went, and the day they will run out at the current pace.
- **Banners.** At 80%: what is left, when it will run out, one action. At zero: what still works, what is paused, one action.
- **Out of credits.** Files, past answers and the sandbox still open. New questions pause until a top-up, an upgrade, or Monday's reset. This applies on paid plans too.
- **Get credits.** One dialog that compares a top-up, the next plan and yearly billing against the person's own usage, and recommends one.
- **Top-up flow.** Pick a pack, confirm, placeholder checkout, receipt.
- **Auto top-up.** Off by default. Buys the chosen pack only when credits run out, up to a monthly cap the user sets.
- **Billing and plan.** Current plan, the next bill and the credit reset as two separate rows, usage history by the week, invoices, change plan, payment (links out to Stripe's portal in production).
- **Emails.** Usage at each 20% (80% and 100% at most once a week; the earlier ones once each), a top-up receipt, an upgrade receipt, and two team versions: the admin gets "your team has used 80%", the member gets "your team is out, your admins know".
- **Teams.** The admin is told and can act. The member who hits the limit is told who to ask and that their work is safe.

**Plans** (prices, storage and users from the live pricing page, December 2026; weekly credits are a quarter of its monthly queries)

| Plan | Billed monthly | Credits a week | On graphon.ai today | Storage | Users |
|---|---|---|---|---|---|
| Free | $0 | 25 | 100 a month | 100 GB | 1 |
| Personal | $25 | 125 | 500 a month | 100 GB | 3 |
| Team | $100 | 6,250 | 25,000 a month | 1 TB | 10 |
| Business | $500 | 25,000 | 100,000 a month | 5 TB | Unlimited |
| Enterprise | Contact | Custom | Custom | Custom | Custom |

### Introductory pricing

**Proposed.** While it runs, every paid self-serve plan costs less than its list price. The pricing page is built both ways: `/pricing` with it on, `/pricing/list` without it. `/pricing/rules` is this section as a page, with every price worked out live.

Three rules:

1. **The bigger the plan, the bigger the discount.** Personal 10%, Team 20%, Business 30%, off the list price.
2. **Yearly adds 20 points to each.** 30%, 40% and 50%. This replaces "two months free" (about 17%), which is what yearly saves at list prices.
3. **It can end at any time.** There is no end date and no countdown. The page says so in the notice above the plans and in the first FAQ.

| Plan | List, monthly | Introductory, monthly | List, yearly (two months free) | Introductory, yearly |
|---|---|---|---|---|
| Free | $0 | $0 | $0 | $0 |
| Personal | $25 | $22.50 (10% off) | $250 | $210 (30% off), $17.50 a month |
| Team | $100 | $80 (20% off) | $1,000 | $720 (40% off), $60 a month |
| Business | $500 | $350 (30% off) | $5,000 | $3,000 (50% off), $250 a month |
| Enterprise | Contact | Contact | Contact | Contact |

- **What it does not touch.** Free stays free, Enterprise stays a conversation, and top-ups cost the same for everyone.
- **Why tiered.** A flat discount is worth the most dollars where it is needed least. A rising one makes the next plan up the better deal, which is the move we want people to consider: at list prices Team is four times Personal, on introductory pricing it is about three and a half.
- **How it is shown.** The list price stays on the card, struck through, with the percent off beside it in a tag. The yearly toggle says "Extra 20% off". Prices are never colored and nothing counts down.
- **What happens when it ends.** New sign-ups pay list prices from that day. Someone already subscribed gets an email 30 days before their price changes (drawn at `/emails/price-change`). This is a recommendation, and a decision for the founders.
- **One place in code.** The percentages, the yearly bonus and the notice period are three values in `src/lib/plans.ts`. Every price is worked out from them. One switch beside them (`INTRO_LIVE`) turns it off for the app and the emails; `/pricing` and `/pricing/list` stay as they are so the two can be compared.
- **Where it shows.** The pricing page, sign-up, the upgrade dialog, the billing page, invoices and the receipt email. The top-up or upgrade advice uses the same prices, so the point where the next plan pays off comes sooner: about 420 credits a week for Team, not 510.

Open questions for the founders: the percentages themselves; whether yearly adds 20 points (as built) or multiplies the discount by 1.2 (12%, 24%, 36%); whether a subscriber keeps the introductory price for a set time after it ends; and whether 50% off a yearly Business plan is a price they would honor at volume.

## 9. How we measure success

There are no baselines yet. The first two weeks of real traffic set them. Until then, the numbers we would watch, and what each tells us:

### The one number

**Weekly people who get an answer from their own data.** It counts only real use (not the sandbox), only success (an answer was returned and not immediately abandoned), and it moves when either growth or the product improves.

### Learning metrics (the viability test)

These answer "what is this for?" They matter most in the first three months. Three of them are the questions in section 3, and they come first:

| Question | Measure |
|---|---|
| How much free does it take? | Free weeks and free credits used before a first purchase, per person |
| What do people who pay use most? | Sources, searches, dashboards and tools used by paying accounts, against free ones |
| What do they do just before they pay? | The actions in the seven days before a first purchase, against the same days for people who did not pay |

The rest describe what people think the product is for:

| Metric | What it tells us |
|---|---|
| First questions, grouped by intent (find a moment, ask about a trend, make something, check one thing against another) | What people believe the product does |
| Source mix: which connectors are clicked, connected and searched, including ones not yet built | What to build next |
| Sample datasets opened, by category | Which markets are curious |
| Share of answers with a citation opened | Whether people trust or check the answer |
| Questions with no good answer, by reason | Where the technology falls short |
| Repeat rate by source (do photo users return more than health users?) | Where the habit is |

**How we would know the consumer bet is viable:** one or two use cases show up without prompting, repeat week after week, and are worth more to the person than they cost to serve. If after a fair run the questions stay scattered and nobody returns, that is also an answer.

### Funnel metrics (the growth path)

| Step | Measure |
|---|---|
| Arrive → first question | Share of visitors who ask anything; time to first answer |
| First question → connects own data | Share who connect a source; time to connect; drop-off inside the connect dialog |
| Free tries used → sign-up | Share who sign up when asked |
| Sign-up → week-two return | Share of new accounts that search again in days 8 to 14 |
| Free credits used → next free week | Share who come back after the reset; free weeks used before a first purchase |
| Hit the limit → paid | Share who top up or upgrade within 7 days; which one they choose |
| Paid → retained | Share still paying after 1 and 3 months; second purchase rate for top-ups |
| Self-serve → team or Enterprise | Accounts that add seats or ask for sales |

### Experience metrics (is it any good?)

- Answer rating (thumbs up or down) and the reason given.
- Share of sessions that end on a paused state without a purchase or a return.
- Support contacts about credits, limits or billing, per 1,000 active users. The credits work should push this toward zero.
- Share of users who reach zero credits without having seen the 80% warning.

### Guardrails (what must not get worse)

- **Cost per anonymous visitor** and per free account, against a ceiling agreed with engineering.
- **Abuse:** repeated anonymous sessions from one device, automated traffic.
- **Trust:** data-deletion requests, disconnect rate within a day of connecting, complaints.
- **Email:** unsubscribe and spam-report rate on usage emails.
- **Enterprise:** no drop in demo requests from the marketing site.

### What we would instrument on day one

Every event carries an anonymous visitor id, account id if any, plan, referral source and which tab (Personal or Developer). Events: page opened, example opened, question asked (with intent label, not raw personal content), answer returned, citation opened, answer rated, source clicked, source connected, sign-up prompt shown and taken, banner shown and acted on, credits dialog opened, option chosen, purchase completed, credits paused, returned after pause.

**Assumed.** Recording what people ask is the point of the free tier, and it is also personal data. We would store an intent label and the source type by default, keep raw question text only with clear consent, and say so in plain words at the point of asking.

## 10. What we would test

| Test | Hypothesis | Decides |
|---|---|---|
| **Landing content by referral source** | A visitor from a cycling forum who sees the Strava example first asks a first question more often than one who sees the generic home | Whether to build per-source landing pages, and for which sources |
| **Number of free tries** (3, 5, 10) | More tries raises sign-up quality but lowers sign-up rate | The anonymous allowance |
| **Weekly free credits** (10, 25 or 50; every Monday, seven days after running out, or monthly) | A weekly reset brings more people back and raises paid conversion over a monthly one | Decision 3 |
| **Sign-up timing** (at the door, after the first answer, when tries run out) | Later is better for both volume and learning | Decision 2 |
| **Sandbox first or connections first** on the home screen | Leading with the visitor's own sources raises connection rate; leading with examples raises first-question rate | Home layout |
| **Top-up or plan as the default recommendation** | A pack is an easier first purchase and leads to more upgrades later | Decision 13 |
| **Pack sizes and prices** | There is a price where packs sell without undercutting Personal | Decision 12 |
| **80% warning: banner only, or banner and email** | The email brings back people who are not in the product that day | Email volume |
| **Personal or Developer as the default tab**, by referral source | Visitors from docs or GitHub should land on Developer | Decision 5 |

One test at a time per funnel step, with the guardrails in section 9 checked for each.

## 11. Assumptions we made to finish the build

Each of these is a guess we needed in order to keep going. The full list, with detail, is on the `/notes` page.

**Product and positioning**
- A consumer audience exists for private insight across your own data sources, and it is large enough to matter.
- Spark is a product under Graphon Labs, with its own name and look.
- People will connect personal sources without an account if the limits and the data handling are stated plainly.

**Technology**
- Data can be combined for one person without being shared between their sources or handed to a third party. (Graphon's site says data can live in its cloud, your own VPC or on a device. Which of these Spark uses, and which outside providers touch the data, needs an answer before we promise it.)
- A visitor can query read-only sample data without an account. (Today every API route needs a workspace key.)
- The first answer on each example can be saved and replayed at no cost.
- Consumer connectors (photo libraries, health exports, Garmin, Strava, email, spreadsheets) are feasible. The docs only describe upload and S3-style storage.
- One request can decide between search, answer and research without asking the user.
- Usage can be reported by type, by member and by month.

**Credits and pricing**
- One credit is one question. (The Enterprise API weights actions differently: research costs more than an answer.)
- New questions pause at 100% of the plan. (The API currently stops hard at 200%.)
- At zero credits, files, past answers and the sandbox still work.
- Top-ups can exist, can be bought on any plan, and last 12 months. Sizes and prices are placeholders.
- Yearly billing is ten times the monthly price.
- Upgrading mid-month starts the new plan that day and credits the unused days.
- Team and Business would need their own, larger packs.

**Accounts and billing**
- Free needs no card.
- Stripe handles checkout, cards, tax and invoices.
- Free tries used as a visitor can carry into the new account.
- Auto top-up can use a saved card with a monthly cap.

**Free tier**
- Five anonymous tries is affordable.
- Free credits that come back every week are affordable, and do not teach people to wait instead of pay.

**Communication**
- A usage email at each 20% is not too many. (It may be, for heavy users.)
- An email service and a sending domain exist.

## 12. Risks

| Risk | Why it matters | What we would do |
|---|---|---|
| **Free costs more than it teaches** | Anonymous compute with no ceiling | Saved answers on examples, small try count, size limits, a cost ceiling per visitor, rate limits per device |
| **People will not connect personal data** | The product has no value without it | The sandbox first; one album instead of the whole library; plain statements of what is read, where it is kept and how to remove it |
| **Privacy and regulation** | Photos, health data and email are sensitive; health data in particular carries legal duties in some places | Legal review before any health connector ships; data minimisation; deletion that works; consent for analytics |
| **Connectors are harder than they look** | Each one is an integration, an approval process and ongoing upkeep | Use connector clicks as a demand test first; build the top two |
| **The weekly reset teaches people to wait** | Free forever, a week at a time | Keep the weekly amount small enough that real use outgrows it; measure conversion against a monthly control |
| **Two brands confuse people** | Spark and Graphon Labs, two looks | Clear "by Graphon Labs" line; one shared system underneath |
| **Self-serve undercuts Enterprise** | Cheap plans used by teams who would have bought more | Team features (roles, SSO, audit) stay on higher plans; watch demo requests |
| **No clear use case emerges** | The viability test returns "not yet" | That is a valid result. Set the review date before launch. |
| **Abuse of anonymous access** | Scraping, automated use | Device limits, bot detection, a kill switch for anonymous use |

## 13. Not in scope

- Real payments, real sign-in and real data. Everything is mocked.
- The Enterprise product, on-premise deployment and anything sales-led.
- Native mobile apps. The web build works on a phone.
- Sharing, publishing or collaborating on answers.
- Building the connectors themselves.
- Changes to Graphon Labs' own brand, site or app.

## 14. Rollout

| Phase | What ships | What we learn | Moves on when |
|---|---|---|---|
| **0. Check** | Answers to the open questions and the engineering questions; a cost model | Whether the plan is affordable and feasible | Cost per visitor and the first two connectors are agreed |
| **1. Sandbox** | Home, sample data, free tries, sign-up, events | What people ask, which examples they open | Enough first questions to see patterns |
| **2. Your data** | Upload and the first two connectors; Free plan; credit bar | Whether people connect and return | Week-two return is measurable |
| **3. Paying** | Banners, top-ups, upgrade advice, emails, billing | Whether the path to paid works | First paid cohort reaches month two |
| **4. Tuning** | The tests in section 10 | The right allowance, prices and landing content | Ongoing |

## 15. What is in this repo

A working build of the product described above. All data is local and scripted.

| Route | What it is |
|---|---|
| `/` | The cover page: the objective, then every part of the work in side-scrolling rows of live screens |
| `/prd` | This plan as a presentation: nine screens, one headline and one picture each |
| `/spark` | The home screen: composer, sources, sample data, Personal and Developer tabs |
| `/spark/photo-library` and other examples | A sample dataset with scripted, cited answers |
| `/spark/my/garmin` and other sources | A connected source and its search |
| `/spark/explore` | The gallery of examples |
| `/spark/billing` | Plan, usage history, auto top-up, invoices |
| `/spark/data`, `/spark/connections`, `/spark/api` | Storage and sources, connectors, developer access |
| `/signup` | Sign-up and onboarding |
| `/pricing` | Plans, credits and top-ups |
| `/emails`, `/emails/inbox` | Every email, alone and in an inbox |
| `/brand` | The brand story, the logo, the films and the kit |
| `/design-system` | Color, type, components with every state, page templates for web and mobile |
| `/notes` | Rationale, references, questions for engineering, build log |

A demo switch in the product jumps between states: visitor, last free try, new account on each plan, 20% to 100% used, topped up, and heavy use. Links can carry a state too: `?demo=p80` sets the account, and `?connect=health` opens a source as connected.

**Run it**

```bash
npm install
```

```bash
npm run dev
```

Then open `http://localhost:3000`.

**Also in the repo:** `DESIGN.md`, the written spec for the design system.

---

*Spark is a concept. Graphon and Graphon Labs are the property of their owners; this project is not affiliated with or endorsed by them. Plans and prices are taken from the public pricing page as of December 2026; top-up prices are placeholders.*
