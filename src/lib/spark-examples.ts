// Example workspaces for the Spark home. Everything here is mock content for the concept:
// the datasets, the community handles, the open counts and the answers are all scripted.
// Answers cite sources with [n] markers that index into `cites`.

import type { FileKind } from "@/components/ui/file-chip"

/** `thumb`: a still from the file (public/examples/moments), for moment tiles and the preview. */
export type SourceFile = { id: string; kind: FileKind; name: string; meta: string; thumb?: string }
/** `label`: what happens at that moment, for moment tiles ("Nora turns 4"). */
export type Citation = { file: string; at: string; label?: string }
/**
 * `moments`: the result is the moments themselves, a grid of stills cued to each citation, with a
 * one-line summary above, instead of a paragraph. For searches inside photos and video.
 */
export type QA = { q: string; a: string[]; cites: Citation[]; moments?: boolean }

/** What a "make" turns into, shown on its card with an icon. */
export type MakeKind = "Video" | "Album" | "Chart" | "Table" | "Summary"
/**
 * One thing to make from a sample, for the menu a sample opens on ("What do you want to make?").
 * Each is a saved result, so opening it is free; `next` are the follow-ups once it's open.
 * `thumbs`: stills for the card, for samples of photos and video.
 */
export type Make = { kind: MakeKind; title: string; blurb: string; thumbs?: string[]; qa: QA; next?: QA[] }

export const exampleCategories = ["Personal", "Operations", "Finance", "Research", "Media", "Sports", "Learning"] as const
export type ExampleCategory = (typeof exampleCategories)[number]

export type Example = {
  slug: string
  title: string
  /** A short prompt for the suggestion chips under the home's prompt box (Perplexity-style). */
  starter: string
  category: ExampleCategory
  /** Who shared it. "Graphon" for the house examples. */
  by: string
  opens: number
  /**
   * Credits the author spent making it: indexing questions, answers and research runs
   * (1 credit = 1 question). Shown on cards and in emails as a point of reference.
   */
  credits: number
  fileCount: number
  size: string
  /** Files by type across the whole dataset; drives the chips and the file-mix bar. */
  mix: Partial<Record<FileKind, number>>
  /** The handful of files shown in the sources panel. */
  files: SourceFile[]
  primary: QA
  followUps: QA[]
  /**
   * Samples that open on a menu of things to make (decided Dec 9, 2026). The first is usually
   * the primary result. Samples without it open straight on the primary result.
   */
  makes?: Make[]
}

// ── Results shared by a sample's primary prompt and its first "make" ───────────────────

const candles: QA = {
  q: "Every video of the kids blowing out their birthday candles",
  a: [
    "6 videos from 2019 to 2026, each cued to the moment the candles go out. None of them is in an album, captioned or named for a birthday, so a search in Photos won't find them.",
  ],
  cites: [
    { file: "v2019", at: "0:12", label: "Nora turns 1" },
    { file: "v2022a", at: "0:31", label: "Theo turns 6, lights off" },
    { file: "v2022b", at: "1:04", label: "Nora turns 4, backyard" },
    { file: "v2025", at: "0:22", label: "One cake for both" },
    { file: "v2026a", at: "0:09", label: "Theo turns 10" },
    { file: "v2026b", at: "0:47", label: "Nora turns 8, at the park" },
  ],
  moments: true,
}
const candlesNext: QA[] = [
  {
    q: "Just the ones with Grandma and Grandpa",
    a: ["2 of the 6. They're at Nora's first birthday, off to the side, and clapping at the park this summer."],
    cites: [
      { file: "v2019", at: "0:05", label: "Nora turns 1" },
      { file: "v2026b", at: "0:44", label: "Nora turns 8, at the park" },
    ],
    moments: true,
  },
  {
    q: "Put them in one video, oldest first",
    a: ["A 58-second video: each clip trimmed from the countdown to the cheer, oldest first. Save it to your library or share a link."],
    cites: [
      { file: "v2019", at: "0:08 to 0:17", label: "Nora turns 1" },
      { file: "v2022a", at: "0:26 to 0:36", label: "Theo turns 6, lights off" },
      { file: "v2022b", at: "0:58 to 1:08", label: "Nora turns 4, backyard" },
      { file: "v2025", at: "0:17 to 0:27", label: "One cake for both" },
      { file: "v2026a", at: "0:04 to 0:13", label: "Theo turns 10" },
      { file: "v2026b", at: "0:41 to 0:52", label: "Nora turns 8, at the park" },
    ],
    moments: true,
  },
]

const healthSleep: QA = {
  q: "How does my sleep change my runs?",
  a: [
    "On nights under 6.5 hours, your easy runs the next day are 14 seconds per km slower at the same heart rate, across 212 runs since 2023 [1][2].",
    "Two short nights in a row double it, and those are the weeks your journal says \"legs heavy\" most [3][4].",
  ],
  cites: [
    { file: "sleep", at: "212 nights under 6.5 h" },
    { file: "workouts", at: "easy runs, 2023 to 2026" },
    { file: "hrv", at: "next-morning HRV" },
    { file: "journal", at: "14 entries" },
  ],
}
const healthNext: QA[] = [
  {
    q: "Does running late keep me up?",
    a: ["A little. On days you ran after 8 pm you fell asleep 22 minutes later on average, and deep sleep was 9% shorter [1][2]."],
    cites: [
      { file: "workouts", at: "after 8 pm, 96 runs" },
      { file: "sleep", at: "same nights" },
    ],
  },
]

