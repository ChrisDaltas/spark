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
    change: "Introductory pricing, as a second version of the page. Each paid plan shows its list price struck through, the percent off in a tag and the lower price: 10% on Personal, 20% on Team, 30% on Business, and 20 points more on yearly. /pricing has it on; /pricing/list is the page without it.",
    why: "A way to test price without changing the list. The discount grows with the plan, so the next plan up is the better deal. It has no end date and the page says it can end at any time, so there is no countdown to fake.",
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
    why: "Personal is 125 credits a week; Team is 6,250. There is nothing for someone who needs 350 this week.",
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

// The Spark home, the example chat and the credit bar: what each choice is for.
const sparkDecisions = [
  {
    change: "Spark is the consumer product: connect your photo library, your videos or your watch, then describe what you're looking for. Results inside photos and video come back as the moments themselves, cued to the second. The first sample is a family camera roll: \"Every video of the kids blowing out their birthday candles\" returns 6 clips from 8,412 files.",
    why: "That search is impossible in the Photos app: none of those videos is named, captioned or in an album. It's the clearest way to show what Graphon's indexing does for a person, not a developer. Today's Spark opens on a developer checklist (install the plugin, sign in your coding agent, add data); here, the first screen is the search box and your data is one click away.",
  },
  {
    change: "Sign-up is the first screen of the product, Perplexity-style: account, a welcome that shows what Spark does, three quick questions (your work, what you want it to do, where your files live), then a plan.",
    why: "Every answer is used right away: your field puts its sample data and starter questions first, \"share with my team\" or \"build on it\" suggests Team or Personal with a one-line reason, and your file sources go first on Connections. A plan picked on /pricing arrives preselected.",
  },
  {
    change: "\"Try Spark\" is the filled button in the site's top bar. \"Book a demo\" becomes the outline.",
    why: "On the live site the filled button is always \"Book a demo\". For self-serve, the product is the pitch.",
  },
  {
    change: "Spark opens straight into the product: a prompt, then examples from the community. No sign-up wall.",
    why: "People judge this kind of tool by using it. The examples show what it is for before anyone has to bring data.",
  },
  {
    change: "Every example opens with a saved, cited answer, free. A visitor then gets five free tries.",
    why: "The first answer is the moment it clicks: one answer drawn from video, a PDF and a spreadsheet. Saved answers cost nothing to serve.",
  },
  {
    change: "Connecting your own data is free and needs no account: one album of up to 100 photos, or a health export. Sign-up is asked for at one point only, when the five free tries run out.",
    why: "The goal is for people to try it on their own data and see the value, not to collect sign-ups. By the time the ask comes, they have made something from their own photos, and an account gives something back (all of the library, 100 credits). Changed Dec 9: bringing your own files used to need an account.",
  },
  {
    change: "The app is three columns: a side nav on the left, the conversation in the middle, and a right pane that follows what you type (the Mindtrip and Luma pattern).",
    why: "The right pane is where results land, so the conversation never has to scroll away to show them.",
  },
  {
    change: "The side nav is for your work: New Spark, Explore, Projects, Pinned and Recent, then Workspace (Data sources, Connections, API), with the account at the foot. Pricing, the credit bar and sign-up sit in a top bar.",
    why: "It's how ChatGPT and Claude split it, so it reads at once: the left is your work, the top is your plan. Your chats come first; the workspace pages are visited less.",
  },
  {
    change: "No modes. Spark has one composer: you type a question and get an answer with its sources. Ask, Search and Research are gone from the nav and the composer, and so is the word \"Ask\" as a label.",
    why: "\"Ask\" as a label didn't mean anything to a person; it named an API, not something they'd want. Every answer already opens the clip, page or row it came from, which is what Search would give. Research can come back later as one option on the composer if it earns its place.",
  },
  {
    change: "Spark wears a tool surface: the same palette and type, with 6px corners, quiet gray edges instead of ink, hairline structure, no cyan stripe on menus and no hard offset shadow. Marketing pages keep paper and ink.",
    why: "Spark is software people work in for hours, not a page they read once, and the paper look made it feel like a brochure. It's one switch on <html> (data-surface=\"tool\"); components read --radius, --edge and the shadow variables, so feature code is the same on both surfaces. Cyan stays for what Graphon remembers: credit bars, citations, the one brand button.",
  },
  {
    change: "Every color is a named step on a ramp. One warm neutral (sand, 14 steps) serves light and dark; eight hues share five steps; tokens point at steps and components use tokens. Light cards, the side nav and controls are now one shade (sand-50), the dark page is ink itself, and a hue's solid is the same in both themes.",
    why: "The system had 116 colors and many were copies a step apart: three near-whites for page, card and control, two for hover. Hex values in the stylesheet made it free to add one more, so they kept arriving. With names, a new color has to be a new step in one visible list, and the lint check fails on a value anywhere else. Graphon's own pastels and cyan paint are kept exactly, as closed sets.",
  },
  {
    change: "No all-caps labels in Spark. Group titles, column heads and keys read in sentence case.",
    why: "Caps labels are part of the printed, editorial look; in a tool they shout. The tool surface turns type-key to sentence case, so no copy changed.",
  },
  {
    change: "The nav's groups (Projects, Pinned, Recent, Workspace) fold away with a small chevron, and stay the way you left them.",
    why: "As the lists grow, people hide what they don't use. Claude, ChatGPT and Linear all let you fold sections.",
  },
  {
    change: "Spark has its own logo, used the way Claude uses its own: the wordmark alone in the top-left corner; the spark mark beside the home heading, under the latest answer, turning while Spark reads files, at the top of the collapsed rail, and as the tab icon. The nav footer says \"Spark by Graphon Labs\".",
    why: "Graphon Labs is to Spark what Anthropic is to Claude: neither app puts the company in its header. The mark is Spark's voice, so it shows up where Spark is speaking or working, not as a badge in the corner.",
  },
  {
    change: "A functional status palette: green means go (plenty left, paid), yellow means slow down (80% used), red means stop (out of credits, errors), blue is information. Each has a fill and a darker shade for text.",
    why: "The old status colors were the site's chalky tones: tasteful, but an 80% warning and a healthy bar looked alike. Usage is the one place people need to read state at a glance, so it uses the colors everyone already knows. Credit bars are now green until 80%.",
  },
  {
    change: "No more cyan paint gradient on buttons, tags or notes. The recommended action is a solid ink button; \"Most popular\" and \"Recommended\" are ink tags.",
    why: "Text on the textured cyan gradient was hard to read. Cyan stays as a flat color for the Spark mark and for credit just added, never behind text.",
  },
  {
    change: "Light, Dark or Match system, in the account menu. Match system is the default.",
    why: "A tool people keep open all day should follow their system. The choice is applied before the first paint, so dark never flashes paper.",
  },
  {
    change: "A chat is a Spark: the button is \"New Spark\", and pinned and recent chats are pinned and recent Sparks.",
    why: "One name for the product and the thing you make with it, the way a Notion page or a Figma file works. It also gives the internal name a job in the UI.",
  },
  {
    change: "Data sources, Connections and API get their own pages. Connections lists what the docs describe today (Amazon S3 with the CLI, upload, the S3-compatible API) and marks Drive, Dropbox, OneDrive, Box, Zoom, a YouTube channel and a website as Concept.",
    why: "Perplexity, Mistral and Dropbox Dash all keep connectors in a grid of cards with a status and one button. Marking the ones Graphon doesn't have keeps the page honest while showing where they'd go.",
  },
  {
    change: "The API page shows keys masked (\"•••• 3f9a\"), the plugin, the MCP server and the CLI with copy lines, the four endpoints, and the same credit meter as Billing.",
    why: "WorkOS, Cohere and Firecrawl all show keys masked with role and last used. Putting the credit meter here says plainly that the API and the app spend one pool.",
  },
  {
    change: "The side nav collapses to a 56px icon rail and can be dragged from 200 to 520 wide. Right panes (Sources, Community) can be dragged too. Widths are kept between visits.",
    why: "Long Spark titles need room some days and the conversation needs it on others. Contra and Spellbook use the same rail: the toggle at the top, New first, names in tooltips.",
  },
  {
    change: "The conversation never gets narrower than 480. Drag the nav past that and it goes over the conversation; click into the conversation and the nav steps back; click the nav and it comes back out.",
    why: "A wide nav is for scanning your Sparks, not for reading answers beside it. Stepping back on its own means nobody has to drag it back to get on with the chat.",
  },
  {
    change: "On the home, community examples fill the right pane with tag chips (All, Operations, Finance…), not a grid under the fold.",
    why: "Examples are how a visitor learns what Spark is for, so they sit at the same level as the prompt. The chips give the gallery a way in by field, with counts so empty ones never show.",
  },
  {
    change: "The pane answers the composer: from two letters it narrows to matching examples, and Enter opens the closest one. A pasted link shows the build-from-a-link concept there.",
    why: "Typing gets an immediate, useful response even with no account and no data. Most first questions are close to an example that already has a cited answer.",
  },
  {
    change: "Inside an example the pane becomes Sources: \"Reading 2 files…\" while an answer is worked out, then the cited files numbered, with the first one open at the cited page, row or timestamp. Any citation in the chat jumps the pane to its file.",
    why: "The difference from a chatbot is the sources. Showing them being read, then opened at the exact spot, makes \"one answer from video, a PDF and a spreadsheet\" visible instead of claimed.",
  },
  {
    change: "Both panes can be hidden. On phones the pane's content follows the composer on the home, and an example gets a Chat / Sources switch.",
    why: "A narrow screen can't hold three columns; the order of reading (question, then results) stays the same.",
  },
  {
    change: "A credit bar sits in the top bar at all times, next to Pricing, showing the percentage used. The exact count is in the panel it opens.",
    why: "The named pain is running out without warning. If where you stand is always visible, there is no surprise to manage. A percentage reads at a glance on any plan; \"63 / 125\" made you do the sum.",
  },
  {
    change: "Clicking the credit bar slides a panel in from the right: credits left, projected run-out date, where they went, top up or upgrade.",
    why: "Everything about credits in one place, without leaving the conversation you are in.",
  },
  {
    change: "\"Top up\" and \"Upgrade plan\" open one dialog, Get more credits, from the credit panel and from the out-of-credits message in the chat.",
    why: "Before this, the only way to more credits was the pricing page. When someone runs out they are in the middle of a question; they should be able to fix it there.",
  },
  {
    change: "The dialog puts a top-up, the next plan and the next plan yearly side by side, recommends one, and gives the reason in numbers.",
    why: "Upgrade options based on usage, as asked: \"You're on pace for about 175 credits this week, 50 more than you have. A 250-credit pack covers that for $15. Team only costs less once you need about 420 a week.\"",
  },
  {
    change: "The advice is honest. Someone 190 credits short is told to top up; Team is recommended only when the maths says so.",
    why: "Pushing a $100 plan on a $15 problem wins once and costs trust. A heavy user on pace for 815 a week is told Team is cheaper than topping up ($80 a month on introductory pricing against about $157.50).",
  },
  {
    change: "Auto top-up is a checkbox on the top-up option, with its monthly cap written next to it.",
    why: "For people who would rather never be stopped, without a surprise bill.",
  },
  {
    change: "Checkout is a review step and a \"Continue to checkout (Stripe)\" button, then a receipt with the new balance.",
    why: "No card fields in a concept. The receipt says what changed, and the credit bar updates straight away, top-up credits in cyan.",
  },
  {
    change: "There is no Explore or Home item: as in Claude, \"New Spark\" is home, where you start something new and the sample data lives. The gallery is \"Try it on sample data\": real files to play with and ideas for your own, not a community feed. Cards drop the author, open counts and credits spent, and always show \"Try it →\".",
    why: "The datasets are a sandbox and a source of ideas, not other people's work to browse. One place to start beats two (Claude does the same with \"New chat\"), and a visible \"Try it\" says what the card does.",
  },
  {
    change: "Text is never colored. Status lives in fills: the bar, a tag's border, a banner's edge, a small icon.",
    why: "Colored text is harder to read (yellow-brown on paper especially) and competes with the one thing the color is for: the bar that says where you stand.",
  },
  {
    change: "Spark's buttons are raised: a near-white fill, a soft shadow, a sheen on the ink one, a 1px press. Real actions are outline, not ghost.",
    why: "Flat outlines on a paper-colored page disappeared; people couldn't find what to click. Tools people use every day (Linear, Vercel, Stripe) give buttons a little depth. The marketing site keeps its flat, square ink buttons.",
  },
  {
    change: "A usage banner runs across the top of the page at 80% (yellow) and 100% (red), and stays. No banner at 50%.",
    why: "The \"you're almost out\" moment, inside the app rather than only by email. Each one says what happens next (\"At this pace you'll run out around Dec 22, in about 4 days\") and offers one action, without repeating the percentage the credit bar already shows. A 50% banner only said the same thing twice."
  },
  {
    change: "The banner's button is whatever the advice recommends: \"Top up\" for most, \"Upgrade to Team\" for a heavy user.",
    why: "The same advice everywhere: banner, credit panel and dialog never disagree about what to do.",
  },
  {
    change: "At 100% the banner states what's paused and what's safe; the message in the chat says what it costs to keep going.",
    why: "Two messages on one screen should not repeat each other. The one next to the question carries the price and the cyan button.",
  },
  {
    change: "Example cards open with a painted cover (made with Higgsfield, GPT Image 2.6, in the site's illustration pastels) over a thin bar of the dataset's file types.",
    why: "A picture says what the dataset is about at a glance, as the galleries on Luma and Mindtrip do; the bar keeps what makes Graphon different (mixed file types in one place). Covers are original, with no real logos or footage.",
  },
]

