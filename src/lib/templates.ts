// Templates (decided Dec 10, 2026): the ideas under the home's prompt box. Each one is a finished
// dashboard built on sample data, grouped by the part of your life it reads: Media, Health, Smart
// home, Money. You open one, see what it does, then make it yours: Spark asks for the sources it
// reads, swaps the sample for your data and draws your own dashboard with Spark Widgets.
//
// A template whose sources Spark's projects already read (a ring, a watch, a food log) becomes a
// project, with its Chat, Alerts and Data tabs. The others (photos, smart home, money) end on the
// template's own page until projects read those sources too. Everything here is scripted for the
// concept: which services can feed a template is a question for engineering (see /notes).

import type { Hue } from "@/components/ui/icon-tile"
import type { Widget, WidgetKind, WidgetSize } from "@/lib/projects"

export type TemplateGroup = { id: "media" | "health" | "home" | "money"; name: string; icon: string; hue: Hue; line: string }

/** The four groups, in the order the home shows them. Named for the part of your life, not a vendor. */
export const templateGroups: TemplateGroup[] = [
  { id: "media", name: "Media", icon: "images", hue: "pink", line: "Your photos and videos" },
  { id: "health", name: "Health", icon: "activity", hue: "red", line: "Sleep, workouts, food and mood" },
  { id: "home", name: "Smart home", icon: "house", hue: "yellow", line: "Doorbell, cameras, heating and power" },
  { id: "money", name: "Money", icon: "wallet", hue: "green", line: "Spending, credit, savings and bills" },
]

/**
 * Something a template reads: the thing in your life, with the devices and services it can come
 * from. `source` is its id in `src/lib/workspace.ts` when Spark already connects it there; the
 * rest are connected from the template (a concept).
 */
export type Feed = { id: string; name: string; icon: string; hue: Hue; from: string[]; source?: string }

export const feeds: Feed[] = [
  { id: "photos", name: "Photo Library", icon: "images", hue: "pink", from: ["iPhone or iPad", "Android phone", "Mac", "Windows PC", "Google Photos"], source: "photos" },
  { id: "health", name: "Health", icon: "activity", hue: "red", from: ["Apple Health", "Google Health", "Samsung Health"], source: "health" },
  { id: "watch", name: "Watch", icon: "watch", hue: "blue", from: ["Apple Watch", "Fitbit", "Pixel Watch", "Whoop"], source: "watch" },
  { id: "ring", name: "Ring", icon: "ring", hue: "violet", from: ["Oura", "Ultrahuman", "Galaxy Ring"], source: "ring" },
  { id: "water", name: "Water", icon: "water", hue: "cyan", from: ["HidrateSpark bottle", "WaterMinder", "LARQ bottle"], source: "water" },
  { id: "food", name: "Food log", icon: "food", hue: "green", from: ["Cal AI", "MyFitnessPal", "Lose It!", "Cronometer"], source: "food" },
  { id: "mood", name: "Mood log", icon: "smile", hue: "orange", from: ["Daylio", "How We Feel", "Bearable", "A notes app"] },
  { id: "home", name: "Smart home", icon: "house", hue: "yellow", from: ["Apple Home", "Google Home", "SmartThings", "Alexa"] },
  { id: "doorbell", name: "Doorbell and cameras", icon: "doorbell", hue: "blue", from: ["Ring doorbell", "Nest", "Arlo", "Eufy", "Wyze"] },
  { id: "power", name: "Electricity use", icon: "zap", hue: "orange", from: ["Your smart meter", "Sense", "Emporia", "Smart plugs"] },
  { id: "bank", name: "Bank and cards", icon: "wallet", hue: "green", from: ["Chase", "Bank of America", "Capital One", "American Express", "A statement export"] },
  { id: "credit", name: "Credit report", icon: "gauge", hue: "violet", from: ["Experian", "Credit Karma", "Your card's app"] },
  { id: "bills", name: "Utility bills", icon: "receipt", hue: "cyan", from: ["Emailed bills", "Your utility's site", "PDF bills"] },
]

export const getFeed = (id: string) => feeds.find((f) => f.id === id)

/** One thing a template needs: what it is called here ("Sleep"), where it comes from, and the sample standing in for it. */
export type Slot = { feed: string; as: string; sample: string }

export type Photo = { src: string; alt: string; note: string }

