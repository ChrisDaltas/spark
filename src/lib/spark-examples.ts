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
}

export const examples: Example[] = [
  {
    slug: "family-library",
    title: "Family Library",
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
    ],
    primary: {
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
    },
    followUps: [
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