const mobbin = (kind: "sites/sections" | "screens" | "flows", id: string) => `https://mobbin.com/${kind}/${id}`

const signupReferences = [
  {
    name: "Gumloop · onboarding",
    href: mobbin("flows", "a91e29a5-28f5-486a-a159-184e2ed2bc01"),
    took: "Role, then apps to connect, one question per step, with Back and Continue in the same places every time.",
  },
  {
    name: "Gamma · onboarding",
    href: mobbin("flows", "8e0065e3-76f8-476d-8da5-c8a4017a7093"),
    took: "Big tappable choices with an icon each, and \"optional (but appreciated)\" questions you can skip.",
  },
  {
    name: "Recraft · onboarding",
    href: mobbin("flows", "3378d083-079d-4599-9e0f-7ce881323859"),
    took: "\"Select all that apply\" as wrapping chips, a quiet progress row, and a welcome card before the product opens.",
  },
  {
    name: "Vapi · onboarding",
    href: mobbin("flows", "d1fcf409-b382-4149-8729-19210a0adc70"),
    took: "Asks business user or developer up front, and sends each to a different first screen (dashboard or API).",
  },
]

const emailDecisions = [
  {
    change: "A usage email at every 20%: 20, 40, 60, 80 and 100%. With credits resetting every week, the first three are sent once each (the first time someone gets there); 80% and 100% go out at most once a week.",
    why: "The early ones are about what to try next, not about money; by 80% the same email carries the top-up. Nobody hears about credits for the first time when they hit zero.",
  },
  {
    change: "Every email opens with \"thanks for trying Spark by Graphon\" (\"using\" in receipts and Team emails, so paying customers aren't thanked for a trial), then shows credits used and left, in numbers and a bar.",
    why: "The answer to \"where am I?\" comes first, in the same colours as the credit bar in the app.",
  },
  {
    change: "Every email has one thing to try and three community examples, each showing what it cost to make.",
    why: "\"100 credits left\" means little on its own. \"Bakery Line was made with 42\" turns the number into something you can picture, and each card is a reason to come back.",
  },
  {
    change: "Every email ends with a feedback line: reply, or one click to a two-question form.",
    why: "Spark is also market discovery. Asking at every touch is how the team learns what people use it for.",
  },
  {
    change: "Links open the app in the state the email describes, with the dialog open when it's about credits.",
    why: "\"Top up · $15\" in an email should land on the $15 top-up, not on a home page.",
  },
  {
    change: "On a team, admins get usage emails; a member is only emailed when they are stopped, and told the admins know.",
    why: "Members can't buy credits, so warning them is noise. The 80% admin email shows who used what, so the decision has context.",
  },
  {
    change: "An inbox preview: the emails among ordinary mail in a Gmail-style inbox, for the owner (Maya) and a team member (Sam).",
    why: "An email is judged in a list first: sender, subject and the preview line. Seeing \"Spark by Graphon\" next to a running club and a colleague shows whether the subject lines hold up.",
  },
  {
    change: "Community example cards in the app now show \"Made with N credits\" too.",
    why: "The email and the app use the same point of reference.",
  },
]

const billingDecisions = [
  {
    change: "One page, six sections, each under an ink rule with its title on the left: plan, this week, usage history, auto top-up, payment, invoices.",
    why: "Every billing page on Mobbin answers the same questions in roughly this order: what am I on, how much is left, what did it cost. The rule-and-label layout is the site's own section rhythm.",
  },
  {
    change: "When the numbers say the next plan costs less, the plan section says so, with the sum, and the button becomes \"Upgrade to Team\".",
    why: "Advice on usage belongs where the plan is chosen, not only in a dialog. Below that point the page stays quiet: \"Change plan\" and \"Compare plans\".",
  },
  {
    change: "Usage history: five weeks and this one, ink up to the plan's weekly credits, cyan above it for credits that came from top-ups, and the rest of this week dashed at the current pace.",
    why: "A heavy user sees at a glance that they've needed top-ups every week for a month, which is the case for Team without a sales line.",
  },
  {
    change: "Auto top-up: a switch, a pack, a monthly limit, and one sentence that says exactly what will be charged and how often.",
    why: "Fresha, Manus and Perplexity all end the setting with a plain summary of the charge. People turn auto-pay on when they can see the ceiling.",
  },
  {
    change: "No card fields. Payment shows the card on file and a \"Manage in Stripe\" button (disabled in the concept).",
    why: "Stripe's billing portal already does cards, addresses and tax IDs. Building them again is risk for no gain.",
  },
  {
    change: "Purchases made in the demo show up first in Invoices, and an auto top-up chosen in Get more credits appears here already on.",
    why: "The page is the record of what the other screens did, so the story holds together when you click through it.",
  },
  {
    change: "The account row at the foot of the side nav opens an account menu: Billing and plan, Give feedback.",
    why: "Billing needed a way in that isn't an email link. The receipts' \"Billing and invoices\" links now land here too.",
  },
]

const billingReferences = [
  {
    name: "Attio · billing",
    href: mobbin("screens", "6e18b2b4-c628-4f51-bf6c-c7833c7af2e9"),
    took: "Plan, then usage meters with the reset date, then billing details, in one column.",
  },
  {
    name: "Browserbase · usage and billing",
    href: mobbin("screens", "e53c8b1d-85e9-4bde-a820-97da8cbf0720"),
    took: "Current plan with \"Change plan\", usage next to it, past invoices as a plain table.",
  },
  {
    name: "Braintrust · billing",
    href: mobbin("screens", "dbdfbea8-9952-418a-ba6a-ce0c09e19d0c"),
    took: "Usage over time as bars, right under the plan.",
  },
  {
    name: "Fresha · automatic top-ups",
    href: mobbin("screens", "9626a7b9-c0b6-4167-821e-af87cc28c3a3"),
    took: "Top up by, when the balance drops to, and a summary sentence of the charge.",
  },
  {
    name: "Manus · manage auto top-up",
    href: mobbin("screens", "eca69bcf-8c77-46bf-9e26-2751a1b02262"),
    took: "A switch, a monthly spending limit and the amount of each top-up. Nothing more.",
  },
  {
    name: "Perplexity · auto-refill",
    href: mobbin("screens", "207ddc78-371f-4b25-9f69-6f35060448dd"),
    took: "Refill amount and a monthly maximum, with a plain consent line about when the card is charged.",
  },
]

const emailReferences = [
  {
    name: "Intercom · alerts and limits",
    href: mobbin("screens", "9aeff485-05f3-42e2-851e-f02b7ed549d3"),
    took: "Billing contacts are emailed at 50, 80 and 100%. Thresholds as a short list, not a slider.",
  },
  {
    name: "OpenAI Platform · budget alerts",
    href: mobbin("screens", "d3edd9c6-7339-42b0-8e1e-368bee4b43b0"),
    took: "Alerts go to owners by default, with extra addresses added by hand.",
  },
  {
    name: "ElevenLabs · workspace notifications",
    href: mobbin("screens", "2820a39c-9241-4fd7-863b-ef008fec5f39"),
    took: "Usage emails go to admins only, per kind of usage.",
  },
  {
    name: "Midday · invoice email",
    href: mobbin("screens", "78f098ad-a73b-4383-8130-bb2a88aebc35"),
    took: "Receipt: the amount large, one button, a line saying you can just reply.",
  },
  {
    name: "Churnkey · payment email preview",
    href: mobbin("screens", "e9a3c357-1097-49cf-8b5b-89b5e2ac1a06"),
    took: "Inbox view and message view side by side, the way /emails previews subject and preheader.",
  },
  {
    name: "Obvious · team activity",
    href: mobbin("screens", "80d9fa7d-5ed7-44e8-b1b3-2756cbc330a8"),
    took: "Usage per person as a bar and a count, for the admin email.",
  },
]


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
  {
    name: "Craft · discounted plans",
    href: mobbin("sites/sections", "1d233811-a8c1-46dc-9b29-eb4c12feba62"),
    took: "Introductory pricing: the list price stays on the card, struck through, beside the price you pay. One notice above the plans carries the terms.",
  },
  {
    name: "Circle · change plan",
    href: mobbin("screens", "9a2658e5-fc4f-4756-a6ec-5a1008a922bf"),
    took: "Introductory pricing: a different percent on each plan, as a small tag by the list price. The discount is a fact about the plan, not a page-wide shout.",
  },
  {
    name: "Wix · premium plans",
    href: mobbin("screens", "a495a3e8-7309-405f-802d-ab1fba2c167d"),
    took: "Introductory pricing: the plan with no discount sits in the same row without a tag, and its price stays on the same line as the others.",
  },
  {
    name: "Mailchimp · plan offer",
    href: mobbin("sites/sections", "2ae4f6c7-4214-4f02-95ff-4cd67304da43"),
    took: "Introductory pricing: says what the price becomes afterwards, next to the offer. Ours has no end date, so it says it can end and how much notice you get.",
  },
  {
    name: "Uxcel · pricing plans",
    href: mobbin("screens", "02aea727-a82c-4861-ae61-b99be0d5fdde"),
    took: "Introductory pricing: the yearly saving shown in dollars under the price. Left behind: the countdown in the banner.",
  },
  {
    name: "Higgsfield · pricing",
    href: mobbin("screens", "fe7c5bed-bdf9-4e60-a62d-be8205db191c"),
    took: "Introductory pricing: the yearly toggle carries its own, larger percent. Left behind: colored prices, a timer and a tag on everything.",
  },
  {
    name: "Google Workspace · subscription",
    href: mobbin("screens", "a6aa5f98-baea-4b79-af5a-694f3565c21f"),
    took: "Price-change email: the price on each side of the date as two dated rows, with the discount named on the first.",
  },
  {
    name: "Square · pricing and subscriptions",
    href: mobbin("screens", "5ec0979f-e866-407f-81c9-9b31078f39ac"),
    took: "Price-change email: one sentence carries the date and what changes, before any numbers.",
  },
  {
    name: "WeTransfer · manage plan",
    href: mobbin("screens", "5f29ed16-1c1a-4071-b050-8c9d609cd786"),
    took: "Price-change email: yearly offered beside the monthly price as the way to pay less. Left behind: the colored save tag.",
  },
  {
    name: "Headspace · renewal offer",
    href: mobbin("screens", "1859d4ce-969e-45cb-a302-41e2f34d195b"),
    took: "Price-change email, left behind: red and green prices and a headline that hurries you. Ours says you don't need to do anything.",
  },
]

const sparkReferences = [
  {
    name: "Luma · discover",
    href: mobbin("screens", "abbe550d-f627-443a-8842-0de2afca8923"),
    took: "A prompt on top, category filters, then a grid of examples with a title and one line each. Credits remaining stay visible in the frame.",
  },
  {
    name: "Magnific · home",
    href: mobbin("screens", "53794706-f104-40cc-be44-a5bd9dce1b5f"),
    took: "One question as the headline, the composer directly under it, examples below.",
  },
  {
    name: "Krea · home",
    href: mobbin("screens", "483463b5-0767-4358-9e49-5a438352e611"),
    took: "Example cards that are one click from a working result.",
  },
  {
    name: "Manus · usage",
    href: mobbin("screens", "8e82ac30-f4c1-47eb-b2e3-b26041bf8b15"),
    took: "Plan and renewal date, credits by source, then a list of recent tasks with what each cost. \"Add credits\" sits at the top.",
  },
  {
    name: "Emergent · credit usage",
    href: mobbin("screens", "7f055d80-c12c-4be0-9568-cc4e3dc62ce1"),
    took: "Plan, top-up and free credits shown as separate numbers.",
  },
  {
    name: "hilos · usage remaining",
    href: mobbin("screens", "9451f28e-56c1-4401-802c-a20c8eaa0b51"),
    took: "A small panel opened from the balance, in plain sentences, ending in one link to plans.",
  },
  {
    name: "Gemini Notebook · sources and chat",
    href: mobbin("screens", "e5ced159-147b-4772-bb7b-78d83dba09ef"),
    took: "Sources on the left, conversation in the middle, numbered source markers inline, suggested next questions under the answer.",
  },
  {
    name: "Jasper · home with two labelled lists under the prompt box",
    href: mobbin("screens", "118b4ded-ee5b-4f99-a5cd-20e19a610857"),
    took: "Under the prompt box, ideas sit in named groups side by side, each a short list. Spark's templates follow it: Media, Health, Smart home and Money, each with its own list of pills.",
  },
  {
    name: "Tines · suggestions named for the tool they read",
    href: mobbin("screens", "91f1bbbf-30cc-487e-8afe-dd54f8d67242"),
    took: "Every suggestion says which connected tool it draws on, so the ideas line up with what you can connect. Ours are grouped by the same things the connect buttons name.",
  },
  {
    name: "Superhuman Docs · template preview",
    href: mobbin("screens", "7d3aa4f5-41b3-46a1-babc-38389a4419ed"),
    took: "A template opens as the finished thing, filled with sample data and saying so, with one button: Use template. Spark's template page is the working dashboard on sample data and one primary action.",
  },
  {
    name: "Productboard · template with About and Best for",
    href: mobbin("screens", "77c5f011-df2f-42fa-913c-9f6a9cc7e59e"),
    took: "The preview first, then a few plain lines on what it is for. Ours adds the prompt behind the template and the three things Spark does, so you can see how it works before using it.",
  },
  {
    name: "Searchable · setup as a list of sources to connect",
    href: mobbin("screens", "f8a617d6-f0e4-4e2e-8dfc-d1169da5bf14"),
    took: "Setup is a short list, each row a thing to connect with its state beside it. Make it yours is the same list: what the template reads, the sample standing in, and Connect in the row.",
  },
]