/** One tile of a template's dashboard. `spec` is a project widget or a library widget; the rest are drawn by the template. */
export type Tile =
  | { kind: "spec"; spec: Widget }
  | { kind: "finding"; text: string; basis: string }
  | { kind: "stat"; title: string; subtitle: string; icon: string; hue: Hue; value: string; unit?: string; note: string }
  | { kind: "bars"; title: string; subtitle: string; icon: string; hue: Hue; bars: { label: string; value: number; say: string }[] }
  | { kind: "list"; title: string; subtitle: string; icon: string; hue: Hue; size: "medium" | "large"; rows: { when: string; what: string; note: string }[] }
  | { kind: "photos"; title: string; subtitle: string; size: "large" | "xlarge"; photos: Photo[] }

export type Template = {
  id: string
  group: TemplateGroup["id"]
  /** The pill: the question, as the person would ask it. */
  title: string
  /** The project's name once it is yours. */
  name: string
  /** One line on what you get. */
  what: string
  /** The prompt behind it: what Spark is asked to do with the data. */
  prompt: string
  /** What Spark does, in order. */
  steps: string[]
  icon: string
  hue: Hue
  slots: Slot[]
  tiles: Tile[]
}

// A project widget, as `src/lib/projects.ts` writes them.
const first: Record<WidgetKind, WidgetSize> = { stat: "s", ring: "s", bars: "m", line: "m", today: "m", workouts: "m", meals: "m", balance: "l", insight: "m", kit: "m" }
const w = (kind: WidgetKind, metric?: string, size?: WidgetSize): Tile => ({
  kind: "spec",
  spec: { id: [kind, metric ?? "x", size ?? first[kind]].join(":"), kind, size: size ?? first[kind], metric },
})
const noticed = (insight: string): Tile => ({ kind: "spec", spec: { id: `insight:${insight}:m`, kind: "insight", size: "m", insight } })
/** A widget from the library, by its key ("smart-home/doorbell"). */
const kit = (key: string): Tile => ({ kind: "spec", spec: { id: `kit:${key}`, kind: "kit", size: "m", kit: key } })
const found = (text: string, basis: string): Tile => ({ kind: "finding", text, basis })

const moment = (name: string, alt: string, note: string): Photo => ({ src: `/examples/moments/${name}.jpg`, alt, note })

const photoSlot: Slot = { feed: "photos", as: "Photo Library", sample: "12 photos from a sample family album" }