const golfStrokes: QA = {
  q: "Where am I losing strokes?",
  a: [
    "Approach shots from 100 to 150 yards. You hit 31% of greens from there against 52% from inside 100, and it costs you about 3 strokes a round across 86 rounds [1][2].",
    "Most misses are short and right, the miss your lesson notes call out, and the range video shows the early release behind it [3][4].",
  ],
  cites: [
    { file: "shots", at: "approaches, 100 to 150 yd" },
    { file: "rounds", at: "86 rounds, 2024 to 2026" },
    { file: "lesson", at: "Apr 10" },
    { file: "swing", at: "2:14" },
  ],
}
const golfNext: QA[] = [
  {
    q: "Which holes cost me the most at my home course?",
    a: ["Holes 7 and 14, both long par 4s with a carry over water: you average 5.6 and 5.4 there, and 9 of your 11 balls in the water came on them [1][2]."],
    cites: [
      { file: "rounds", at: "41 rounds at home" },
      { file: "shots", at: "holes 7 and 14" },
    ],
  },
]

const stravaHill: QA = {
  q: "Am I getting faster on the hill?",
  a: [
    "Yes. On the Cougar Mountain climb your best time each month went from 14:52 to 12:31 over 96 efforts since 2024, about 16% faster [1].",
    "Two things changed with it: you ride it fresher now, mostly first thing on Saturdays, and your notes mention a new bike in May 2025, after which times drop fastest [2][3].",
  ],
  cites: [
    { file: "hill", at: "96 efforts" },
    { file: "acts", at: "Saturdays, 2025 to 2026" },
    { file: "notes", at: "May 18, 2025" },
  ],
}
const stravaNext: QA[] = [
  {
    q: "What pace should I try for a new record?",
    a: ["Hold about 290 watts for the first half, 10 more than your record run, and ease off on the flat at the switchback where you have lost 15 seconds before [1][2]."],
    cites: [
      { file: "hill", at: "top 10 efforts" },
      { file: "gpx", at: "switchback, km 2.1" },
    ],
  },
]