const shellReferences = [
  {
    name: "n8n · AI assistant home",
    href: mobbin("screens", "94c98e95-0fb9-49ce-9ecf-23656c917de0"),
    took: "The prompt box as a raised, rounded box under a one-line heading: text on top, a round + on the left and a send button on the right that stays quiet until you type.",
  },
  {
    name: "Spellbook · home",
    href: mobbin("screens", "50cc3963-adb8-495d-bc70-f2b0d02cb501"),
    took: "Add files lives inside the prompt box's toolbar row, and a quiet line under the box explains what happens.",
  },
  {
    name: "Perplexity · home with suggestions",
    href: mobbin("screens", "c6aa333c-fa93-4120-8cb7-d9fc11bcf6a2"),
    took: "The whole home is a centred heading, the prompt box, one row of short prompts with a shuffle, and a single card. Spark's home follows it, with sample data as the prompts and the featured card.",
  },
  {
    name: "Air · connect dialog",
    href: mobbin("screens", "023ffe2b-bf50-4325-b715-1a96d1624cb2"),
    took: "A small dialog when you connect something: its name, one paragraph on what you get, a quiet second button and one primary. Ours adds what the plan in hand allows.",
  },
  {
    name: "GitHub Copilot · a space with its own prompt box",
    href: mobbin("screens", "ac4e8aa1-7d2b-48f5-b966-77a220a1c8e8"),
    took: "A place in the left nav that has its own prompt box and its own sources. Ours is one per connected source: your photo library, your health data.",
  },
  {
    name: "Perplexity · nav open and collapsed",
    href: mobbin("screens", "e2f12dd6-645c-4903-86f8-f92d428acfc4"),
    took: "One click between the full nav and the rail, the logo standing in for the open button, and no dragging. Spark's nav now works the same way (open: mobbin.com/screens/34fd3fc0).",
  },
  {
    name: "Pi · icon rail",
    href: mobbin("screens", "0970d9ad-472e-4ddc-a6b3-dbd3befaa19f"),
    took: "A thin rail of icons is the whole nav when the window is narrow, so the nav never just disappears; with Perplexity's rail (names on hover) it set the rule for Spark between 640 and 1023.",
  },
  {
    name: "Productboard · rail with recent chats",
    href: mobbin("screens", "5358d8e6-5ae8-462a-8ef3-08da69024e2d"),
    took: "Projects-like places and recent chats as separate groups, with the recents reachable from the rail without opening everything.",
  },
  {
    name: "Mindtrip · chat with a place open",
    href: mobbin("screens", "e73ce98c-b94e-428d-babb-bbd4bcaea188"),
    took: "Side nav (Chats, Trips, Explore, Saved, New chat, account at the foot), the conversation in the middle with the composer pinned, and a right pane that opens what the answer mentions, with tabs.",
  },
  {
    name: "Mindtrip · place details beside the chat",
    href: mobbin("screens", "b6b201be-35c4-4d1d-8123-3825b1196983"),
    took: "Clicking a linked name in the answer swaps the right pane to that thing, without leaving the conversation. The model for citations opening their file.",
  },
  {
    name: "Mindtrip · trip calendar beside the chat",
    href: mobbin("screens", "c62286b7-eaf8-4818-af0f-fe76c59e4375"),
    took: "The right pane holds the working result the conversation builds; the pane can be collapsed with one button on its edge.",
  },
  {
    name: "Mindtrip · explore",
    href: mobbin("screens", "fcbb9c94-6246-4c32-a4c1-55784f78426a"),
    took: "A row of single-choice category chips over a card grid (For you, Locations, Stays…), with a social line on each card (\"Mentioned by 39 people\").",
  },
  {
    name: "Luma · home",
    href: mobbin("screens", "e9a65087-a722-4dae-a645-5fe9d8ec32bb"),
    took: "A side nav with search, recents and the team's pages, credits remaining pinned at its foot; the main area opens on one question and a prompt.",
  },
  {
    name: "ChatGPT · home",
    href: mobbin("screens", "eebd03db-a802-47aa-a61b-8d68a5fe78f7"),
    took: "Side nav for work only (New chat, Search chats, Images, Codex, Projects, Your chats), account and Upgrade at its foot; \"Get Plus\" in a thin top bar.",
  },
  {
    name: "Claude · home",
    href: mobbin("screens", "33b8745d-b1f7-405b-aa9c-a50c06e44ab4"),
    took: "New chat, Search, Chats, Projects, Artifacts, then Recents; \"Free plan · Upgrade\" sits over the prompt, not in the nav.",
  },
  {
    name: "Base44 · chat",
    href: mobbin("screens", "e3c8f50f-2ee3-4140-9331-937d4ccb77d4"),
    took: "Kinds of work in the side nav (Chat, Workflows, Files, Data), Upgrade alone in the top bar.",
  },
  {
    name: "Claude · starred and recents",
    href: mobbin("screens", "1861f7d1-789d-44ad-aa42-2a17b7d03482"),
    took: "Starred chats above Recents, text-only rows. Pinned Sparks above Recent.",
  },
  {
    name: "Grok · projects",
    href: mobbin("screens", "bf46cdb7-b7b4-4ad7-a339-9114880a8a36"),
    took: "Projects as their own group in the nav, each a folder of files and chats.",
  },
  {
    name: "Perplexity · connectors",
    href: mobbin("screens", "0ec58242-0f9f-4c7a-b341-16eda9d63d67"),
    took: "A grid of connector cards, each with a mark, one line and Connect, filtered by kind.",
  },
  {
    name: "Dropbox Dash · apps",
    href: mobbin("screens", "2ca689bd-d8c2-4c92-bd18-3b992649a41a"),
    took: "Connected and not-yet-connected apps on one page, with the state on each card.",
  },
  {
    name: "Mistral · connectors",
    href: mobbin("screens", "a8b50735-28c5-4a33-aa1e-f695053421e2"),
    took: "Connectors grouped by kind, with what each one feeds.",
  },
  {
    name: "WorkOS · API keys",
    href: mobbin("screens", "b940f15e-51bd-487e-832e-4adf74259f1b"),
    took: "Keys in a table, masked, with created and last used.",
  },
  {
    name: "Cohere · API keys",
    href: mobbin("screens", "d0694742-a0b4-4b72-8b47-e44229a29c87"),
    took: "Keys beside usage, so the cost of a key is on the same page.",
  },
  {
    name: "Firecrawl · API keys",
    href: mobbin("screens", "96f421cd-a631-493e-b0fe-d319c64cf4ec"),
    took: "A copyable line for setup next to the keys; one Create button.",
  },
  {
    name: "Contra · collapsed side nav",
    href: mobbin("screens", "32c3f657-131f-4ea3-9e23-7e8426f25041"),
    took: "An icon rail with the toggle at the top and New as the first, filled icon.",
  },
  {
    name: "Spellbook · rail and a files pane",
    href: mobbin("screens", "299e3ed0-fdce-4841-a365-694ada3f3405"),
    took: "A narrow icon rail on the left and a files pane on the right that can be closed, with the conversation between them.",
  },
]

const creditReferences = [
  {
    name: "Replit · add credits",
    href: mobbin("flows", "12e22b03-14ae-49ae-a11c-b4bba07b4a9c"),
    took: "One dialog with a one-time top-up and auto-reload side by side, preset amounts, then a review step.",
  },
  {
    name: "Manus · add more credits",
    href: mobbin("flows", "d8f8144a-9679-4c5f-a709-0504bcd2efd7"),
    took: "Says what is due today and, in three short lines, what changes after.",
  },
  {
    name: "Fabric · add to credit balance",
    href: mobbin("flows", "a728f6b7-47e3-4ff2-88dc-8fe21ba8c25b"),
    took: "Amount first, payment second, one Continue. Short enough to finish mid-task.",
  },
  {
    name: "Proton · add credits",
    href: mobbin("flows", "734a6af1-76a5-411c-a724-d120a396b7f2"),
    took: "Fixed amounts as buttons rather than a free number field.",
  },
  {
    name: "Air · find your new plan",
    href: mobbin("screens", "44a74164-1dbb-4964-994a-ee27510a9d2b"),
    took: "The current plan and how credits work sit next to the options, so the comparison has a starting point.",
  },
  {
    name: "Visual Electric · upgrade workspace",
    href: mobbin("screens", "e13355d7-ccc9-4996-8cc5-ea7b97d84cd3"),
    took: "Opens with one line on why you are here (\"You've used all of your free volts\").",
  },
]

const bannerReferences = [
  {
    name: "Sprig · usage limit reached",
    href: mobbin("screens", "83f67504-08a2-499e-823d-03a52c3f28a3"),
    took: "A thin strip across the top of every page, one sentence and a close button, with the full detail one click away.",
  },
  {
    name: "Elicit · monthly limit reached",
    href: mobbin("screens", "3a0f60e0-0ed9-46b0-bd0e-5b1b5e13e690"),
    took: "Says what you can still do at the limit before it says how to get more.",
  },
  {
    name: "Copy.ai · tip above the composer",
    href: mobbin("screens", "667e4b99-7a8d-4713-a9a2-0860377456c2"),
    took: "A closable notice that sits where you are about to type, not in a modal.",
  },
  {
    name: "Sana · messages left this month",
    href: mobbin("screens", "dbf12e8b-be75-444f-9198-bf0bab1650df"),
    took: "The count in words (\"20 messages left this month\") next to one Upgrade button.",
  },
  {
    name: "Emergent · credits exhausted in chat",
    href: mobbin("screens", "821ee5aa-8dbc-4885-ac84-265a17a7cc9b"),
    took: "At zero, the message lands in the conversation itself, with Buy Credits right there.",
  },
]