export const templates: Template[] = [
  // ── Media ──────────────────────────────────────────────────────────────────
  {
    id: "not-backlit",
    group: "media",
    title: "Family photos that aren't backlit",
    name: "Family photos, well lit",
    what: "Every photo of your family where you can see the faces, with the washed-out and too-dark ones set aside and the reason for each.",
    prompt: "Show me all my family photos where they are not backlit.",
    steps: ["Finds the photos with your family in them", "Reads the light on each face: from the front, from behind, or too little", "Keeps the ones you can see, and says why it left the others out"],
    icon: "sun",
    hue: "pink",
    slots: [photoSlot],
    tiles: [
      { kind: "stat", title: "Kept", subtitle: "Faces you can see", icon: "check", hue: "green", value: "10", unit: "of 12", note: "2 left out, with the reason" },
      { kind: "stat", title: "Best light", subtitle: "Where it happens", icon: "sun", hue: "yellow", value: "Porch", note: "Open shade, 3 of 3 kept" },
      found("Both photos Spark left out were taken after sunset or toward the sun. Turn so the light is on your faces and the beach ones would make it.", "12 photos, 31 faces"),
      {
        kind: "photos",
        title: "Kept",
        subtitle: "8 of the 10, newest first",
        size: "xlarge",
        photos: [
          moment("school-3", "Two children on the front steps", "Open shade"),
          moment("school-2", "A girl in a yellow raincoat waving", "Soft daylight"),
          moment("dog-2", "Two children and a dog on the beach", "Sun on their faces"),
          moment("candles-6", "Two children at a kitchen counter with a cake", "Kitchen lights"),
          moment("candles-5", "A girl blowing out candles with her grandparents", "Overcast, even"),
          moment("candles-4", "Two children blowing out candles", "Indoor, bright"),
          moment("candles-2", "A girl blowing out candles in a garden", "Afternoon sun"),
          moment("candles-1", "A toddler with a first birthday cake", "Window light"),
        ],
      },
      {
        kind: "photos",
        title: "Left out, and why",
        subtitle: "2 photos",
        size: "large",
        photos: [moment("dog-3", "A family walking on a beach at sunset", "The sun is behind you"), moment("candles-3", "A family around a cake lit only by candles", "Too dark for two faces")],
      },
      {
        kind: "bars",
        title: "Light, by place",
        subtitle: "Share of photos kept",
        icon: "sun",
        hue: "yellow",
        bars: [
          { label: "Front porch", value: 100, say: "3 of 3" },
          { label: "Kitchen", value: 100, say: "2 of 2" },
          { label: "Garden and park", value: 100, say: "2 of 2" },
          { label: "Beach", value: 67, say: "2 of 3" },
          { label: "Dining room", value: 50, say: "1 of 2" },
        ],
      },
    ],
  },
  {
    id: "all-four",
    group: "media",
    title: "Trip photos in good light with all four of us",
    name: "All four of us",
    what: "The photos from a trip where everyone is in the frame and you can see every face. Usually a handful out of hundreds.",
    prompt: "Photos from my trip with good lighting, where all 4 family members are in the photo.",
    steps: ["Learns the four of you from the faces that show up most", "Finds every photo with all four in the frame", "Keeps the ones where every face is clear, and shows the near misses"],
    icon: "users",
    hue: "pink",
    slots: [photoSlot],
    tiles: [
      { kind: "stat", title: "All four", subtitle: "Everyone in the frame", icon: "users", hue: "pink", value: "2", unit: "of 12", note: "Someone is behind the camera in the rest" },
      { kind: "stat", title: "Keepers", subtitle: "Every face clear", icon: "check", hue: "green", value: "1", note: "The beach walk, at golden hour" },
      {
        kind: "bars",
        title: "How it narrows down",
        subtitle: "From the album to the keepers",
        icon: "filter",
        hue: "pink",
        bars: [
          { label: "In the album", value: 12, say: "12" },
          { label: "With family", value: 11, say: "11" },
          { label: "Three or more", value: 4, say: "4" },
          { label: "All four", value: 2, say: "2" },
          { label: "Every face clear", value: 1, say: "1" },
        ],
      },
      {
        kind: "photos",
        title: "All four of you",
        subtitle: "1 keeper, 1 near miss",
        size: "large",
        photos: [moment("dog-3", "A family of four walking on a beach at sunset", "Keeper: all four, faces clear"), moment("candles-3", "A family of four around a candlelit cake", "Near miss: too dark")],
      },
      found("You are in 2 of 12 photos together, because one of you is nearly always taking the picture. Dad is missing from 7.", "12 photos, 31 faces"),
      {
        kind: "bars",
        title: "Who is in the frame",
        subtitle: "Photos each of you is in",
        icon: "users",
        hue: "pink",
        bars: [
          { label: "Daughter", value: 9, say: "9" },
          { label: "Son", value: 7, say: "7" },
          { label: "Mom", value: 4, say: "4" },
          { label: "Dad", value: 3, say: "3" },
        ],
      },
    ],
  },
  {
    id: "birthdays",
    group: "media",
    title: "Every birthday, year by year",
    name: "Birthdays, year by year",
    what: "The moment the candles go out, from every birthday in your library, in order. Ready to turn into an album or a one-minute video.",
    prompt: "Find the candles being blown out at every birthday, and put them in order.",
    steps: ["Finds cakes with lit candles across your photos and videos", "Picks the best frame from each party", "Puts them in order, by year and by whose birthday it was"],
    icon: "cake",
    hue: "pink",
    slots: [photoSlot],
    tiles: [
      { kind: "stat", title: "Birthdays", subtitle: "Found in the album", icon: "cake", hue: "pink", value: "6", note: "2019 to 2026" },
      { kind: "stat", title: "Candles", subtitle: "Counted on the cakes", icon: "flame", hue: "orange", value: "37", note: "1 on the first, 10 on the last" },
      {
        kind: "photos",
        title: "The candles, in order",
        subtitle: "One frame from each party",
        size: "xlarge",
        photos: [
          moment("candles-1", "A toddler with a first birthday cake", "2019 · turning 1"),
          moment("candles-2", "A girl blowing out candles in a garden", "2021 · turning 4"),
          moment("candles-3", "A boy blowing out candles in the dark", "2022 · turning 7"),
          moment("candles-4", "Two children blowing out candles", "2023 · turning 6"),
          moment("candles-5", "A girl blowing out candles on cupcakes", "2024 · turning 7"),
          moment("candles-6", "Two children at a kitchen counter with a cake", "2026 · turning 10"),
        ],
      },
      found("Three of the six were in your kitchen. The 2023 party is the only one away from home, and the only one with balloons.", "6 parties, 64 photos"),
      {
        kind: "bars",
        title: "Photos per party",
        subtitle: "How much each one was photographed",
        icon: "images",
        hue: "pink",
        bars: [
          { label: "2019", value: 18, say: "18" },
          { label: "2021", value: 9, say: "9" },
          { label: "2022", value: 6, say: "6" },
          { label: "2023", value: 14, say: "14" },
          { label: "2024", value: 7, say: "7" },
        ],
      },
    ],
  },
  {
    id: "first-days",
    group: "media",
    title: "First day of school, every year",
    name: "First days of school",
    what: "The front-step photo from every September, side by side, so you can see them grow.",
    prompt: "Find the first-day-of-school photo from every year and line them up.",
    steps: ["Looks for backpacks on your front steps in early September", "Picks one photo per child per year", "Lines them up, and tells you which years are missing"],
    icon: "backpack",
    hue: "pink",
    slots: [photoSlot],
    tiles: [
      { kind: "stat", title: "First days", subtitle: "Found in the album", icon: "backpack", hue: "pink", value: "3", note: "2023, 2024 and 2026" },
      { kind: "stat", title: "Missing", subtitle: "No front-step photo", icon: "search", hue: "orange", value: "2025", note: "Nothing from that week" },
      {
        kind: "photos",
        title: "On the front steps",
        subtitle: "One per year",
        size: "xlarge",
        photos: [
          moment("school-1", "A boy holding a drawing on the porch", "2023 · kindergarten"),
          moment("school-2", "A girl in a yellow raincoat waving", "2024 · the rainy one"),
          moment("school-3", "Two children on the front steps", "2026 · both of them"),
        ],
      },
      found("Every one was taken between 7:40 and 8:05 AM, in the same spot by the door. 2026 is the first with both of them in it.", "3 Septembers"),
    ],
  },

  // ── Health ─────────────────────────────────────────────────────────────────
  {
    id: "sleep-runs",
    group: "health",
    title: "How my sleep changes my runs",
    name: "Sleep and runs",
    what: "Every run next to the night before it, so you can see what a short night costs you in pace and heart rate.",
    prompt: "Line up every run with the night before it. How does my sleep change my runs?",
    steps: ["Pairs each run with the sleep before it", "Compares pace at the same heart rate after short and long nights", "Shows the gap, and the nights and runs behind it"],
    icon: "moon",
    hue: "violet",
    slots: [
      { feed: "ring", as: "Sleep", sample: "90 nights from a sample ring" },
      { feed: "watch", as: "Runs", sample: "212 runs from a sample watch" },
    ],
    tiles: [noticed("sleep-runs"), w("stat", "r-sleep"), w("stat", "r-ready"), kit("fitness/sleep-stages"), w("workouts"), w("bars", "r-sleep"), w("line", "r-hrv"), noticed("steps-sleep"), w("bars", "w-exercise")],
  },
  {
    id: "food-sleep",
    group: "health",
    title: "How my food changes my sleep",
    name: "Food and sleep",
    what: "What you ate and when, next to how you slept that night. Late dinners, big dinners and the nights they cost you.",
    prompt: "Line up what I eat and when with how I sleep that night. How does my food change my sleep?",
    steps: ["Reads every meal you logged, with its time", "Pairs each evening with that night's sleep and heart rate", "Shows which habits come before your worst nights"],
    icon: "utensils",
    hue: "green",
    slots: [
      { feed: "food", as: "Meals", sample: "90 days from a sample food log" },
      { feed: "ring", as: "Sleep", sample: "90 nights from a sample ring" },
    ],
    tiles: [noticed("late-meals"), w("stat", "r-sleep"), w("stat", "f-cal"), w("meals"), kit("fitness/sleep-stages"), w("line", "r-rhr"), w("today", "f-cal"), w("bars", "r-sleep")],
  },
  {
    id: "mood",
    group: "health",
    title: "How anything changes my mood",
    name: "What moves my mood",
    what: "Your mood log next to everything else you track: sleep, exercise, time outside, late dinners. Spark ranks what comes before your good and bad days.",
    prompt: "Compare my mood log with everything else I track. What changes my mood?",
    steps: ["Reads your mood entries, with the day and time", "Checks each against the sleep, activity and meals around it", "Ranks what goes with a better or worse day"],
    icon: "smile",
    hue: "orange",
    slots: [
      { feed: "mood", as: "Mood", sample: "90 days from a sample mood log" },
      { feed: "health", as: "Sleep and activity", sample: "90 days of sample health data" },
    ],
    tiles: [
      found("Your mood is 1.4 points higher on days after 7 hours of sleep or more. Nothing else you track moves it as much.", "90 mood entries and the nights before them"),
      { kind: "stat", title: "Mood", subtitle: "Average, last 30 days", icon: "smile", hue: "orange", value: "6.9", unit: "of 10", note: "Up 0.4 on the month before" },
      w("stat", "sleep"),
      {
        kind: "bars",
        title: "What goes with a better day",
        subtitle: "Average mood, of 10",
        icon: "smile",
        hue: "orange",
        bars: [
          { label: "Slept 7 hr or more", value: 7.8, say: "7.8" },
          { label: "Ran that morning", value: 7.6, say: "7.6" },
          { label: "10,000 steps", value: 7.3, say: "7.3" },
          { label: "Dinner after 8", value: 6.1, say: "6.1" },
          { label: "Under 6 hr sleep", value: 5.2, say: "5.2" },
        ],
      },
      {
        kind: "list",
        title: "Best and worst days",
        subtitle: "And what came before",
        icon: "calendar",
        hue: "orange",
        size: "medium",
        rows: [
          { when: "Sat", what: "9 of 10", note: "8.1 hr sleep, long run" },
          { when: "Wed", what: "8 of 10", note: "7.4 hr sleep, 11,200 steps" },
          { when: "Mon", what: "4 of 10", note: "5.3 hr sleep, no exercise" },
        ],
      },
      kit("fitness/sleep-stages"),
      w("bars", "steps"),
      found("Mondays are your lowest day, 5.8 on average. They follow your shortest nights of the week.", "13 Mondays"),
    ],
  },
  {
    id: "water-recovery",
    group: "health",
    title: "Does more water help me recover?",
    name: "Water and recovery",
    what: "How much you drink next to how recovered you are the next morning.",
    prompt: "Does drinking more water change how I sleep and recover?",
    steps: ["Reads every sip your bottle logged", "Pairs each day's total with the next morning's HRV and sleep", "Shows whether the days you drink more are followed by better mornings"],
    icon: "droplet",
    hue: "cyan",
    slots: [
      { feed: "water", as: "Water", sample: "90 days from a sample bottle" },
      { feed: "ring", as: "Recovery", sample: "90 nights from a sample ring" },
    ],
    tiles: [noticed("water-hrv"), w("ring", "water"), w("stat", "r-hrv"), w("today", "water"), w("bars", "water"), w("line", "r-hrv"), w("stat", "r-sleep")],
  },
  {
    id: "run-appetite",
    group: "health",
    title: "Do I eat back what I burn?",
    name: "Calories in and out",
    what: "What you eat against what you burn, hour by hour, and what changes on the days you train.",
    prompt: "Show my net calorie intake vs. burn through the day. Do I eat back what I burn on run days?",
    steps: ["Lines up your meals and your burn, hour by hour", "Works out the net for each day", "Compares training days with rest days"],
    icon: "flame",
    hue: "orange",
    slots: [
      { feed: "food", as: "Meals", sample: "90 days from a sample food log" },
      { feed: "watch", as: "Burn and workouts", sample: "90 days from a sample watch" },
    ],
    tiles: [w("balance", "net"), noticed("run-appetite"), w("stat", "net"), w("ring", "f-protein"), w("bars", "net"), w("meals"), w("today", "w-burn"), w("workouts")],
  },

  // ── Smart home ─────────────────────────────────────────────────────────────
  {
    id: "front-door",
    group: "home",
    title: "Who came to the door this week",
    name: "At the front door",
    what: "Every ring and every visitor your doorbell saw, sorted into deliveries, people you know and people you don't.",
    prompt: "Go through my doorbell's events this week. Who came to the door, and when?",
    steps: ["Reads every motion and ring event, with its clip", "Sorts them: deliveries, family, neighbors, strangers", "Shows the week at a glance, and the ones worth a look"],
    icon: "doorbell",
    hue: "blue",
    slots: [{ feed: "doorbell", as: "Doorbell", sample: "A week of events from a sample doorbell" }],
    tiles: [
      kit("smart-home/doorbell"),
      { kind: "stat", title: "At the door", subtitle: "This week", icon: "doorbell", hue: "blue", value: "23", note: "9 rang, 14 walked up" },
      { kind: "stat", title: "Worth a look", subtitle: "People it doesn't know", icon: "eye", hue: "orange", value: "2", note: "Both in daylight" },
      {
        kind: "list",
        title: "This week at the door",
        subtitle: "Newest first",
        icon: "doorbell",
        hue: "blue",
        size: "large",
        rows: [
          { when: "2:14 PM", what: "Package left on the step", note: "Today · courier, 40 seconds" },
          { when: "8:02 AM", what: "Kids out to the school bus", note: "Today · family" },
          { when: "7:48 PM", what: "Someone you don't know, rang twice", note: "Tue · waited 1 minute, left" },
          { when: "1:31 PM", what: "Package left on the step", note: "Tue · courier" },
          { when: "11:20 AM", what: "Your neighbor, with a ladder", note: "Mon · rang once" },
          { when: "4:05 PM", what: "Someone you don't know", note: "Sun · left a flyer" },
          { when: "1:47 PM", what: "Package left on the step", note: "Sat · courier" },
        ],
      },
      {
        kind: "bars",
        title: "Who it was",
        subtitle: "23 visits",
        icon: "users",
        hue: "blue",
        bars: [
          { label: "Family", value: 11, say: "11" },
          { label: "Deliveries", value: 7, say: "7" },
          { label: "Neighbors", value: 3, say: "3" },
          { label: "Not known", value: 2, say: "2" },
        ],
      },
      found("Deliveries come between 1 and 3 PM on 6 of 7 days, and nobody is home for 5 of them. Packages sit for about 3 hours.", "7 deliveries this week"),
    ],
  },
  {
    id: "cameras-away",
    group: "home",
    title: "What the cameras saw while we were away",
    name: "While we were away",
    what: "A week of camera clips boiled down to the few that matter: people, cars in the drive, animals, packages.",
    prompt: "We were away for a week. What did the security cameras see that I should know about?",
    steps: ["Watches every clip the cameras saved", "Drops the wind, shadows and passing cars", "Keeps what a person would want to know, with the clip"],
    icon: "cctv",
    hue: "blue",
    slots: [{ feed: "doorbell", as: "Cameras", sample: "212 clips from three sample cameras" }],
    tiles: [
      { kind: "stat", title: "Clips", subtitle: "Saved while you were away", icon: "cctv", hue: "blue", value: "212", note: "Three cameras, 7 days" },
      { kind: "stat", title: "Worth a look", subtitle: "After the noise is gone", icon: "eye", hue: "orange", value: "9", note: "About 4 minutes to watch" },
      {
        kind: "bars",
        title: "What set them off",
        subtitle: "212 clips",
        icon: "cctv",
        hue: "blue",
        bars: [
          { label: "Cars passing", value: 118, say: "118" },
          { label: "Wind and shadows", value: 51, say: "51" },
          { label: "Animals", value: 22, say: "22" },
          { label: "People", value: 14, say: "14" },
          { label: "Packages", value: 7, say: "7" },
        ],
      },
      {
        kind: "list",
        title: "Sightings",
        subtitle: "The 9 worth a look",
        icon: "eye",
        hue: "orange",
        size: "large",
        rows: [
          { when: "Sat", what: "A car you don't know in the drive", note: "3:12 PM · 2 minutes, turned around" },
          { when: "Fri", what: "Raccoon at the bins", note: "2:14 AM · back yard" },
          { when: "Thu", what: "Neighbor watering the plants", note: "6:40 PM · front porch" },
          { when: "Thu", what: "Package left by the garage", note: "11:02 AM · still there Sunday" },
          { when: "Wed", what: "Someone at the side gate", note: "9:55 PM · looked in, walked on" },
          { when: "Tue", what: "Gardener, as booked", note: "10:30 AM · 50 minutes" },
          { when: "Mon", what: "Deer on the lawn", note: "5:48 AM · front yard" },
        ],
      },
      kit("smart-home/security"),
      found("One clip is worth watching first: Wednesday at 9:55 PM, someone stopped at the side gate for 20 seconds. It is the only visit after dark.", "212 clips, 14 with people"),
    ],
  },
  {
    id: "power",
    group: "home",
    title: "What's using the most power at home",
    name: "Power at home",
    what: "Your electricity, split by what is drawing it and when, with the cheapest changes you could make.",
    prompt: "What is using the most electricity in my home, and when?",
    steps: ["Reads your meter and your smart plugs, hour by hour", "Works out which device is behind each bump", "Ranks them, and prices them at your rates"],
    icon: "zap",
    hue: "orange",
    slots: [
      { feed: "power", as: "Electricity", sample: "30 days from a sample smart meter" },
      { feed: "home", as: "Devices", sample: "14 devices in a sample home" },
    ],
    tiles: [
      kit("smart-home/energy-today"),
      { kind: "stat", title: "This month", subtitle: "So far", icon: "zap", hue: "orange", value: "612", unit: "kWh", note: "About $104 at your rates" },
      { kind: "stat", title: "Always on", subtitle: "Drawn while you sleep", icon: "moon", hue: "violet", value: "190", unit: "W", note: "$19 a month for standby" },
      {
        kind: "bars",
        title: "By device",
        subtitle: "kWh this month",
        icon: "zap",
        hue: "orange",
        bars: [
          { label: "Heat pump", value: 212, say: "212" },
          { label: "Water heater", value: 118, say: "118" },
          { label: "Dryer", value: 64, say: "64" },
          { label: "Fridge", value: 41, say: "41" },
          { label: "Everything else", value: 177, say: "177" },
        ],
      },
      found("The dryer runs around 6 PM, your most expensive hour. The same loads after 9 PM would cost about $11 less a month.", "22 dryer loads and your rate plan"),
      kit("smart-home/accessories"),
      kit("smart-home/thermostat"),
    ],
  },
  {
    id: "cold-rooms",
    group: "home",
    title: "When the house gets cold, and why",
    name: "Cold rooms",
    what: "Room-by-room temperatures against the weather outside and what the heating was doing.",
    prompt: "Which rooms get cold, when, and why?",
    steps: ["Reads every room sensor and the thermostat", "Lines them up with the weather outside", "Shows which rooms lose heat, and on which nights"],
    icon: "thermometer",
    hue: "cyan",
    slots: [{ feed: "home", as: "Thermostat and sensors", sample: "30 days from a sample home" }],
    tiles: [
      kit("smart-home/thermostat"),
      { kind: "stat", title: "Coldest room", subtitle: "At 6 AM, on average", icon: "thermometer", hue: "cyan", value: "61°", note: "Back bedroom, 6° under the hall" },
      kit("smart-home/sensors"),
      {
        kind: "bars",
        title: "Rooms at 6 AM",
        subtitle: "Degrees under the thermostat",
        icon: "thermometer",
        hue: "cyan",
        bars: [
          { label: "Back bedroom", value: 6, say: "6°" },
          { label: "Office", value: 4, say: "4°" },
          { label: "Kitchen", value: 2, say: "2°" },
          { label: "Living room", value: 1, say: "1°" },
        ],
      },
      found("The back bedroom drops fastest on windy nights, not the coldest ones. That points at a draft, most likely the north window.", "30 nights of room sensors and local weather"),
      kit("weather/weather"),
      kit("smart-home/floor-plan"),
    ],
  },

  // ── Money ──────────────────────────────────────────────────────────────────
  {
    id: "spending",
    group: "money",
    title: "Where my money went this month",
    name: "Where the money went",
    what: "Every card and account in one place, sorted by what it was spent on, with what changed since last month.",
    prompt: "Where did my money go this month, and what changed from last month?",
    steps: ["Reads the transactions from every account, read-only", "Sorts them by what they were for", "Compares the month with your usual"],
    icon: "wallet",
    hue: "green",
    slots: [{ feed: "bank", as: "Accounts and cards", sample: "3 months from two sample accounts" }],
    tiles: [
      kit("finance/spending"),
      kit("finance/account-balance"),
      kit("finance/spend-calendar"),
      {
        kind: "bars",
        title: "Up or down on last month",
        subtitle: "Biggest changes",
        icon: "wallet",
        hue: "green",
        bars: [
          { label: "Eating out", value: 184, say: "+$184" },
          { label: "Travel", value: 120, say: "+$120" },
          { label: "Subscriptions", value: 31, say: "+$31" },
          { label: "Groceries", value: 46, say: "-$46" },
        ],
      },
      found("Eating out is up $184 on last month. 11 of the 19 orders were delivery on weeknights.", "214 transactions"),
      kit("finance/cash-flow"),
    ],
  },
  {
    id: "credit",
    group: "money",
    title: "What moves my credit score",
    name: "Credit score",
    what: "Your score over time next to how much of your credit you were using, so you can see what it reacts to.",
    prompt: "What makes my credit score go up and down?",
    steps: ["Reads your score history and what was reported each month", "Lines it up with your balances and limits", "Shows what came before each rise and dip"],
    icon: "gauge",
    hue: "violet",
    slots: [
      { feed: "credit", as: "Credit report", sample: "24 months from a sample report" },
      { feed: "bank", as: "Cards", sample: "Three sample cards" },
    ],
    tiles: [
      kit("finance/credit-score"),
      { kind: "stat", title: "Credit used", subtitle: "Across three cards", icon: "gauge", hue: "violet", value: "34%", note: "$4,080 of $12,000" },
      found("Your score dipped in each of the 3 months you used more than 30% of your limit, by 9 points on average, and came back the month after.", "24 months of scores and balances"),
      {
        kind: "bars",
        title: "Credit used, by card",
        subtitle: "Share of each limit",
        icon: "wallet",
        hue: "violet",
        bars: [
          { label: "Travel card", value: 61, say: "61%" },
          { label: "Everyday card", value: 28, say: "28%" },
          { label: "Store card", value: 4, say: "4%" },
        ],
      },
      {
        kind: "list",
        title: "What changed",
        subtitle: "Last 6 months",
        icon: "calendar",
        hue: "violet",
        size: "medium",
        rows: [
          { when: "Nov", what: "Up 12", note: "Travel card paid down" },
          { when: "Sep", what: "Down 9", note: "Used 41% of your limit" },
          { when: "Jul", what: "Down 4", note: "New card opened" },
        ],
      },
    ],
  },
  {
    id: "savings",
    group: "money",
    title: "Am I on track for my savings goal?",
    name: "Savings goal",
    what: "What you put away each month against the goal you set, and the date you would reach it at this pace.",
    prompt: "Am I on track for my savings goal?",
    steps: ["Reads the transfers into your savings", "Works out your pace, month by month", "Shows the date you reach the goal at that pace"],
    icon: "target",
    hue: "green",
    slots: [{ feed: "bank", as: "Savings account", sample: "12 months from a sample account" }],
    tiles: [
      kit("finance/savings-goal"),
      kit("finance/account-balance"),
      { kind: "stat", title: "Pace", subtitle: "Saved per month", icon: "target", hue: "green", value: "$415", note: "Goal needs $500" },
      {
        kind: "bars",
        title: "Saved each month",
        subtitle: "Last 6 months",
        icon: "target",
        hue: "green",
        bars: [
          { label: "Jul", value: 500, say: "$500" },
          { label: "Aug", value: 250, say: "$250" },
          { label: "Sep", value: 500, say: "$500" },
          { label: "Oct", value: 420, say: "$420" },
          { label: "Nov", value: 320, say: "$320" },
        ],
      },
      found("At this pace you reach $12,000 in March 2028, four months after the date you set. The gap is the two months with a holiday in them.", "12 months of transfers"),
      kit("finance/cash-flow"),
    ],
  },
  {
    id: "utilities",
    group: "money",
    title: "Why my utility bills jumped",
    name: "Utility bills",
    what: "Your bills over the year next to the weather and what the house was using, so a jump has an explanation.",
    prompt: "Why did my utility bills go up?",
    steps: ["Reads each bill: the dates, the usage and the rate", "Lines them up with the weather and your meter", "Splits a jump into price, weather and what you used"],
    icon: "receipt",
    hue: "cyan",
    slots: [
      { feed: "bills", as: "Bills", sample: "12 sample bills: power, gas and water" },
      { feed: "power", as: "Electricity use", sample: "A year from a sample smart meter" },
    ],
    tiles: [
      { kind: "stat", title: "January", subtitle: "Power bill", icon: "receipt", hue: "cyan", value: "$187", note: "$61 more than December" },
      { kind: "stat", title: "The year", subtitle: "Power, gas and water", icon: "receipt", hue: "cyan", value: "$2,340", note: "Up 8% on last year" },
      {
        kind: "bars",
        title: "Why January was $61 higher",
        subtitle: "Split of the increase",
        icon: "receipt",
        hue: "cyan",
        bars: [
          { label: "Colder weather", value: 49, say: "$49" },
          { label: "Rate went up", value: 8, say: "$8" },
          { label: "Longer bill, 33 days", value: 4, say: "$4" },
        ],
      },
      found("80% of the jump is heating. Nine nights went below 25°F and the heat pump ran 6 more hours a day on them.", "12 bills, a year of meter readings and local weather"),
      kit("finance/upcoming-bills"),
      kit("smart-home/energy-today"),
      kit("weather/weather"),
    ],
  },
]

export const getTemplate = (id: string) => templates.find((t) => t.id === id)
export const templatesIn = (group: TemplateGroup["id"]) => templates.filter((t) => t.group === group)
export const groupOf = (t: Template) => templateGroups.find((g) => g.id === t.group) ?? templateGroups[0]

/**
 * Becomes a project when it is made yours: every source it reads is one Spark's projects read
 * today, and every tile is a project widget.
 */
export const isProjectTemplate = (t: Template) => t.slots.every((s) => !!getFeed(s.feed)?.source && s.feed !== "photos") && t.tiles.every((x) => x.kind === "spec")

/** The project widgets of a template that becomes a project. */
export const projectWidgets = (t: Template): Widget[] => t.tiles.flatMap((x) => (x.kind === "spec" ? [x.spec] : []))