export const examples: Example[] = [
  {
    slug: "photo-library",
    title: "Photo Library",
    starter: "Birthday candles, every year",
    category: "Personal",
    by: "Graphon",
    opens: 6240,
    credits: 24,
    fileCount: 8412,
    size: "96 GB",
    mix: { photo: 7224, video: 1188 },
    files: [
      { id: "v2019", kind: "video", name: "IMG_2041.MOV", meta: "Jun 14, 2019 · 48 sec", thumb: "/examples/moments/candles-1.jpg" },
      { id: "v2022a", kind: "video", name: "IMG_5310.MOV", meta: "Feb 3, 2022 · 1 min 12 sec", thumb: "/examples/moments/candles-3.jpg" },
      { id: "v2022b", kind: "video", name: "IMG_5877.MOV", meta: "Jun 18, 2022 · 2 min 30 sec", thumb: "/examples/moments/candles-2.jpg" },
      { id: "v2025", kind: "video", name: "IMG_8102.MOV", meta: "Mar 9, 2025 · 41 sec", thumb: "/examples/moments/candles-4.jpg" },
      { id: "v2026a", kind: "video", name: "IMG_0418.MOV", meta: "Feb 3, 2026 · 27 sec", thumb: "/examples/moments/candles-6.jpg" },
      { id: "v2026b", kind: "video", name: "IMG_1377.MOV", meta: "Jun 13, 2026 · 1 min 5 sec", thumb: "/examples/moments/candles-5.jpg" },
      { id: "p2021", kind: "photo", name: "IMG_3390.HEIC", meta: "Sep 8, 2021", thumb: "/examples/moments/school-1.jpg" },
      { id: "p2023", kind: "photo", name: "IMG_6624.HEIC", meta: "Sep 6, 2023", thumb: "/examples/moments/school-2.jpg" },
      { id: "p2025", kind: "photo", name: "IMG_9051.HEIC", meta: "Sep 3, 2025", thumb: "/examples/moments/school-3.jpg" },
      { id: "d2020", kind: "video", name: "IMG_1127.MOV", meta: "Jul 4, 2020 · 34 sec", thumb: "/examples/moments/dog-1.jpg" },
      { id: "d2022", kind: "video", name: "IMG_4410.MOV", meta: "Aug 13, 2022 · 1 min 2 sec", thumb: "/examples/moments/dog-2.jpg" },
      { id: "d2026", kind: "video", name: "IMG_0952.MOV", meta: "Aug 22, 2026 · 52 sec", thumb: "/examples/moments/dog-3.jpg" },
    ],
    primary: candles,
    followUps: candlesNext,
    makes: [
      { kind: "Video", title: "Birthday candles, every year", blurb: "Every candle moment since 2019, cut into one video.", thumbs: ["/examples/moments/candles-1.jpg", "/examples/moments/candles-3.jpg", "/examples/moments/candles-4.jpg"], qa: candles, next: candlesNext },
      {
        kind: "Album",
        title: "First day of school",
        blurb: "Every first-day photo on the porch, oldest first.",
        thumbs: ["/examples/moments/school-1.jpg", "/examples/moments/school-2.jpg", "/examples/moments/school-3.jpg"],
        qa: {
          q: "The first day of school, every year",
          a: ["3 mornings on the front porch, 2021 to 2025, the same door behind them each time. Lined up oldest first so you can watch them grow."],
          cites: [
            { file: "p2021", at: "Sep 8, 2021", label: "Theo, first grade" },
            { file: "p2023", at: "Sep 6, 2023", label: "Nora, kindergarten" },
            { file: "p2025", at: "Sep 3, 2025", label: "Both, on the steps" },
          ],
          moments: true,
        },
        next: [
          {
            q: "Make it a side-by-side I can share",
            a: ["The three photos side by side, cropped to the door so they line up, with the year under each. Save it or share a link."],
            cites: [
              { file: "p2021", at: "Sep 8, 2021", label: "2021" },
              { file: "p2023", at: "Sep 6, 2023", label: "2023" },
              { file: "p2025", at: "Sep 3, 2025", label: "2025" },
            ],
            moments: true,
          },
        ],
      },
      {
        kind: "Video",
        title: "The dog, puppy to now",
        blurb: "Biscuit at the beach, found by sight. He's never tagged.",
        thumbs: ["/examples/moments/dog-1.jpg", "/examples/moments/dog-2.jpg", "/examples/moments/dog-3.jpg"],
        qa: {
          q: "Biscuit at the beach, puppy to now",
          a: ["3 beach days from 2020 to 2026: his first time in the waves, the big shake, and the stick at sunset. Spark matched him by sight; he isn't tagged in any of them."],
          cites: [
            { file: "d2020", at: "0:06", label: "First time in the waves" },
            { file: "d2022", at: "0:41", label: "The big shake" },
            { file: "d2026", at: "0:18", label: "Stick at sunset" },
          ],
          moments: true,
        },
        next: [
          {
            q: "Cut it to 30 seconds with music",
            a: ["A 30-second video: ten seconds from each beach day, oldest first, set to a track from the free library. Save it or share a link."],
            cites: [
              { file: "d2020", at: "0:02 to 0:12", label: "First time in the waves" },
              { file: "d2022", at: "0:36 to 0:46", label: "The big shake" },
              { file: "d2026", at: "0:12 to 0:22", label: "Stick at sunset" },
            ],
            moments: true,
          },
        ],
      },
    ],
  },
  {
    slug: "apple-health",
    title: "Apple Health",
    starter: "How sleep changes my runs",
    category: "Personal",
    by: "Graphon",
    opens: 2180,
    credits: 18,
    fileCount: 14,
    size: "2.1 GB",
    mix: { data: 9, pdf: 3, text: 2 },
    files: [
      { id: "export", kind: "data", name: "export.xml", meta: "Jan 2020 to Dec 2026 · 4.2 million records" },
      { id: "sleep", kind: "data", name: "Sleep analysis.csv", meta: "2,190 nights" },
      { id: "workouts", kind: "data", name: "Workouts.csv", meta: "1,104 workouts" },
      { id: "hrv", kind: "data", name: "Heart rate and HRV.csv", meta: "6 years, every 5 minutes" },
      { id: "labs", kind: "pdf", name: "Lab results, Mar 2026.pdf", meta: "4 pages" },
      { id: "journal", kind: "text", name: "Training journal.md", meta: "312 entries" },
    ],
    primary: healthSleep,
    followUps: healthNext,
    makes: [
      { kind: "Chart", title: "Sleep and my runs", blurb: "What a short night does to the next day's run.", qa: healthSleep, next: healthNext },
      {
        kind: "Chart",
        title: "Resting heart rate, 2020 to now",
        blurb: "Six years in one line, with what changed it.",
        qa: {
          q: "My resting heart rate, 2020 to now",
          a: [
            "Down from 64 to 53 bpm. Most of the drop came in 2023, the year runs went from two a week to four [1][2]. It rose for about three weeks after each illness your journal mentions, then came back [3].",
          ],
          cites: [
            { file: "hrv", at: "daily resting rate" },
            { file: "workouts", at: "2023" },
            { file: "journal", at: "Feb 2024, Nov 2025" },
          ],
        },
      },
      {
        kind: "Summary",
        title: "A one-page summary for my doctor",
        blurb: "Trends and lab results on one page, ready to print.",
        qa: {
          q: "A one-page summary for my doctor",
          a: [
            "One page: resting heart rate and HRV over the last year, sleep averages, training by month, and your March 2026 lab results beside them [1][2][3][4]. Nothing leaves your account until you share it.",
          ],
          cites: [
            { file: "hrv", at: "Dec 2025 to Dec 2026" },
            { file: "sleep", at: "monthly averages" },
            { file: "workouts", at: "by month" },
            { file: "labs", at: "pp. 1 to 2" },
          ],
        },
      },
    ],
  },
  {
    slug: "garmin",
    title: "Garmin",
    starter: "Where am I losing strokes?",
    category: "Personal",
    by: "Graphon",
    opens: 1960,
    credits: 21,
    fileCount: 41,
    size: "3.8 GB",
    mix: { data: 31, video: 6, text: 4 },
    files: [
      { id: "rounds", kind: "data", name: "Golf scorecards.csv", meta: "86 rounds" },
      { id: "shots", kind: "data", name: "Shot tracker export.csv", meta: "6,912 shots" },
      { id: "clubs", kind: "data", name: "Club distances.csv", meta: "14 clubs" },
      { id: "swing", kind: "video", name: "Range session, Apr 12.MOV", meta: "6 min" },
      { id: "lesson", kind: "text", name: "Lesson notes, Apr 10.md", meta: "1 page" },
      { id: "acts", kind: "data", name: "Activities.csv", meta: "1,410 activities" },
    ],
    primary: golfStrokes,
    followUps: golfNext,
    makes: [
      { kind: "Chart", title: "Where I lose strokes", blurb: "The part of your game that costs the most, per round.", qa: golfStrokes, next: golfNext },
      {
        kind: "Table",
        title: "My real club distances",
        blurb: "Carry by club, from every shot you've tracked.",
        qa: {
          q: "My real club distances",
          a: [
            "Your carry, not your total: your 7-iron carries 148 yards on average, not the 160 you play it for, and your 5-wood and 4-hybrid land within 4 yards of each other [1][2]. A table by club, with the usual spread, is ready to save.",
          ],
          cites: [
            { file: "clubs", at: "14 clubs" },
            { file: "shots", at: "6,912 shots" },
          ],
        },
      },
      {
        kind: "Chart",
        title: "Before and after my lesson",
        blurb: "Did the April lesson change anything?",
        qa: {
          q: "Before and after my lesson",
          a: [
            "Since the Apr 10 lesson, greens hit from 100 to 150 yards went from 31% to 44% over 12 rounds [1][2]. The range video after it shows the later release the notes asked for [3].",
          ],
          cites: [
            { file: "shots", at: "after Apr 10" },
            { file: "lesson", at: "Apr 10" },
            { file: "swing", at: "4:02" },
          ],
        },
      },
    ],
  },
  {
    slug: "strava",
    title: "Strava",
    starter: "Am I faster on the hill?",
    category: "Personal",
    by: "Graphon",
    opens: 2410,
    credits: 16,
    fileCount: 2981,
    size: "4.6 GB",
    mix: { data: 2568, photo: 412, text: 1 },
    files: [
      { id: "acts", kind: "data", name: "activities.csv", meta: "1,284 activities" },
      { id: "hill", kind: "data", name: "Segment efforts, Cougar Mountain climb.csv", meta: "96 efforts" },
      { id: "gpx", kind: "data", name: "GPX tracks", meta: "1,284 files" },
      { id: "photos", kind: "photo", name: "Ride photos", meta: "412 photos", thumb: "/examples/strava.jpg" },
      { id: "notes", kind: "text", name: "Activity descriptions", meta: "1,284 entries" },
    ],
    primary: stravaHill,
    followUps: stravaNext,
    makes: [
      { kind: "Chart", title: "Am I faster on the hill?", blurb: "Every effort on your local climb, month by month.", qa: stravaHill, next: stravaNext },
      {
        kind: "Summary",
        title: "My 2026 season on one page",
        blurb: "Distance, climbing, records and your best photos.",
        qa: {
          q: "My 2026 season on one page",
          a: [
            "4,812 km, 61,300 m of climbing and 212 activities in 2026, with your longest ride, your hill record and your best month [1][2]. Twelve of your ride photos sit beside the routes they came from [3].",
          ],
          cites: [
            { file: "acts", at: "2026" },
            { file: "hill", at: "record, Sep 13" },
            { file: "photos", at: "12 photos" },
          ],
        },
      },
      {
        kind: "Album",
        title: "Every sunrise ride by the lake",
        blurb: "Rides that started before 7 am, with the photos from them.",
        qa: {
          q: "Every sunrise ride by the lake",
          a: [
            "34 rides that started before 7 am along the lake road, most of them in June and July, with the 18 photos you took on them [1][2].",
          ],
          cites: [
            { file: "gpx", at: "34 tracks" },
            { file: "photos", at: "18 photos" },
          ],
        },
      },
    ],
  },
  {
    slug: "bakery-line",
    title: "Bakery Line",
    starter: "Why is the bread dry?",
    category: "Operations",
    by: "Graphon",
    opens: 4210,
    credits: 42,
    fileCount: 38,
    size: "6.4 GB",
    mix: { video: 9, pdf: 14, data: 12, text: 3 },
    files: [
      { id: "manual", kind: "pdf", name: "Tunnel oven manual.pdf", meta: "212 pages" },
      { id: "training", kind: "video", name: "Line 2 operator training.mp4", meta: "48 min" },
      { id: "temps", kind: "data", name: "Oven temperature log, Nov.csv", meta: "41,760 rows" },
      { id: "qa", kind: "data", name: "QA moisture checks.xlsx", meta: "3 sheets" },
      { id: "shift", kind: "text", name: "Shift handover notes.md", meta: "Nov 1 to 30" },
    ],
    primary: {
      q: "Why is the bread coming out dry?",
      a: [
        "Zone 3 has been running hot. The log shows it holding 238 to 244°C on Line 2 since Nov 12, against the 225°C the manual sets for this loaf [1][2].",
        "The training video shows the likely cause: the zone 3 damper is meant to be reset after a changeover, and the handover notes for Nov 12 mention a changeover with no reset recorded [3][4]. Moisture checks drop from 38% to 33% on the same day [5].",
      ],
      cites: [
        { file: "temps", at: "rows 15,840 to 41,760" },
        { file: "manual", at: "p. 87" },
        { file: "training", at: "31:20" },
        { file: "shift", at: "Nov 12, night shift" },
        { file: "qa", at: "sheet 2, row 44" },
      ],
    },
    followUps: [
      {
        q: "Show me the damper reset step",
        a: [
          "The reset is covered twice: a four-step procedure in the manual, and a walkthrough on the line where the trainer does it by hand [1][2]. It takes about a minute and has to happen before the first trays go in.",
        ],
        cites: [
          { file: "manual", at: "p. 91" },
          { file: "training", at: "31:20 to 33:05" },
        ],
      },
      {
        q: "Which shifts had the same problem before?",
        a: [
          "Twice this year: Mar 3 and Aug 19. Both followed a changeover, both show zone 3 above 235°C for more than a day, and both ended when the damper was reset [1][2].",
        ],
        cites: [
          { file: "temps", at: "Mar 3 and Aug 19 ranges" },
          { file: "shift", at: "Mar 4, Aug 20" },
        ],
      },
    ],
  },
  {
    slug: "deal-room",
    title: "Deal Room",
    starter: "Check the margin guidance",
    category: "Finance",
    by: "Graphon",
    opens: 3865,
    credits: 118,
    fileCount: 64,
    size: "2.1 GB",
    mix: { audio: 8, pdf: 31, data: 22, text: 3 },
    files: [
      { id: "call", kind: "audio", name: "Q3 earnings call.mp3", meta: "58 min" },
      { id: "10k", kind: "pdf", name: "Form 10-K, FY25.pdf", meta: "148 pages" },
      { id: "lbo", kind: "data", name: "LBO model v7.xlsx", meta: "14 sheets" },
      { id: "deck", kind: "pdf", name: "Management presentation.pdf", meta: "42 pages" },
      { id: "memo", kind: "text", name: "IC memo draft.md", meta: "2,900 words" },
    ],
    primary: {
      q: "Does management’s margin guidance match our model?",
      a: [
        "Not quite. On the call the CFO guides to an EBITDA margin of 24 to 25% next year [1]. The model assumes 26.5% from year one [2].",
        "The gap is freight. The 10-K says freight costs are passed through on a two-quarter lag [3], and the model treats them as passed through immediately [4]. Closing that gap takes roughly 150 basis points off year-one margin.",
      ],
      cites: [
        { file: "call", at: "22:41" },
        { file: "lbo", at: "Assumptions, C18" },
        { file: "10k", at: "p. 34" },
        { file: "lbo", at: "Opex build, row 52" },
      ],
    },
    followUps: [
      {
        q: "What does that do to the returns?",
        a: [
          "Holding everything else, a 150 basis point lower margin in years one and two moves the base case IRR from 21.4% to about 19.8% [1]. The downside case in the memo already assumes 24.5%, so it is unchanged [2].",
        ],
        cites: [
          { file: "lbo", at: "Returns, F9" },
          { file: "memo", at: "section 5" },
        ],
      },
      {
        q: "Where else does the call disagree with the deck?",
        a: [
          "One place: customer concentration. The deck says no customer is above 10% of revenue [1]. On the call, an analyst question draws out that the top customer was 12% last quarter [2].",
        ],
        cites: [
          { file: "deck", at: "slide 17" },
          { file: "call", at: "41:07" },
        ],
      },
    ],
  },
  {
    slug: "nasa-spacewalk",
    title: "NASA Spacewalk",
    starter: "Find the robotic arm repair",
    category: "Research",
    by: "Graphon",
    opens: 9120,
    credits: 64,
    fileCount: 17,
    size: "31 GB",
    mix: { video: 6, audio: 4, pdf: 5, data: 2 },
    files: [
      { id: "broadcast", kind: "video", name: "Spacewalk broadcast, full.mp4", meta: "9 hr 02 min" },
      { id: "loops", kind: "audio", name: "Air-to-ground loop.wav", meta: "9 hr 02 min" },
      { id: "transcript", kind: "pdf", name: "Mission transcript.pdf", meta: "386 pages" },
      { id: "timeline", kind: "data", name: "EVA timeline.csv", meta: "214 rows" },
      { id: "brief", kind: "pdf", name: "Pre-flight briefing.pdf", meta: "28 pages" },
    ],
    primary: {
      q: "When did they start the robotic arm repair, and what went wrong?",
      a: [
        "Work on the arm starts 2 hours 14 minutes in, about 20 minutes later than the timeline planned [1][2].",
        "The first attempt stalls on a fastener that won’t release. You can see the crew switch tools on the broadcast, and the loop has ground control talking them through a higher torque setting [3][4]. The transcript logs the fastener free at 3:01 [5].",
      ],
      cites: [
        { file: "broadcast", at: "02:14:37" },
        { file: "timeline", at: "row 61" },
        { file: "broadcast", at: "02:31:10" },
        { file: "loops", at: "02:33:48" },
        { file: "transcript", at: "p. 131" },
      ],
    },
    followUps: [
      {
        q: "How far behind schedule did they finish?",
        a: [
          "About 35 minutes. The timeline has the airlock closing at 8:20; the broadcast shows it at 8:55 [1][2]. Most of the slip comes from the fastener; one planned task was moved to a later spacewalk.",
        ],
        cites: [
          { file: "timeline", at: "row 209" },
          { file: "broadcast", at: "08:55:02" },
        ],
      },
      {
        q: "Was the stuck fastener expected?",
        a: [
          "It was on the risk list. The pre-flight briefing names it as a known possibility and gives the fallback torque setting the crew ended up using [1][2].",
        ],
        cites: [
          { file: "brief", at: "p. 12" },
          { file: "transcript", at: "p. 129" },
        ],
      },
    ],
  },
  {
    slug: "studio-dailies",
    title: "Studio Dailies",
    starter: "Takes cleared for the trailer",
    category: "Media",
    by: "Graphon",
    opens: 2740,
    credits: 236,
    fileCount: 412,
    size: "88 GB",
    mix: { video: 30, pdf: 4, data: 5, audio: 6 },
    files: [
      { id: "day12", kind: "video", name: "Dailies, day 12.mov", meta: "3 hr 40 min" },
      { id: "script", kind: "pdf", name: "Shooting script, blue rev.pdf", meta: "118 pages" },
      { id: "rights", kind: "data", name: "Music and likeness rights.xlsx", meta: "5 sheets" },
      { id: "notes", kind: "text", name: "Script supervisor notes.md", meta: "days 1 to 14" },
      { id: "temp", kind: "audio", name: "Temp score stems.wav", meta: "22 files" },
    ],
    primary: {
      q: "Which takes of scene 14 are cleared for the trailer?",
      a: [
        "Three of the seven. Takes 2, 4 and 6 are circled in the supervisor’s notes and have no music or likeness holds [1][2].",
        "Takes 1 and 3 have a radio playing a song that is licensed for the film only, not for marketing [3]. Take 5 and take 7 include a background performer whose release is still unsigned [4]. Scene 14 is the rooftop argument on page 31 [5].",
      ],
      cites: [
        { file: "notes", at: "day 12, scene 14" },
        { file: "day12", at: "01:12:40, 01:26:05, 01:41:18" },
        { file: "rights", at: "Music, row 23" },
        { file: "rights", at: "Likeness, row 61" },
        { file: "script", at: "p. 31" },
      ],
    },
    followUps: [
      {
        q: "Which cleared take is the best performance?",
        a: [
          "The notes favour take 4: \"best read of the last line, hold for the cut\". Take 6 is marked as the safety [1]. Take 4 starts at 1:26:05 [2].",
        ],
        cites: [
          { file: "notes", at: "day 12, scene 14" },
          { file: "day12", at: "01:26:05" },
        ],
      },
      {
        q: "What would it cost to clear the song for marketing?",
        a: [
          "The sheet has a quote on file: a marketing extension was priced when the film licence was signed, valid through March [1]. Nothing in the dataset shows it was taken up.",
        ],
        cites: [{ file: "rights", at: "Music, row 23, column K" }],
      },
    ],
  },
  {
    slug: "game-film",
    title: "Game Film",
    starter: "#22 after first contact",
    category: "Sports",
    by: "Graphon",
    opens: 3380,
    credits: 95,
    fileCount: 96,
    size: "54 GB",
    mix: { video: 24, data: 9, pdf: 4, text: 3 },
    files: [
      { id: "wk9", kind: "video", name: "Week 9 broadcast cut.mp4", meta: "2 hr 51 min" },
      { id: "all22", kind: "video", name: "Week 9 all-22.mp4", meta: "1 hr 34 min" },
      { id: "pbp", kind: "data", name: "Play-by-play, weeks 1 to 9.csv", meta: "1,412 plays" },
      { id: "scout", kind: "text", name: "Scouting notes, RB room.md", meta: "9 entries" },
      { id: "report", kind: "pdf", name: "Opponent tendencies.pdf", meta: "22 pages" },
    ],
    primary: {
      q: "How often does #22 gain yards after first contact?",
      a: [
        "On 71 of his 118 carries, or 60% [1]. He averages 3.1 yards after contact, and it rises to 4.4 on runs to the left side [1][2].",
        "The film backs the split: on left-side runs he is usually met by a single defender at the second level [3]. The scouting notes flag the same thing from week 4 on [4].",
      ],
      cites: [
        { file: "pbp", at: "rusher = 22, 118 rows" },
        { file: "report", at: "p. 9" },
        { file: "all22", at: "00:41:12, 01:02:55" },
        { file: "scout", at: "week 4 entry" },
      ],
    },
    followUps: [
      {
        q: "Show me his three longest runs after contact",
        a: [
          "24, 19 and 17 yards after contact, all in the second half and all to the left [1]. The 24-yarder is the fourth-quarter run in week 9 [2].",
        ],
        cites: [
          { file: "pbp", at: "rows 388, 1,207, 1,391" },
          { file: "wk9", at: "02:18:30" },
        ],
      },
      {
        q: "How do opponents usually line up against him?",
        a: [
          "Eight in the box on 46% of first downs, well above league average, and they shade toward the right side [1]. That shading is why the left side opens up [2].",
        ],
        cites: [
          { file: "report", at: "p. 11" },
          { file: "all22", at: "00:12:04" },
        ],
      },
    ],
  },
  {
    slug: "lecture-hall",
    title: "Lecture Hall",
    starter: "Where eigenvectors come up",
    category: "Learning",
    by: "@priya.k",
    opens: 1960,
    credits: 57,
    fileCount: 71,
    size: "22 GB",
    mix: { video: 26, pdf: 30, text: 12, data: 3 },
    files: [
      { id: "lec14", kind: "video", name: "Lecture 14, eigenvalues.mp4", meta: "1 hr 16 min" },
      { id: "lec15", kind: "video", name: "Lecture 15, diagonalization.mp4", meta: "1 hr 12 min" },
      { id: "slides", kind: "pdf", name: "Slides, weeks 7 and 8.pdf", meta: "94 pages" },
      { id: "pset", kind: "pdf", name: "Problem set 6.pdf", meta: "4 pages" },
      { id: "notes", kind: "text", name: "My notes.md", meta: "weeks 1 to 8" },
    ],
    primary: {
      q: "Where does the professor explain eigenvectors, and which problems practise it?",
      a: [
        "The main explanation is in lecture 14, starting with the \"directions that don’t turn\" picture at 12:30 and the worked 2×2 example at 24:10 [1]. The same example is on slide 41 [2].",
        "Problems 2, 3 and 5 on problem set 6 practise it directly [3]. Your own notes mark problem 5 as the one you got stuck on [4].",
      ],
      cites: [
        { file: "lec14", at: "12:30, 24:10" },
        { file: "slides", at: "p. 41" },
        { file: "pset", at: "problems 2, 3, 5" },
        { file: "notes", at: "week 7" },
      ],
    },
    followUps: [
      {
        q: "Walk me through problem 5 using the lecture’s method",
        a: [
          "Problem 5 is the lecture’s 2×2 example with a repeated eigenvalue. The step you are missing is covered at the start of lecture 15: solve for the eigenvector first, then check whether a second independent one exists [1][2].",
        ],
        cites: [
          { file: "lec15", at: "04:45" },
          { file: "pset", at: "problem 5" },
        ],
      },
      {
        q: "What is likely to be on the midterm from these two weeks?",
        a: [
          "The professor says it twice: \"you will be asked to diagonalize a matrix by hand\" [1]. The review slide lists eigenvalues, eigenvectors and diagonalization, and leaves out the proof from lecture 15 [2].",
        ],
        cites: [
          { file: "lec15", at: "01:08:20" },
          { file: "slides", at: "p. 93" },
        ],
      },
    ],
  },
  {
    slug: "customer-calls",
    title: "Customer Calls",
    starter: "What customers say about onboarding",
    category: "Research",
    by: "@tomas.ux",
    opens: 2215,
    credits: 140,
    fileCount: 58,
    size: "11 GB",
    mix: { audio: 24, video: 14, data: 6, text: 14 },
    files: [
      { id: "call07", kind: "video", name: "Interview 07, ops lead.mp4", meta: "44 min" },
      { id: "call19", kind: "audio", name: "Interview 19, admin.m4a", meta: "37 min" },
      { id: "survey", kind: "data", name: "Onboarding survey, Q3.csv", meta: "612 responses" },
      { id: "tickets", kind: "data", name: "Support tickets, tagged.csv", meta: "2,304 rows" },
      { id: "synth", kind: "text", name: "Synthesis notes.md", meta: "in progress" },
    ],
    primary: {
      q: "What do customers say about onboarding, and does the survey agree?",
      a: [
        "In interviews, the complaint is the first import: 14 of 38 people describe getting stuck connecting their data, often in the same words, \"I didn’t know if it was working\" [1][2].",
        "The survey agrees on where but not how much. \"Connecting data\" is the lowest-rated step at 2.9 out of 5 [3], yet only 9% of support tickets are about it [4], which suggests people give up instead of asking.",
      ],
      cites: [
        { file: "call07", at: "08:15" },
        { file: "call19", at: "12:02" },
        { file: "survey", at: "question 4" },
        { file: "tickets", at: "tag = import, 207 rows" },
      ],
    },
    followUps: [
      {
        q: "Play me the three clearest quotes",
        a: [
          "Interview 07 at 8:15, interview 19 at 12:02, and interview 07 again at 21:40, where the ops lead says they \"almost cancelled in week one\" [1][2].",
        ],
        cites: [
          { file: "call07", at: "08:15, 21:40" },
          { file: "call19", at: "12:02" },
        ],
      },
      {
        q: "Is it worse for bigger accounts?",
        a: [
          "Yes. Accounts over 200 seats rate the step 2.4, against 3.2 for the rest [1]. Your synthesis notes already have a hunch about this under \"SSO first\" [2].",
        ],
        cites: [
          { file: "survey", at: "question 4, by seat band" },
          { file: "synth", at: "section 3" },
        ],
      },
    ],
  },
  {
    slug: "wind-farm",
    title: "Wind Farm Service",
    starter: "Gearbox trouble before failure",
    category: "Operations",
    by: "@northfield.ops",
    opens: 1430,
    credits: 182,
    fileCount: 203,
    size: "47 GB",
    mix: { video: 18, data: 40, pdf: 12, audio: 4 },
    files: [
      { id: "sensors", kind: "data", name: "Gearbox vibration, all turbines.csv", meta: "1.9M rows" },
      { id: "drone", kind: "video", name: "Drone inspection, T-14.mp4", meta: "26 min" },
      { id: "manual", kind: "pdf", name: "Service manual, gearbox.pdf", meta: "164 pages" },
      { id: "orders", kind: "data", name: "Work orders, 2026.xlsx", meta: "488 rows" },
      { id: "voice", kind: "audio", name: "Technician voice notes.m4a", meta: "31 clips" },
    ],
    primary: {
      q: "Which turbines showed gearbox vibration before failing?",
      a: [
        "Three: T-06, T-14 and T-21. Each crossed the manual’s 7.1 mm/s alarm level between 9 and 16 days before its work order was raised [1][2][3].",
        "T-14 is the clearest case. The drone footage shows oil streaking on the nacelle a week before the failure, and a technician mentions \"a rumble on 14\" in a voice note the same day [4][5].",
      ],
      cites: [
        { file: "sensors", at: "T-06, T-14, T-21 ranges" },
        { file: "manual", at: "p. 58" },
        { file: "orders", at: "rows 112, 240, 377" },
        { file: "drone", at: "14:52" },
        { file: "voice", at: "clip 18" },
      ],
    },
    followUps: [
      {
        q: "Which turbines look like that right now?",
        a: [
          "T-09 and T-17. Both have been above 6.5 mm/s for five days and are still rising [1]. Neither has an open work order [2].",
        ],
        cites: [
          { file: "sensors", at: "T-09, T-17, last 7 days" },
          { file: "orders", at: "open orders" },
        ],
      },
      {
        q: "What does the manual say to check first?",
        a: [
          "Oil level and the magnetic plug, before anything is opened up [1]. The same order of checks is what the technician follows on T-14 in the voice notes [2].",
        ],
        cites: [
          { file: "manual", at: "p. 61" },
          { file: "voice", at: "clips 19 to 21" },
        ],
      },
    ],
  },
  {
    slug: "podcast-archive",
    title: "Podcast Archive",
    starter: "Every pricing conversation",
    category: "Media",
    by: "@lowfreq",
    opens: 1875,
    credits: 210,
    fileCount: 318,
    size: "19 GB",
    mix: { audio: 44, text: 14, data: 4, pdf: 2 },
    files: [
      { id: "ep212", kind: "audio", name: "Ep. 212, the pricing episode.mp3", meta: "1 hr 22 min" },
      { id: "ep187", kind: "audio", name: "Ep. 187, founder mailbag.mp3", meta: "58 min" },
      { id: "notes", kind: "text", name: "Show notes, all episodes.md", meta: "301 entries" },
      { id: "sponsors", kind: "data", name: "Sponsor reads.xlsx", meta: "2 sheets" },
      { id: "kit", kind: "pdf", name: "Media kit.pdf", meta: "9 pages" },
    ],
    primary: {
      q: "Every time a guest talked about pricing, and what they said",
      a: [
        "Pricing comes up in 23 episodes. The longest stretch is episode 212, where the guest argues for charging on usage from day one [1]. Episode 187 has the opposing view: flat pricing until you understand your costs [2].",
        "The show notes tag only 9 of the 23, so most of these were not findable before [3].",
      ],
      cites: [
        { file: "ep212", at: "14:05 to 39:30" },
        { file: "ep187", at: "22:48" },
        { file: "notes", at: "tag = pricing, 9 entries" },
      ],
    },
    followUps: [
      {
        q: "Cut me a two-minute highlight list",
        a: [
          "Five clips, about two minutes in total: episode 212 at 14:05 and 31:12, episode 187 at 22:48, and two shorter ones from the mailbag [1][2].",
        ],
        cites: [
          { file: "ep212", at: "14:05, 31:12" },
          { file: "ep187", at: "22:48, 40:10, 51:33" },
        ],
      },
      {
        q: "Which sponsors ran in those episodes?",
        a: [
          "Four sponsors across the 23 episodes, with one of them in 11 [1]. The media kit lists pricing as the most downloaded topic, which is worth mentioning to them [2].",
        ],
        cites: [
          { file: "sponsors", at: "sheet 1, filtered" },
          { file: "kit", at: "p. 4" },
        ],
      },
    ],
  },
]

export const getExample = (slug: string) => examples.find((e) => e.slug === slug)

/** Cover photo for an example card (public/examples). Made for the concept with Higgsfield (GPT Image 2.6); no real footage. */
export const coverSrc = (slug: string) => `/examples/${slug}.jpg`

export const kindLabel: Record<FileKind, string> = {
  video: "video",
  photo: "photo",
  audio: "audio",
  pdf: "pdf",
  text: "text",
  data: "data",
}