const questions = [
  "Privacy: the brand now says Spark is a private AI, that nothing is shared between a person's sources, and that files are not handed to a third party. Where does Spark process data (Graphon's cloud, or on the device), which outside providers touch it (hosting, any model API), and can one person's sources be kept apart while an answer draws on several? The wording should match the answer before launch.",
  "Templates: which of their sources can Spark read first? Health ones use a ring, a watch, a food log and a water bottle. Media needs faces and light read from a photo library. Smart home needs doorbell and camera events and room sensors. Money needs read-only bank transactions, a credit report and utility bills, which also raises what Graphon is willing to hold.",
  "Which connectors are realistic first? The home offers photo libraries (Google Photos, iCloud, Lightroom), video libraries (YouTube, Vimeo, Frame.io, Zoom), spreadsheets (Sheets, Excel, Airtable), documents (Drive, Dropbox, SharePoint, Notion) and asset libraries (Bynder, AEM, Box). The docs describe S3-style storage and upload only.",
  "Yearly prices: is yearly exactly ten times monthly ($250, $1,000, $5,000)? The live page computes it in the browser and I could not confirm the figures.",
  "Introductory pricing: are 10%, 20% and 30% the right sizes, and does yearly add 20 points (30%, 40%, 50%, as built) or multiply the discount by 1.2 (12%, 24%, 36%)? The numbers are three values in one file. Also for the founders: when it ends, does a subscriber keep their price for a while, and is 30 days' notice right?",
  "Introductory pricing in billing: can Stripe hold a list price and a discount per plan and interval (a coupon per price), so an invoice shows both and ending the offer is one switch?",
  "Does a search cost the same as an answer or a research run? The self-serve docs count each as one query. The Enterprise Engine API weights them (answer 1, research 4, indexing 12).",
  "Spark has one composer and no modes: it never asks people to choose between the Answer, Search and Research APIs. Can one request decide which to run (or run Answer and return the cited spots, as Search would)? And how long does a research run take, if it comes back as an option?",
  "The API hard-stops at 200% of the plan limit today (403 plan_limit_reached). What is meant to happen between 100% and 200%? This concept pauses new queries at 100% and offers a top-up.",
  "Top-ups don't exist yet. Pack sizes, prices and the 12-month expiry are placeholders. Can a Free workspace buy a pack without subscribing?",
  "Personal works out to 5¢ a credit and Team to 0.4¢. Packs priced for Personal make no sense on Team, so Team and Business need their own packs.",
  "Does Personal include the Claude / Codex / Grok plugin? The live page lists it on Free only, and names Grok nowhere else on the site.",
  "What happens on downgrade or cancel: end of period, or prorated? The terms say payments are non-refundable.",
  "Can sign-up accept a plan and billing interval in the URL, so the pricing choice carries through to checkout?",
  "\"No card needed\" appears on the About page only. Confirm it holds for Free before it goes on the pricing page.",
  "Anonymous use: today every API route needs a workspace key. Can a visitor query read-only sample datasets without an account, and what does five free questions cost to serve?",
  "Saved answers: can the first answer on each example be served from cache, so opening an example costs nothing?",
  "Community examples: none exist yet. The gallery here is scripted. Launch could start with Graphon's own industry demos, then let people publish a dataset as read-only.",
  "Building a dataset from a link (YouTube channel, ticker, website): the docs only describe reading from cloud storage. Is public-web ingestion on the roadmap?",
  "Usage data for the credit panel: is there an endpoint for credits used by type and recent queries? The docs show none, and question text is not stored.",
  "Upgrading mid-period: this concept starts the new plan today and credits the unused days of the old one (simple day proration). How is Stripe set up to prorate?",
  "Auto top-up needs a saved card for self-serve workspaces. Is there one, and what monthly cap should be the default?",
  "Emails: with a weekly reset, an email at every 20% would be up to five a week. The concept sends 20, 40 and 60% once each, the first time, and 80% and 100% at most once a week. Is that the right amount, and is there an email service and a sending domain (spark@graphon.ai is a placeholder)?",
  "At 0 credits the out-of-credits email promises that files, past answers, uploads and community examples still work. Confirm that's what the API does (it hard-stops at 200% today).",
  "\"Made with N credits\" needs per-dataset usage counts for community examples, and an author's OK to show them. Is that data kept?",
  "Usage banners: should the 50% / 80% / 100% thresholds be the same for every plan, and can a workspace change them (as OpenAI and Intercom let you)? The same thresholds would drive the emails.",
  "Billing: is Stripe's customer portal the plan for cards, addresses, tax IDs and invoice PDFs? This concept links out to it and builds none of them.",
  "Usage history needs weekly credit totals per workspace, split into plan credits and top-up credits. Is that kept, and for how long?",
  "Connectors: the docs describe upload, the S3-compatible API and copying a bucket with the CLI (S3, R2, GCS, MinIO). Google Drive, Dropbox, OneDrive, Box, Zoom, YouTube and websites are marked Concept. Which, if any, are planned, and would they sync or copy once?",
  "API keys: what do keys look like (prefix, length), are they shown only once, and do roles (Editor, Viewer) exist for keys on Personal, or only with Team's RBAC?",
  "The MCP server: the pricing page lists it from Personal, the docs offer it to any workspace with an API key. Which is right? The API page here says Personal and up.",
  "Sign-up: which sign-in providers (Google, Microsoft, email link, password)? Does app.graphon.ai already have accounts this would reuse, and can a visitor's free questions carry into the new account?",
  "Onboarding answers (field, uses, file sources) are kept in the browser here. Should they live on the account, and can they feed the sample data, the plan suggestion and later emails?",
  "Moments: can Graphon find an event inside a video (candles blown out) and return the second it happens, and read a phone's photo library (iCloud Photos, Google Photos) without the person exporting it first?",
  "Health and fitness: Apple Health has no web API (an app on the phone, or the export.zip), Garmin's Health API needs a partner agreement, Strava's API is open. Golf shot trackers mostly export CSV. Which would launch first, and does CSV upload cover the rest?",
  "Connecting with no account: can a visitor connect a small slice of their own data (one album of 100 photos, a health export up to 5 GB) before signing up? It needs a temporary workspace, a cost limit (indexing 100 photos and 5 prompts per visitor) and a rule for how long it's kept and how it moves to an account. Are there limits per connection on Free (how many sources, how often they sync)?",
  "Personal connectors: Apple Photos and Apple Health have no web API, so they need an app on the phone or an export. Google Photos' API only reaches photos the app itself added or the user picks. Which sources are realistic first?",
  "The top-up-or-upgrade advice uses only credits used and the day of the week. Daily usage history would make the run-out date and the advice more accurate. Is it stored?",
  "Widgets: every widget shows sample data today. Which sources can feed them for real (Health, Smart home, Car, Spreadsheets, Email, your location), and does Graphon keep a time series per source that a widget can read, or would each widget call the source itself?",
  "Projects: connecting a source makes a project with a dashboard, alerts, a chat and a data table. That needs each source as a time series (a number, a time, a device), not only files. Does Graphon's graph hold readings like that today, or is a dashboard a second store beside it?",
  "Which health sources can be read at all? Apple Health has no web API: it needs an iPhone app with HealthKit permission. Oura, Garmin, Fitbit and Whoop have cloud APIs. A water bottle (HidrateSpark) and a food-photo app (Cal AI) may only reach Spark through Apple Health. The concept shows each as its own connection.",
  "Combined dashboards work a new number out across sources (net calories is food eaten minus energy burned, hour by hour). Who defines that sum: a fixed catalog Graphon maintains, or the model writing a query each time? The second needs a check that the units and time zones agree.",
  "A widget or a dashboard built from a prompt costs one credit in the concept; a ready-made widget is free, and so is looking at a dashboard. Is a dashboard refresh a query? If every widget re-asks on open, a ten-widget dashboard would use ten credits a visit.",
  "Alerts need something watching the data when nobody is asking: a job per rule each time a source syncs. How often can each source sync, and how late can an alert be? The concept promises once a day at most, when the number crosses the line. Push needs a phone app or web push; email works today.",
  "Projects, their widgets, alerts and chosen pictures are kept in the browser in this concept. In the product they belong to the workspace. A picture would go to the workspace's storage; is a visitor with no account allowed to upload one?",
  "Two clocks (decided Dec 10): credits reset every Monday on every plan, paid ones included, and billing stays monthly or yearly. So a paid person can hit the weekly limit, and the choice is the same for everyone: wait for Monday, top up, or move up a plan. The weekly amounts are a quarter of the monthly numbers on graphon.ai today (25, 125, 6,250 and 25,000 against 100, 500, 25,000 and 100,000). Can usage be metered by the week while Stripe bills by the month? Is a quarter the right amount (a month is about 4.3 weeks, so this gives slightly more)? Should the reset be the same Monday for everyone, or seven days from each person's sign-up?",
  "Learning what converts: the three questions (how much free it takes, what paying people use most, what they do just before paying) need events tied to one person from first visit to first payment: tries used with no account, sign-up, sources connected, each search, each time credits run out, each wait for the reset, each purchase. What is recorded today, and can a visitor's tries be joined to the account they later create?",
  "Testing the dials: can the free tries (3, 5 or 10), the weekly credits (10, 25 or 50) and the reset (every Monday, seven days after running out, or seven days from sign-up) be set per group of new accounts, so they can be compared?",
]

const projectReferences = [
  { name: "Apple Fitness · summary", href: mobbin("screens", "2745a5a7-c443-46cf-80bb-a3e7b72ff8f7"), took: "One ring first, then small cards: today's number, and a week behind it." },
  { name: "Withings · home", href: mobbin("screens", "70f85ead-6cc4-47f6-8852-a43300bd0343"), took: "Every card says the number, the unit and when it was measured, in that order." },
  { name: "Fitbit · today", href: mobbin("screens", "10d034c3-883a-4e3f-aa84-6821c56ff632"), took: "A goal reads as what is left to go, not only what is done." },
  { name: "Bevel · home", href: mobbin("screens", "70391296-e949-458c-aa02-d4d0dd63df76"), took: "A written finding sits among the charts, as one more card." },
  { name: "Sentry · add widget", href: mobbin("flows", "62f92d52-2494-4d6d-b836-4c497a9d7caf"), took: "Pick from a library on the left, see the widget drawn on the right before it lands." },
  { name: "Hotjar · add widget", href: mobbin("flows", "4d325fc2-9f8e-46d1-bcd9-e08d84d8e4b7"), took: "The preview is the real widget at its real size." },
  { name: "Apollo · add widget", href: mobbin("flows", "9158a05f-04eb-4d59-8ff5-9676ee9fae38"), took: "Size is chosen in the same step, not afterwards." },
  { name: "Whop · dashboard", href: mobbin("screens", "10310940-4573-4c35-8501-cecd2352db36"), took: "The grid ends in a dashed cell that adds the next widget." },
  { name: "Steep · metric", href: mobbin("screens", "6d05ce9e-664f-4d17-9e02-a3bad0c09d01"), took: "A metric is asked for in words, and the chart follows." },
  { name: "Mixpanel · alert", href: mobbin("screens", "4c548a42-0125-45b2-93f3-91a9de1c7b68"), took: "The rule reads as one sentence with three blanks." },
  { name: "LangChain · alert rule", href: mobbin("screens", "8beb34d1-589f-4fc0-829a-0952ada025fc"), took: "What to watch, how it compares, the number; then who to tell." },
  { name: "Sentry · alerts", href: mobbin("screens", "3f302b42-c710-4b24-a157-2abcf8767753"), took: "Each rule row shows when it last went off." },
  { name: "Cloudflare · notifications", href: mobbin("screens", "b717300f-a70e-4b28-b98c-cb4f770d5833"), took: "A switch on the row turns a rule off without deleting it." },
  { name: "Coinbase · price alert", href: mobbin("screens", "72c888c0-3611-4330-9048-c111822a66c2"), took: "A consumer alert is one number and one direction." },
  { name: "Cash App · notifications", href: mobbin("screens", "1dcf345e-b246-455e-a8db-bcc756e229eb"), took: "Push and email are two ticks on the same rule." },
  { name: "Dovetail · table", href: mobbin("screens", "4135f677-583f-41f7-a47e-61e07ec6bef4"), took: "Filters are rows of column, comparison, value, stacked above the table." },
  { name: "Mercury · transactions", href: mobbin("screens", "a8225239-95e8-4be6-8f48-2cbf3e15ed05"), took: "Numbers right-aligned, a quiet toolbar, export at the far right." },
  { name: "Remote · table", href: mobbin("screens", "4cbe7498-0064-49a8-a80c-692431aaaae3"), took: "Columns are shown and hidden from one menu with a count." },
  { name: "Vanta · table", href: mobbin("screens", "28969a86-3647-434b-af2a-3962e51d35d3"), took: "The sorted column is marked in the head, nowhere else." },
  { name: "Neon · tables", href: mobbin("screens", "926541e1-1d12-4677-8faf-54193a709b17"), took: "A plain grid is enough: it is a place to check, not to work." },
  { name: "Notion · page icon", href: mobbin("screens", "fb444dc7-3d55-4361-8c3a-f23d9d285096"), took: "Emoji, icon and upload are three tabs of one picker." },
  { name: "n8n · project icon", href: mobbin("screens", "3b6d5f09-c73a-404d-a8fe-13b6e4d9b3c0"), took: "The icon sits beside the name field, and is itself the button." },
  { name: "Sprig · rename", href: mobbin("screens", "b7860f8f-5f5d-4756-be52-f83c6cf03d8f"), took: "Rename is a small dialog with one field." },
  { name: "Basedash · icon", href: mobbin("screens", "67dd79ae-b97a-459d-bd03-6f16e7b14f54"), took: "An icon takes one of a few set colors." },
  { name: "Clay · icon", href: mobbin("screens", "95d8b622-6604-46bc-b89f-a501018b8933"), took: "A short grid of icons, no search needed at this size." },
  { name: "Mixpanel · Spark", href: mobbin("flows", "cdc609fe-b277-41d0-a252-a9127262f993"), took: "Ask for a report in a sentence; get a chart you can keep." },
  { name: "Amplitude · ask", href: mobbin("flows", "e86cd3cd-fba2-4054-89d7-5f4193dc6795"), took: "Starting ideas under the prompt box show what is worth asking." },
  { name: "Basedash · dashboard from a prompt", href: mobbin("flows", "493759a4-163a-4d6f-b700-a2258d2d438c"), took: "The prompt makes a whole dashboard, which you then edit widget by widget." },
  { name: "Twenty · dashboard", href: mobbin("flows", "f63dd2ea-3900-4df5-966b-75cf66a3ca10"), took: "A building state names its steps while the dashboard is drawn." },
  { name: "Gemini · sources", href: mobbin("screens", "39f47b67-e68c-46cc-a952-dabfad7bf43c"), took: "The sources an answer may read are ticked under the prompt." },
]

const widgetReferences = [
  {
    name: "WHOOP · home",
    href: mobbin("screens", "44f95ec3-e60f-4cb3-987c-0085c2a6094c"),
    took: "Each tile says where its number came from; the source sits above the data, not in a footnote.",
  },
  {
    name: "Garmin Connect · my day",
    href: mobbin("screens", "660680ad-f2c3-482c-9dbb-cec487ad05bb"),
    took: "A grid of fixed-size cards you choose and order yourself, one metric per card.",
  },
  {
    name: "Google Health (Fitbit) · today",
    href: mobbin("screens", "e8c8fa3a-8dda-4022-a86a-4af0eb6bcf7c"),
    took: "Small and wide tiles on one grid, so a ring and a chart sit side by side.",
  },
  {
    name: "Fitbit · edit today",
    href: mobbin("screens", "70f65a75-cd07-4057-a644-3ee856595e27"),
    took: "Edit mode: remove badges and drag handles on the same tiles, no separate settings screen.",
  },
  {
    name: "Bevel · home",
    href: mobbin("screens", "36231197-1ba8-4f80-8b82-e56b30ee3dd1"),
    took: "Quiet cards on a neutral page; color only in the data itself.",
  },
  {
    name: "MacroFactor · dashboard",
    href: mobbin("screens", "8fcbd3b3-c7f6-4063-881c-0f58bf220333"),
    took: "A short title and one line under it on every card, then the number.",
  },
  {
    name: "Monarch · dashboard",
    href: mobbin("screens", "e038c2e6-29e9-4f66-8fc3-e8d6d703735f"),
    took: "Money widgets fed by connected accounts, each card naming the account.",
  },
  {
    name: "Xero · add widgets",
    href: mobbin("screens", "258e296c-64b3-4c16-aab5-ec355de2d3f2"),
    took: "Widgets added from a side panel while the dashboard stays in view.",
  },
  {
    name: "Jira · add gadget",
    href: mobbin("screens", "5ed0e08b-7c06-48dd-8feb-177095066e63"),
    took: "A searchable gallery with categories down the side.",
  },
  {
    name: "QuickBooks · customize",
    href: mobbin("screens", "e265b8ec-56fd-46bd-885c-c179a275752c"),
    took: "Show and hide widgets in place, with a count of what's on.",
  },
  {
    name: "Hotjar · add widget",
    href: mobbin("screens", "03acd5e8-22c5-4f53-851c-264887662adf"),
    took: "Each widget previewed at its real size before you add it.",
  },
  {
    name: "Wrike · widget gallery",
    href: mobbin("screens", "b79f9ed7-a0fd-466f-941f-7bbb94d72a44"),
    took: "Widgets grouped by what they're about, not by chart type.",
  },
  {
    name: "Plane · dashboard widgets",
    href: mobbin("screens", "a6d3561a-f9e8-43aa-a6bd-5a6133823fcb"),
    took: "A plain grid of equal cells; wide widgets take two.",
  },
  {
    name: "ClickUp · add card",
    href: mobbin("screens", "36caf732-142f-4398-8824-4a46337d7490"),
    took: "Search first, then groups, then the cards.",
  },
]

const colorReferences = [
  {
    name: "Dovetail · home",
    href: mobbin("screens", "b8f54d5c-c35e-4eca-a2c9-7f715484e29d"),
    took: "One hue per kind of object, as a tinted cover with a saturated icon. The page around it stays neutral.",
  },
  {
    name: "Jasper · home",
    href: mobbin("screens", "c5e75e1e-653d-4c58-9086-01ff1487dad4"),
    took: "Soft tinted icon tiles tell the starting points apart at a glance; every label stays black.",
  },
  {
    name: "Canva · categories",
    href: mobbin("screens", "b53729cd-a239-40de-86b1-257eaaecb158"),
    took: "A full spectrum of category icons in one row works because each is a small, round, flat fill.",
  },
  {
    name: "Canva · brand colors",
    href: mobbin("screens", "c92e0e15-35f0-4d53-b176-ff4da438140a"),
    took: "Colors are listed with their contrast checks beside them, so the palette is a tool, not a poster.",
  },
  {
    name: "hilos · home",
    href: mobbin("screens", "9451f28e-56c1-4401-802c-a20c8eaa0b51"),
    took: "Four tinted cards on warm paper: proof that saturated hues sit well on an off-white ground.",
  },
  {
    name: "Plane · labels",
    href: mobbin("screens", "c3e698b6-efb2-48e5-a1d5-755391b06ae0"),
    took: "Each hue comes as a pair: a strong color and its soft tint.",
  },
  {
    name: "VEED · color picker",
    href: mobbin("screens", "527ce943-1c85-4267-a1b5-d6a270e46eb1"),
    took: "Eight hues by a few steps covers what a person needs to tell things apart.",
  },
  {
    name: "Mintlify · usage",
    href: mobbin("screens", "10c8d677-e8f8-40f2-95e5-7e57afccf066"),
    took: "Neutral chrome, with color only in the chart's series.",
  },
  {
    name: "Stripe · usage",
    href: mobbin("screens", "5d86895e-92e1-41e6-9ad0-a640887cc15b"),
    took: "Three to five categorical colors, always in the same order.",
  },
  {
    name: "Gumloop · credit usage",
    href: mobbin("screens", "690a3101-806b-4ddb-b670-0bc190897916"),
    took: "Each series keeps its color between the chart and the legend.",
  },
  {
    name: "Tines · usage",
    href: mobbin("screens", "d5f562e4-ebc7-4824-b2a0-bf7424487785"),
    took: "Status color and category color are kept apart.",
  },
]

const brandReferences = [
  {
    name: "Frontify · our story",
    href: mobbin("sites/sections", "2bae281e-1150-4542-b8f3-77c3bc236855"),
    took: "One large statement under a small label. The idea comes before any explanation.",
  },
  {
    name: "Varo Bank · our story",
    href: mobbin("sites/sections", "9dd05db7-254f-4c67-b03c-813eace1e654"),
    took: "The statement and one supporting sentence, side by side.",
  },
  {
    name: "Wise · brand introduction",
    href: mobbin("sites/sections", "333001f5-34c8-428d-8240-04d7909da6da"),
    took: "The story as short, plain paragraphs with a heading each.",
  },
  {
    name: "Discord · brand",
    href: mobbin("sites/sections", "1de96797-32b5-473b-9900-f7e3e98cda42"),
    took: "Brand is its own page with its own short menu, and it opens with the voice before the logo.",
  },
  {
    name: "Canva · brand voice",
    href: mobbin("screens", "c7d65231-6620-4465-ba86-10fc46b2f727"),
    took: "Voice as do and don’t pairs, written as real lines.",
  },
  {
    name: "Webflow · brand guidelines",
    href: mobbin("screens", "de3bdb38-05a5-469f-87df-3c0c36db1021"),
    took: "Description, point of view, promise and audience, in that order.",
  },
]

const coverReferences = [
  {
    name: "TheyDo · hero",
    href: mobbin("sites/sections", "df704d93-7bd9-4d34-9800-809a6b9b6a48"),
    took: "A headline, one line, two buttons, then the product itself. Nothing else above the fold.",
  },
  {
    name: "Mintlify · home",
    href: mobbin("screens", "4cc8ee93-cf4e-4b9f-a905-8e11b2b9da9e"),
    took: "The real interface as the picture beside the headline.",
  },
  {
    name: "Headspace · video",
    href: mobbin("sites/sections", "6a5ae0f0-dec3-4f45-bf71-fdd05a2c8c5d"),
    took: "A still with one play button, and the length said up front (“take two minutes”).",
  },
  {
    name: "Vanta · hero",
    href: mobbin("sites/sections", "633e90b0-cbde-49f3-a0ed-6a155683e8b7"),
    took: "Words on the left, a film on the right, watchable without leaving the page.",
  },
  {
    name: "Dollar Shave Club · films",
    href: mobbin("screens", "851150bb-29ae-4f1e-8ec6-abac4078d7bd"),
    took: "Several short films side by side, each named, each with its own play button.",
  },
  {
    name: "Canva · product overview",
    href: mobbin("screens", "fabf5c85-9e74-425f-ac14-48054831aba3"),
    took: "A cover that carries the project name and the date as small labels.",
  },
  {
    name: "Wix · Symphony",
    href: mobbin("screens", "221b7199-d283-424f-8d7b-c2eaabea801b"),
    took: "A product named under its parent, with three short bold points instead of a paragraph.",
  },
]

const carouselReferences = [
  {
    name: "Shop · a row of cards",
    href: mobbin("sites/sections", "352c36a2-ddd8-48c3-ae49-8d5ffb4ce2db"),
    took: "The row's title on the left and two arrows on the right, above the cards.",
  },
  {
    name: "Webflow · a row of cards",
    href: mobbin("sites/sections", "88d774b5-01dd-4080-9c96-1fb14eb6fb16"),
    took: "The last card in view is cut by the edge, so it is plain there is more without a hint or a dot.",
  },
  {
    name: "Zendesk · a row of cards",
    href: mobbin("sites/sections", "9d315b53-c83f-44d1-baad-d5056bcf43ad"),
    took: "Each card is a picture with a short caption under it.",
  },
  {
    name: "Dropbox · a row of cards",
    href: mobbin("sites/sections", "ef9dd7d5-37c7-4ac5-8125-7216b28b84d3"),
    took: "The same four parts again: title, arrows, a cut card, a caption. A pattern this common needs no explaining.",
  },
]

const planReferences = [
  {
    name: "Metalab · one large statement",
    href: mobbin("sites/sections", "26e93485-a46d-464b-b795-f4eb9101403c"),
    took: "One claim in very large type, with little else on the screen.",
  },
  {
    name: "Ada · statement and numbered points",
    href: mobbin("sites/sections", "4cd5f15a-ff1c-413b-ae5b-f332c13e3fb5"),
    took: "A statement, then a few numbered points, each a short line.",
  },
  {
    name: "GitHub · free and paid",
    href: mobbin("sites/sections", "82878ecf-79fe-42dd-87f7-87f81f309866"),
    took: "What free includes, said as plainly as what paid adds.",
  },
  {
    name: "Town · at the limit",
    href: mobbin("sites/sections", "ecb6f1a3-0e13-46af-bdf6-4a30498d3433"),
    took: "What happens when you reach the limit gets a section of its own, in plain sentences.",
  },
]

const lookSources = [
  {
    name: "GrowAI UI kit · Figma",
    href: "https://www.figma.com/design/R3ZOMJt2L3NOwxyn3junEs",
    took: "The structure and sizes: a gray shell around an inset white canvas, corners that step down as things nest (16, 12, 8), hairline strokes, quiet raised controls, an ink primary, ink filter pills, tinted icon tiles, a gray tray around the prompt box. Its green-tinted colors and its font were not used.",
  },
  {
    name: "apple.com · palette",
    href: "https://www.apple.com",
    took: "The neutral grays (#F5F5F7 shell, #1D1D1F ink, #6E6E73 muted text, #D2D2D7 edges) and the green, yellow, blue and crimson-leaning red that became Spark's status colors. Calm and neutral, without the kit's green cast.",
  },
  {
    name: "Apple Fitness · Workout tile",
    href: "https://www.apple.com/apple-fitness-plus/",
    took: "The one brand color: the Workout tile's orange, sampled as orange-500 (#F94500). It marks what Spark is (the mark, credit meters, the focus ring) and the one action that matters in a view, on orange-600 so its white label reads at 4.6:1.",
  },
]

const buildLog = [
  { date: "Dec 4", what: "Read all 13 pages of graphon.ai and 222 docs pages into two research digests." },
  { date: "Dec 4", what: "Extracted the site's design tokens and delivered them as a shadcn/ui theme, with a living reference at /design-system and a matching Paper file." },
  { date: "Dec 4", what: "Drew the current sitemap and two paths for where Spark could live." },
  { date: "Dec 5", what: "Built /pricing from the system, after reviewing eight shipped pricing pages on Mobbin." },
  { date: "Dec 6", what: "Built Spark: a no-sign-up home with nine community examples, a cited chat space for each, and the credit bar with its side panel in five account states." },
  { date: "Dec 7", what: "Built Get more credits: top up or upgrade from inside the app, with a recommendation worked out from usage, a checkout placeholder and a receipt. Reviewed six top-up and upgrade flows on Mobbin first." },
  { date: "Dec 7", what: "Added the usage banner at 50, 80 and 100%, each opening Get more credits with the recommended option. Reviewed five usage-limit screens on Mobbin first." },
  { date: "Dec 7", what: "Built nine emails from one set of parts (usage at every 20%, receipts, team admin and member), each with thanks, used and left, something to try, costed community examples and a feedback line. Previews at /emails; raw HTML per email. Added \"Made with N credits\" to the example cards." },
  { date: "Dec 7", what: "Built Billing and plan (plan with usage-based advice, this period, six months of usage, auto top-up with a limit, payment via Stripe, invoices) after reviewing eight billing pages and six auto top-up settings on Mobbin. Added an account menu to the app bar." },
  { date: "Dec 7", what: "Built an inbox preview: the Spark emails among ordinary mail in a Gmail-style inbox inside a browser window, for an owner and a team member, on desktop and phone. Added neutral stage tokens to the system for software that isn't Graphon's." },
  { date: "Dec 7", what: "Rebuilt Spark's layout after Mindtrip and Luma: a side nav (New question, Explore, recent examples, credits, account), community examples with tag chips in a right pane that narrows to matches as you type, and a Sources pane in each example that shows files being read and opens each citation at its page, row or timestamp. Phones get a menu drawer and a Chat / Sources switch. Added tag chips to the system and an Explore page." },
  { date: "Dec 8", what: "Dropped DM Mono everywhere: labels and keys are now Instrument Sans 12 (keys in caps), in the app, the site and the emails. Painted a cover for each of the nine community examples with Higgsfield (GPT Image 2.6) and put them on the cards and in the emails, with a file-mix bar under each in place of the mosaic." },
  { date: "Dec 8", what: "Split the shell the way ChatGPT and Claude do: the side nav is only for asking (New question; Ask, Search and Research, one per Graphon API; Explore; Saved; Recent; the account), and a top bar holds Pricing, the credit bar and sign-up. The home's heading, placeholder and cost hint follow the kind of question. Reviewed eight AI app shells on Mobbin first." },
  { date: "Dec 8", what: "Added Workspace pages: Data sources (storage, sources table, Graphon's curated datasets), Connections (real storage ways, app and web connectors marked Concept) and API (masked keys, the plugin, MCP server and CLI, endpoints, the shared credit meter). The side nav gained Workspace, Projects and Pinned; \"New question\" became \"New Spark\". Reviewed connector and API-key pages on Mobbin first." },
  { date: "Dec 8", what: "Made the side nav collapsible to an icon rail and resizable (200–520), and the Sources and Community panes resizable, with a new resize handle in the system. The conversation keeps 480: a wider nav goes over it and steps back when you click into the chat." },
  { date: "Dec 8", what: "Moved Ask, Search and Research from the side nav into a mode picker in the composer, and put chats ahead of the workspace pages in the nav. Gave Spark a tool surface (6px corners, gray edges, hairlines, no cyan stripe or hard shadow) through a new --edge token and radius steps that scale from --radius, so marketing stays square and ink. Added Light / Dark / Match system to the account menu. Fixed the floating shadow, which ignored dark mode. Checked light and dark, the mode switch keeping the draft, the theme switch, phones at 375, and that /pricing still renders square and ink." },
  { date: "Dec 8", what: "Took the modes out entirely: one composer, no \"Ask\" label anywhere (\"Follow up\", \"Your question\", \"Pick up where you left off\" instead). Removed all-caps labels in Spark, made the nav's groups fold with a chevron, and gave Spark its own logo (cyan spark tile, \"Spark\", \"by Graphon\") in place of the Graphon Labs lockup. Fixed two things the Paper sync caught: the out-of-credits alert shrinking inside the credit panel, and the cyan stripe still on sheets." },
  { date: "Dec 8", what: "Replaced the chalky status colors with a functional palette (green go, yellow slow down, red stop, blue info, each with a text shade), in the app, the pricing page and the emails. Took the cyan paint gradient off every button, tag and note: the recommended action is solid ink. Dropped the last \"ask\" wording (\"Your question\", \"Add credits to keep going\")." },
  { date: "Dec 8", what: "Swapped the placeholder Spark tile for the real Spark artwork (mark, wordmark and lockup in public/brand/spark), drawn in the text color for light and dark, standing alone in the header the way ChatGPT and Claude do, with \"Spark by Graphon Labs\" in the nav footer. The Graphon Labs lockup and marketing pages are unchanged." },
  { date: "Dec 8", what: "Credits show in one place: the credit bar in the top bar now shows the percentage used (\"50%\"), and the exact count lives in the panel it opens. Dropped the 50% banner, which only repeated the bar; the 80% and 100% banners now lead with what happens next (\"Running low on credits.\") instead of the number." },
  { date: "Dec 8", what: "Stopped coloring text: counts, percentages, tags and the credit panel are ink or gray, and status shows in the bar, the tag border or a small icon (the panel's yellow-brown count is gone). Gave Spark's buttons depth so they're easy to find: a raised near-white fill with a soft shadow, a sheen on the ink button, a 1px press; Pricing, Sign in and other real actions moved from ghost to outline. graphon.ai's square, flat buttons are unchanged." },
  { date: "Dec 8", what: "Swapped in the updated Spark mark. The top-left corner now shows the wordmark alone, centered on its capitals; the mark moved to where Claude puts its own: beside the home heading, under the latest answer, turning while Spark reads, at the top of the collapsed rail, and as the tab icon. Fixed the \"2 months free\" note, which had gone dark-on-dark on the selected Yearly segment." },
  { date: "Dec 8", what: "Folded Explore into Home (the nav item is now Home; /spark/explore redirects) and reframed the gallery as sample data to try: \"Try it on sample data\", cards with file count, \"Free to try · no account\" and an always-visible \"Try it →\" instead of author handles, open counts and credits spent." },
  { date: "Dec 8", what: "Made the nav work like Claude's: \"New Spark\" is home (a nav row with an ink plus circle, highlighted when you're on it), and the separate Home item is gone, on the rail too." },
  { date: "Dec 8", what: "Firmed up contrast in the product only. graphon.ai's hairline grays read fine on a page but vanished in Spark, so the tool surface now has its own steps: dividers 1.5:1, button and menu edges 2.35:1, form fields 3.2:1, a visible hover fill, darker gray text. Marketing pages keep the paper look." },
  { date: "Dec 8", what: "One blue. Pen (#2A3FB8) and three near-identical status and stage blues were doing overlapping jobs; info alerts and banners now use pen, and the email preview's mail-client stage went neutral gray. Then cut the stage to one gray per job: selected folder and compose share the tab-strip gray, hover shares the search field's." },
  { date: "Dec 8", what: "One color per status: green, yellow, red, blue. Dropped the \"strong\" shades (dark brown for warning, dark green, dark red): they only existed for colored text, which the system no longer uses, and the brown never read as a warning. Email numbers are ink too." },
  { date: "Dec 8", what: "Built sign-up like Perplexity's (/signup): a placeholder account step, a welcome with two quiet cards (a row of file chips, a title, one line), three one-at-a-time questions with earlier answers stacked faded above, and a plan step that suggests a plan from the answers. Paid plans stop at a Stripe placeholder. New accounts land on a Claude-style home (\"Good afternoon, Maya\") with their field's sample data first and an empty nav. Added Options (multi-select chips and cards) and the sign-up glow to the system." },
  { date: "Dec 8", what: "Swapped in the final Spark mark everywhere (the app, the tab icon, the mark and lockup files): nine strokes turning around a center, drawn in the text color so it works in light and dark, and still the mark that turns while Spark reads. Sign-up now carries the Spark tab icon too." },
  { date: "Dec 8", what: "Split the nav's \"Projects and chats\" into Projects and Recent (your recent Sparks), each with its own empty line. And the nav no longer vanishes on mid-size screens: from 640 to 1023 it's an icon rail with names on hover, like Perplexity's; Projects and Recent open their lists from the rail, and the mark at the top opens the full nav over the page. Phones keep the menu button." },
  { date: "Dec 8", what: "Easier to see: product icons went from a 1.5 to a 2px stroke and nav icons from gray to ink, gray text in the product got darker (8:1 and 5.9:1 in light, 9.5:1 and 6.7:1 in dark), and New Spark stopped looking selected on the home, since it's an action, as Claude's New chat is." },
  { date: "Dec 8", what: "The nav's fold arrows are full strength and 16px (they were 14px at 60% and hard to find)." },
  { date: "Dec 8", what: "A real prompt box, shared by the home and the examples (Composer): a raised, rounded box with an add-files button, the cost and a round send button that wakes up when you type, like ChatGPT's, Claude's and Perplexity's. On the home it sits right under the greeting. Removed the \"Try one\" starter questions and the \"A question about bread, margins…\" placeholder; the home now says what Spark does (remembers your files and how they connect) rather than \"ask a question, get answers\"." },
  { date: "Dec 8", what: "Swapped the prompt box's generic + for a row of connect buttons over it, one per kind of data: photo library, video library, spreadsheets, documents, asset library. Each opens where that kind lives (YouTube, Frame.io, Google Sheets, Bynder…) plus Upload; connectors beyond upload are a concept." },
  { date: "Dec 8", what: "Spark speaks for itself in the product: the visitor home asks \"What are you working on?\" (was \"What do you want Graphon to remember?\"), with no pitch line under it: Spark isn't about remembering things, and it isn't question-and-answer, and Data sources, Connections and the link notice say Spark, not Graphon. Graphon stays where it's the company: its docs, its plugin, its curated datasets." },
  { date: "Dec 8", what: "Spark as the consumer product. New first sample, Family Library (a fictional camera roll of 8,412 photos and videos), whose search returns the moments themselves: six stills cued to when the candles go out, each opening the clip at that second. Added a Health and fitness connect button (Apple Health, Garmin Connect, Strava, golf-shot CSV exports), a photo file type with its own tone, and photographic covers for every sample in place of the paintings (all made with Higgsfield). Results drop the question-and-answer labels: no \"Your question\", \"Saved result\", \"Keep going\"." },
  { date: "Dec 8", what: "The side nav opens and collapses the way Perplexity's does: one click either way between the full nav (240) and the icon rail, the Spark mark turning into the open button on hover. Dropped drag-to-resize and the nav sliding over the page. In the drawer (tablet and phone) the X now sits in the logo row, centred with the logo, instead of floating below it." },
  { date: "Dec 9", what: "Reworked the Spark home after Perplexity's: one centred column with the mark, the heading, the connect buttons (one-word names so they fit one row) and the prompt box; under it a row of three sample prompts with a shuffle, and one featured sample. While you type, the closest samples list under the box and Enter opens the first. The right-hand sample pane is gone; the full gallery is Sample data in the nav. Removed the \"concept, not an official page\" line from the nav and sign-up." },
  { date: "Dec 9", what: "A side panel on the home, after Claude Code's: Personal and Developer tabs over folding sections of compact rows. With nothing done yet, Personal offers sample data and connections to try, and \"Made with Spark\", videos people cut from what they found (placeholders for real walkthrough videos). A member sees their connections with item counts. Developer holds usage, API keys, the plugin, MCP server and CLI, and storage, so developer tools have a home that isn't the consumer path." },
  { date: "Dec 9", what: "Renamed the Family Library sample to Photo Library (now /spark/photo-library)." },
  { date: "Dec 9", what: "Samples named after where the data lives: Apple Health, Garmin (golf scorecards, shot tracking and a range video) and Strava, next to Photo Library. These samples now open on \"What do you want to make?\": three things a person might make from that data (a birthday video, a first-day-of-school album, the dog growing up; a sleep chart, a summary for the doctor; real club distances). Each is a saved result, so free; follow-ups cost a credit." },
  { date: "Dec 9", what: "Two kinds of user, each with the right tools. A consumer who doesn't know what to ask sees real output first: \"Made with Spark\" videos now sit under the prompt box. The side panel holds sample data to try and connections. A sample hands you a prompt and runs it: the card shows the prompt, and picking it reads the files and returns the result. Connect buttons say Connect, never Sign up: they open a dialog that says what the Free plan allows with that connection and what the next plan adds. Developers get the same on the Developer tab (Create, Install, Set up)." },
  { date: "Dec 9", what: "Try before sign-up. Personal sources (Apple Photos, Apple Health, Garmin, Strava, Google Photos, Google Health) connect free with no account: the dialog says what you can bring (one album, up to 100 photos and videos) and that you get 5 free tries. A connected source gets its own item in the left nav and its own page, where you prompt it (\"Ask your photo library\"). The sources are named and one click away over the prompt box and first in the side panel, instead of sitting inside menus. \"Free questions\" is now \"Free tries\"." },
  { date: "Dec 9", what: "Developer pages left the consumer nav. Data sources, Connections and API are now on the side panel's Developer tab, and in the account menu for a member, so the left nav is only your work and your data. Below 1280 the side panel opens as a sheet, so both tabs are reachable on any screen." },
  { date: "Dec 9", what: "A design system you can build from. /design-system now has its own navigation: brand, colors, typography, space and shape, every component in every state (rest, hover, focus, pressed, on, disabled, working, error), and six page templates for web and mobile, each drawn to scale and shown as the real page. Building it turned up gaps, now fixed: several controls had no keyboard focus style, the switch was square, chips and options had no disabled style, and there was no spinner, skeleton, avatar, empty state or field wrapper." },
  { date: "Dec 9", what: "A wider palette. Eight accent hues (red, orange, yellow, green, cyan, blue, violet, pink), each with a solid, a soft tint and a strong step, checked for contrast in light and dark. In Spark each kind of source and file has its own hue, charts get eight series, and status rides the same hues. The interface itself stays paper and ink, and words are never colored. Reviewed eleven shipped products on Mobbin first." },
  { date: "Dec 9", what: "Spark off the screen. A brand kit (tee, mug, business cards, tote, cap, notebook, stickers) mocked up with an image model (Nano Banana 3) from the real logo artwork, with the flat print artwork beside it, and two short brand films, on /brand/in-use." },
  { date: "Dec 9", what: "Wrote the product requirements as the README, and built a cover page at / (the films playable in place, live previews of the demo, the design system and the PRD, the plan in short) and the full PRD at /prd, read from the README. Reviewed seven hero, video and overview patterns on Mobbin first." },
  { date: "Dec 9", what: "Brand became its own section at /brand, apart from the design system, with a written brand story: the idea, four story beats, the name and the mark, Spark beside Graphon, personality, voice, and the claims a writer may make. Reviewed six brand and story pages on Mobbin first." },
  { date: "Dec 9", what: "The cover page gained a Brand way in, the brand in short, and Walk the demo: direct links to each part of the product in the order a person meets it, from the first visit to billing. Arrows beside text now sit 1px lower, on the middle of the lowercase letters." },
  { date: "Dec 9", what: "Brand story rewritten to sell the outcome, not the mechanism. Lines that described how it works (\"one sentence away\", \"find it by describing it\") are gone." },
  { date: "Dec 10", what: "Sources renamed for the thing, not the app: Apple Photos is now Photo Library and Apple Health is now Health. The device or service (iPhone, Mac, Google Photos; Apple Health, Google Health) is picked inside the connect dialog, and a photo library starts on the device you're using. Gmail and Google Sheets became Email and Spreadsheets." },
  { date: "Dec 10", what: "Home: the sample prompts under the box now centre and wrap like the connect buttons above it, so the two rows line up and no prompt is cut off mid-word." },
  { date: "Dec 10", what: "Rebuilt color as named ramps after an audit found 116 opaque colors, 19 pairs of grays nobody could tell apart, and components minting more with hex and color-mix. Now one warm neutral ramp of 14 steps serves both themes, eight hue ramps share five steps, and Graphon's pastels, paint and the mail-client grays are closed sets: 76 values, each written once. Tokens point at steps, components use tokens, and npm run lint fails on anything else. Four audit agents found the problems, I drafted the plan, three review agents checked it against the goal, for regressions and by compiling it; their fixes are in. Every rendered color on all 31 pages, in light and dark, lands on a step." },
  { date: "Dec 10", what: "Did the same for sizes: 297 pixel values typed into classes became named tokens (four small text sizes, three content widths, one underline offset set once) or steps of the 4px spacing scale, with no visual change, and lint rejects new ones." },
  { date: "Dec 10", what: "Had a fresh agent try to prove the color work had not met its goal. It planted 20 violations and the check caught 3, so the check now also rejects color keywords, shades made from token variables, filters, Tailwind's default shadows, off-scale opacities and stray imports of the ramps: all 16 kinds of probe are caught. Transparencies went from 27 one-off strengths to nine. In dark, controls share the card's step as they do in light (a meter track inside a button was invisible), and \"stop\" is the red hue with an ink label, because the deeper red fell under 3:1 on dark rows." },
  { date: "Dec 10", what: "Spark Widgets: a library of 366 animated widgets (activity rings, thermostat, flight status, budgets and more) brought in from a widget kit and restyled to the system, at /spark/widgets. Corners went from 16–24px to the 9px card radius, the glow and squircle shells became a plain card with a hairline edge, colored text became ink with the hue on the icon, and the kit's own font and blue gave way to Instrument Sans and the system's tokens, in light and dark. They're grouped by where the data comes from (Health and fitness, Home, Car, Weather, Travel, Money, Work) so they can be wired to connections and placed on dashboards. Reviewed fourteen dashboards and widget pickers on Mobbin first." },
  { date: "Dec 10", what: "Projects. Connecting a source now makes something: a project named for it (Apple Health), with a dashboard as its landing page (an ask box, recent chats, widgets drawn from the data, alerts), a chat whose answers cite the numbers they used, an Alerts page with a history, and a Data page (a spreadsheet with filters, sorting, columns and CSV export). The project can be renamed and given an icon, an emoji or a picture. A new dashboard can combine sources from a prompt: tick a watch, a ring, a water bottle and a food log, ask for net calories through the day, and Spark builds it. Widgets and alerts can also be asked for in plain words. The side nav's Your data and Projects became one Projects list. Reviewed thirty dashboards, widget pickers, alert rules, data tables, icon pickers and prompt-built dashboards on Mobbin first." },
  { date: "Dec 10", what: "Templates. The prompts under the home's box are now ideas grouped by what you can connect: Media, Health, Smart home and Money, seventeen in all (family photos that aren't backlit, how my sleep changes my runs, who came to the door this week, what moves my credit score). Each opens as a finished dashboard on sample data that says what it reads and how it works. Use this template asks for your own sources in place of the sample, then builds your dashboard from Spark Widgets; the health ones become projects. Reviewed eighteen template galleries, previews and connect-to-set-up flows on Mobbin first." },
  { date: "Dec 10", what: "Introductory pricing: tiered discounts that grow with the plan, 20 points more on yearly, no end date. The rules are three values in lib/plans; /pricing shows it on and /pricing/list shows the page without it. Six shipped discount pages on Mobbin set the pattern." },
  { date: "Dec 10", what: "Introductory prices carried into the upgrade dialog, the billing page, invoices and the receipt, and the email the terms promise: a notice 30 days before a price changes, with the date, the price before and after, what stays the same, and yearly as the way to pay less. Four billing screens on Mobbin set its shape." },
  { date: "Dec 10", what: "Rebuilt the cover page and the plan to show, not tell. The cover opens on the project objective, then each part of the work (brand, onboarding, workspace for everyone, workspace for developers, pricing and credits, emails, design system) in a side-scrolling row of live screens, after four carousels on Mobbin. Added a chart of how free becomes paid: five tries with no account, 25 credits for signing up, 25 more every Monday, then paid, with what each step teaches us. /prd is now nine screens with one headline and one picture each, and the open questions say what we don't know and how we find out. The design system opens on highlights from every section, Actions is now Buttons, and the carousel joined the system. Live previews load only when they come on screen." },
  { date: "Dec 10", what: "Two clocks. Credits now reset every Monday on every plan, paid ones included, and billing stays monthly: the plans read 25, 125, 6,250 and 25,000 credits a week, the pace line names the day you will run out (\"on Friday\"), the usage history is drawn by the week, and the billing page says when the next bill is and when credits reset as two separate rows. The pricing page has a question for it, and the emails follow: 80% and 100% at most once a week, the earlier ones once each. The auto top-up limit stays monthly because it is money." },
  { date: "Dec 16", what: "Restyled Spark from the ground up. The structure and sizes come from the GrowAI UI kit in Figma (a gray shell around a white canvas inset 12px, 16/12/8px corners as things nest, hairlines, quiet raised buttons, an ink primary, ink filter pills, a gray tray around the prompt box), the neutrals from apple.com's grays (a new gray ramp), the status colors from Apple's green, yellow, blue and a crimson-leaning red, and one brand color: orange, sampled from the Workout tile. Orange marks what Spark is and the one action that matters in a view; the usage banner's button stays ink so a page never shows two. Inter Display (Inter at its 32pt optical size) is now the only font in Spark, and the type scale became tokens per surface, so the same classes read Inter Display in Spark and Instrument Sans on Graphon Labs' pages, which did not change. Measured on the color reference: text 16.8:1 on the canvas, muted text 5.1:1, the orange button's label 4.6:1, field outlines 3.6:1. DESIGN.md and every page of the design system were rewritten to match the code." },
  { date: "Dec 17", what: "The emails moved to Spark's look: a white card on the gray shell, hairlines, 16/12/8px corners, Inter, the orange mark in the header and one orange button, with Spark's meter colours in the usage bar. The pages that show them follow. The cover page got a light and dark button, and its links open in new tabs so the cover stays open to come back to. A visitor now has the account menu, under the sign-up card, so Appearance is reachable before there is an account. \"The story\" left the brand page." },
  { date: "Dec 23", what: "Rewrote the brand message, on Chris's direction. Spark is your own private AI, for all your data: it finds the connections between sources (sleep and runs, food and rest) without sharing data between them or handing files to a third party. The earlier idea line, about an answer you had all along, is gone from the cover, the brand story, the design system, the sign-up welcome and the README. How the privacy promise is kept is now a question for engineering." },
]

export default function NotesPage() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="wrap flex h-15 items-center">
        <Link href="/" aria-label="Concept index">
          <Logo />
        </Link>
      </header>
      <main className="flex-1">
        <div className="wrap pt-16 pb-20">
          <p className="mb-5 type-label">Spark · self-serve concept · rationale</p>
          <h1 className="type-display-xl">Notes.</h1>
          <p className="mt-6 max-w-155 type-body-lg">
            Why each screen is the way it is, what it borrows from, and what needs an answer from engineering before it
            could ship.
          </p>
        </div>

        <SiteSection id="pricing" label="01 · Pricing page">
          <h2 id="pricing-title" className="type-heading-lg">
            What changed from graphon.ai/pricing, and why
          </h2>
          <p className="mt-3 max-w-measure type-body text-muted-foreground">
            Same plans, same prices, same look. The changes are about a self-serve visitor understanding the unit, the
            limits and what happens at the edge of them.{" "}
            <Link href="/pricing" className="text-foreground underline hover:decoration-2">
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

        <SiteSection id="spark" label="02 · Spark and the credit bar">
          <h2 id="spark-title" className="type-heading-lg">
            Into the product first, credits always in view
          </h2>
          <p className="mt-3 max-w-measure type-body text-muted-foreground">
            The same funnel from both ends: Spark gets people to a first answer without an account, and the credit bar
            makes sure nobody is surprised later. A switch in the bottom-left corner of Spark flips between a visitor
            and a Personal workspace at 20%, 40%, 50%, 60%, 80%, out of credits, topped up, and heavy use (where Team is the better
            deal). Top up or upgrade from the credit panel to walk through Get more credits.{" "}
            <Link href="/spark" className="text-foreground underline hover:decoration-2">
              Open /spark
            </Link>
          </p>
          <Table className="mt-8">
            <TableHeader>
              <TableRow>
                <TableHead className="w-1/2">Decision</TableHead>
                <TableHead>Why</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sparkDecisions.map((r) => (
                <TableRow key={r.change} className="hover:bg-transparent">
                  <TableCell className="align-top whitespace-normal">{r.change}</TableCell>
                  <TableCell className="align-top whitespace-normal text-muted-foreground">{r.why}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <h2 className="mt-14 type-heading-lg">Spark&apos;s look (Dec 16, 2026)</h2>
          <p className="mt-3 max-w-measure type-body text-muted-foreground">
            Spark is software people work in for hours, so it should read as a calm product, not a brochure. The structure
            comes from a UI kit built for that, the colors from apple.com, and one orange makes it recognisable. Graphon
            Labs&apos; own pages keep the paper and ink of graphon.ai.
          </p>
          <ul className="mt-8 border-t border-foreground">
            {lookSources.map((r) => (
              <li key={r.href} className="grid gap-x-8 gap-y-1 border-b py-4 md:grid-cols-[260px_1fr]">
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="type-heading-sm underline hover:decoration-2"
                >
                  {r.name}
                </a>
                <span className="type-body-sm text-muted-foreground">{r.took}</span>
              </li>
            ))}
          </ul>
          <h2 className="mt-14 type-heading-lg">Billing and plan</h2>
          <p className="mt-3 max-w-measure type-body text-muted-foreground">
            Where a workspace sees its plan, its credits over time, auto top-up and invoices. Every number follows the demo
            state, so it agrees with the credit bar, the banners and the emails.{" "}
            <Link href="/spark/billing?demo=heavy" className="text-foreground underline hover:decoration-2">
              Open /spark/billing
            </Link>
          </p>
          <Table className="mt-8">
            <TableHeader>
              <TableRow>
                <TableHead className="w-1/2">Decision</TableHead>
                <TableHead>Why</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {billingDecisions.map((r) => (
                <TableRow key={r.change} className="hover:bg-transparent">
                  <TableCell className="align-top whitespace-normal">{r.change}</TableCell>
                  <TableCell className="align-top whitespace-normal text-muted-foreground">{r.why}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <h2 className="mt-14 type-heading-lg">Emails</h2>
          <p className="mt-3 max-w-measure type-body text-muted-foreground">
            Nine emails built from one set of parts: usage at every 20%, two receipts, and a Team admin and member pair. Each
            is real HTML (tables, inline styles) that a sending service could take as it is.{" "}
            <Link href="/emails" className="text-foreground underline hover:decoration-2">
              Open /emails
            </Link>
            , or{" "}
            <Link href="/emails/inbox" className="text-foreground underline hover:decoration-2">
              see them in an inbox
            </Link>
            .
          </p>
          <Table className="mt-8">
            <TableHeader>
              <TableRow>
                <TableHead className="w-1/2">Decision</TableHead>
                <TableHead>Why</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {emailDecisions.map((r) => (
                <TableRow key={r.change} className="hover:bg-transparent">
                  <TableCell className="align-top whitespace-normal">{r.change}</TableCell>
                  <TableCell className="align-top whitespace-normal text-muted-foreground">{r.why}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </SiteSection>

        <SiteSection id="references" label="03 · References">
          <h2 id="references-title" className="type-heading-lg">
            Pricing pages reviewed on Mobbin
          </h2>
          <p className="mt-3 max-w-measure type-body text-muted-foreground">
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
                  className="type-heading-sm underline hover:decoration-2"
                >
                  {r.name}
                </a>
                <span className="type-body-sm text-muted-foreground">{r.took}</span>
              </li>
            ))}
          </ul>
          <h2 className="mt-14 type-heading-lg">Spark home, example chat and credit panel</h2>
          <p className="mt-3 max-w-measure type-body text-muted-foreground">
            What they share: the product opens on one question and a composer, examples are one click from a result,
            and the credit balance opens a small panel with the number, where it went and one way to get more.
          </p>
          <ul className="mt-8 border-t border-foreground">
            {sparkReferences.map((r) => (
              <li key={r.href} className="grid gap-x-8 gap-y-1 border-b py-4 md:grid-cols-[260px_1fr]">
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="type-heading-sm underline hover:decoration-2"
                >
                  {r.name}
                </a>
                <span className="type-body-sm text-muted-foreground">{r.took}</span>
              </li>
            ))}
          </ul>
          <h2 className="mt-14 type-heading-lg">The app shell: side nav, top bar and right pane</h2>
          <p className="mt-3 max-w-measure type-body text-muted-foreground">
            What they share: what you ask and what you saved live in a fixed column on the left, the plan and upgrade sit up
            top, the conversation stays in the middle, and whatever it is about opens on the right. Layout and behaviour come from these; colours, type
            and buttons stay Graphon&apos;s.
          </p>
          <ul className="mt-8 border-t border-foreground">
            {shellReferences.map((r) => (
              <li key={r.href} className="grid gap-x-8 gap-y-1 border-b py-4 md:grid-cols-[260px_1fr]">
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="type-heading-sm underline hover:decoration-2"
                >
                  {r.name}
                </a>
                <span className="type-body-sm text-muted-foreground">{r.took}</span>
              </li>
            ))}
          </ul>
          <h2 className="mt-14 type-heading-lg">Top up and upgrade</h2>
          <p className="mt-3 max-w-measure type-body text-muted-foreground">
            What they share: one short dialog, fixed amounts, the price due today, and a line on what happens after.
            None of them recommends an option from your own usage; that is what Get more credits adds.
          </p>
          <ul className="mt-8 border-t border-foreground">
            {creditReferences.map((r) => (
              <li key={r.href} className="grid gap-x-8 gap-y-1 border-b py-4 md:grid-cols-[260px_1fr]">
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="type-heading-sm underline hover:decoration-2"
                >
                  {r.name}
                </a>
                <span className="type-body-sm text-muted-foreground">{r.took}</span>
              </li>
            ))}
          </ul>
          <h2 className="mt-14 type-heading-lg">Sign-up and onboarding</h2>
          <p className="mt-3 max-w-measure type-body text-muted-foreground">
            The model is Perplexity&rsquo;s (from Chris&rsquo;s screenshots): one question per screen, earlier answers stacked faded
            above, ⌘↵ to go on, a plan at the end. On Mobbin they agree on the rest: big choices you can tap, several answers
            allowed, every question skippable, and the answers changing what you see first.
          </p>
          <ul className="mt-8 border-t border-foreground">
            {signupReferences.map((r) => (
              <li key={r.href} className="grid gap-x-8 gap-y-1 border-b py-4 md:grid-cols-[260px_1fr]">
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="type-heading-sm underline hover:decoration-2"
                >
                  {r.name}
                </a>
                <span className="type-body-sm text-muted-foreground">{r.took}</span>
              </li>
            ))}
          </ul>
          <h2 className="mt-14 type-heading-lg">Usage banners</h2>
          <p className="mt-3 max-w-measure type-body text-muted-foreground">
            What they share: one line, a close button for the early warning, and at the limit, what still works. Most
            say only that you are near a limit; the Spark banner adds when you will hit it at your pace.
          </p>
          <ul className="mt-8 border-t border-foreground">
            {bannerReferences.map((r) => (
              <li key={r.href} className="grid gap-x-8 gap-y-1 border-b py-4 md:grid-cols-[260px_1fr]">
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="type-heading-sm underline hover:decoration-2"
                >
                  {r.name}
                </a>
                <span className="type-body-sm text-muted-foreground">{r.took}</span>
              </li>
            ))}
          </ul>
          <h2 className="mt-14 type-heading-lg">Cover page</h2>
          <p className="mt-3 max-w-measure type-body text-muted-foreground">
            The page at / is a way in to everything else, not an announcement. What the references share: say what it
            is in one line, put the ways in as buttons, and let the film play where it sits. The Spark cover adds who
            made it, for whom and when. Rebuilt on Dec 10: the objective now comes first, then every part of the
            work in its own side-scrolling row of live previews, so the page shows the work instead of linking to it.
          </p>
          <ul className="mt-8 border-t border-foreground">
            {coverReferences.map((r) => (
              <li key={r.href} className="grid gap-x-8 gap-y-1 border-b py-4 md:grid-cols-[260px_1fr]">
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="type-heading-sm underline hover:decoration-2"
                >
                  {r.name}
                </a>
                <span className="type-body-sm text-muted-foreground">{r.took}</span>
              </li>
            ))}
          </ul>
          <h2 className="mt-14 type-heading-lg">Rows that scroll sideways</h2>
          <p className="mt-3 max-w-measure type-body text-muted-foreground">
            The cover shows each part of the work (brand, onboarding, the two workspaces, pricing and credits, emails,
            the design system) as a row of live screens you can scroll. The four references agree on the parts: the
            title on the left, two arrows on the right, a caption under each card, and the last card cut by the edge.
            None of them needs dots or moves by itself, so ours doesn’t either. The carousel is a system component
            now (Surfaces in the reference).
          </p>
          <ul className="mt-8 border-t border-foreground">
            {carouselReferences.map((r) => (
              <li key={r.href} className="grid gap-x-8 gap-y-1 border-b py-4 md:grid-cols-[260px_1fr]">
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="type-heading-sm underline hover:decoration-2"
                >
                  {r.name}
                </a>
                <span className="type-body-sm text-muted-foreground">{r.took}</span>
              </li>
            ))}
          </ul>
          <h2 className="mt-14 type-heading-lg">The plan, shown instead of written</h2>
          <p className="mt-3 max-w-measure type-body text-muted-foreground">
            /prd was a long document with a contents column. It is now nine screens, each one headline and one
            picture: the problem, the objective, how free becomes paid, the product, who it is for, the decisions, the
            open questions, success and rollout. The objective changed with it: first learn what’s working, then
            charge for it. Free access comes in three steps (five tries with no account, 25 credits for signing up, 25
            more every Monday; paid plans reset on the same Monday, with more), and each step is there to answer a question: how much free it takes before someone
            pays, what people who pay use most, and what they do just before they pay. The open questions are never
            folded away: each says what we don’t know, our guess today, and how we find out. The long written
            requirements stay in the README. Every number on the chart is a starting point to test.
          </p>
          <ul className="mt-8 border-t border-foreground">
            {planReferences.map((r) => (
              <li key={r.href} className="grid gap-x-8 gap-y-1 border-b py-4 md:grid-cols-[260px_1fr]">
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="type-heading-sm underline hover:decoration-2"
                >
                  {r.name}
                </a>
                <span className="type-body-sm text-muted-foreground">{r.took}</span>
              </li>
            ))}
          </ul>
          <h2 className="mt-14 type-heading-lg">Brand story</h2>
          <p className="mt-3 max-w-measure type-body text-muted-foreground">
            The page at /brand says what Spark means before it shows how it looks. What the references share: one
            large statement under a small label, the story as a few short headed paragraphs, and the voice shown as
            real lines to use and to avoid. Spark adds a table that sets it beside Graphon Labs, and the short list
            of technology claims a writer may make.
          </p>
          <ul className="mt-8 border-t border-foreground">
            {brandReferences.map((r) => (
              <li key={r.href} className="grid gap-x-8 gap-y-1 border-b py-4 md:grid-cols-[260px_1fr]">
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="type-heading-sm underline hover:decoration-2"
                >
                  {r.name}
                </a>
                <span className="type-body-sm text-muted-foreground">{r.took}</span>
              </li>
            ))}
          </ul>
          <h2 className="mt-14 type-heading-lg">Color</h2>
          <p className="mt-3 max-w-measure type-body text-muted-foreground">
            How shipped products use color. They agree: the interface stays neutral, and color arrives with content, as
            the identity of a thing (a soft tile under a saturated icon), a series in a chart, or a status. Each hue
            comes as a solid and a soft tint. Spark&apos;s eight accent hues follow that: one hue per kind of source and
            file, never on words or buttons.
          </p>
          <ul className="mt-8 border-t border-foreground">
            {colorReferences.map((r) => (
              <li key={r.href} className="grid gap-x-8 gap-y-1 border-b py-4 md:grid-cols-[260px_1fr]">
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="type-heading-sm underline hover:decoration-2"
                >
                  {r.name}
                </a>
                <span className="type-body-sm text-muted-foreground">{r.took}</span>
              </li>
            ))}
          </ul>
          <h2 className="mt-14 type-heading-lg">Billing and plan</h2>
          <p className="mt-3 max-w-measure type-body text-muted-foreground">
            Nine billing pages and six auto top-up settings. They agree on the order (plan, usage, payment, invoices) and on
            ending auto top-up with a sentence that names the charge and the ceiling.
          </p>
          <ul className="mt-8 border-t border-foreground">
            {billingReferences.map((r) => (
              <li key={r.href} className="grid gap-x-8 gap-y-1 border-b py-4 md:grid-cols-[260px_1fr]">
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="type-heading-sm underline hover:decoration-2"
                >
                  {r.name}
                </a>
                <span className="type-body-sm text-muted-foreground">{r.took}</span>
              </li>
            ))}
          </ul>
          <h2 className="mt-14 type-heading-lg">Widgets</h2>
          <p className="mt-3 max-w-measure type-body text-muted-foreground">
            Health dashboards and the widget pickers in work tools. They agree: a grid of fixed cells, one thing per
            card, the source named on the card, and widgets added from a searchable side panel while the dashboard stays
            in view. Spark groups its widgets by the connection that fills them.
          </p>
          <ul className="mt-8 border-t border-foreground">
            {widgetReferences.map((r) => (
              <li key={r.href} className="grid gap-x-8 gap-y-1 border-b py-4 md:grid-cols-[260px_1fr]">
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="type-heading-sm underline hover:decoration-2"
                >
                  {r.name}
                </a>
                <span className="type-body-sm text-muted-foreground">{r.took}</span>
              </li>
            ))}
          </ul>
          <h2 className="mt-14 type-heading-lg">Projects, dashboards, alerts and the data table</h2>
          <p className="mt-3 max-w-measure type-body text-muted-foreground">
            What a connection turns into. They agree: today&apos;s number first and its history behind it; a widget
            picked from a library and seen at its real size before it lands; an alert written as one sentence with three
            blanks; a table whose filters are rows of column, comparison and value; and a dashboard asked for in words,
            then edited one widget at a time. Spark puts all of it under one project per source, and lets a project
            read from several.
          </p>
          <ul className="mt-8 border-t border-foreground">
            {projectReferences.map((r) => (
              <li key={r.href} className="grid gap-x-8 gap-y-1 border-b py-4 md:grid-cols-[260px_1fr]">
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="type-heading-sm underline hover:decoration-2"
                >
                  {r.name}
                </a>
                <span className="type-body-sm text-muted-foreground">{r.took}</span>
              </li>
            ))}
          </ul>
          <h2 className="mt-14 type-heading-lg">Emails</h2>
          <p className="mt-3 max-w-measure type-body text-muted-foreground">
            Mobbin has few emails, but it has the settings behind them. They agree: usage alerts go to owners and admins,
            at a few fixed thresholds; receipts lead with the amount and one button.
          </p>
          <ul className="mt-8 border-t border-foreground">
            {emailReferences.map((r) => (
              <li key={r.href} className="grid gap-x-8 gap-y-1 border-b py-4 md:grid-cols-[260px_1fr]">
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="type-heading-sm underline hover:decoration-2"
                >
                  {r.name}
                </a>
                <span className="type-body-sm text-muted-foreground">{r.took}</span>
              </li>
            ))}
          </ul>
        </SiteSection>

        <SiteSection id="questions" label="04 · Questions for engineering">
          <h2 id="questions-title" className="type-heading-lg">
            Assumptions to verify
          </h2>
          <ol className="mt-8 border-t border-foreground">
            {questions.map((q, i) => (
              <li key={q} className="grid grid-cols-[40px_1fr] gap-x-4 border-b py-4">
                <span className="type-label pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                <span className="max-w-chat type-body-sm">{q}</span>
              </li>
            ))}
          </ol>
        </SiteSection>

        <SiteSection id="build-log" label="05 · Build log">
          <h2 id="build-log-title" className="type-heading-lg">
            What shipped
          </h2>
          <ul className="mt-8 border-t border-foreground">
            {buildLog.map((b) => (
              <li key={b.what} className="grid grid-cols-[72px_1fr] gap-x-4 border-b py-4">
                <span className="type-label pt-0.5">{b.date}</span>
                <span className="max-w-chat type-body-sm">{b.what}</span>
              </li>
            ))}
          </ul>
        </SiteSection>
      </main>
      <SiteFooter />
    </div>
  )
}
