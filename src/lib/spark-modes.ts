// The kinds of question Spark takes, one per Graphon API: Ask (Answer API), Search (Search API)
// and Research (Research API). Picked in the composer (ModePicker), as Mistral, Copilot and Devin do;
// the choice sets the home's heading, placeholder and cost, and ?mode keeps it in the URL.
// Concept: only Ask has scripted answers; Search and Research open the same examples.

export type SparkMode = "ask" | "search" | "research"

export type ModeInfo = {
  id: SparkMode
  label: string
  /** One line under the label in the composer's mode menu and on the home. */
  blurb: string
  heading: string
  lede: string
  placeholder: string
  /** What one costs, in the composer's hint. Research's cost is not decided. */
  cost: string
}

export const modes: ModeInfo[] = [
  {
    id: "ask",
    label: "Ask",
    blurb: "A cited answer from your files",
    heading: "What do you want Graphon to remember?",
    lede: "Ask across video, audio, PDFs and spreadsheets at once. Every answer shows where it came from.",
    placeholder: "Ask about bread, margins, game film… or paste a link",
    cost: "1 credit",
  },
  {
    id: "search",
    label: "Search",
    blurb: "Find the clip, page or row",
    heading: "Find the exact moment",
    lede: "Search every file for a clip, a page or a row, by what it says or shows. Results open at the spot.",
    placeholder: "A phrase, a part number, a play… or paste a link",
    cost: "1 credit",
  },
  {
    id: "research",
    label: "Research",
    blurb: "A written brief across every file",
    heading: "Get a written brief",
    lede: "Graphon reads the whole dataset and writes a short report with sources. It takes a few minutes.",
    placeholder: "What should the brief cover?",
    cost: "more credits (to confirm)",
  },
]

export const getMode = (id: string | undefined): ModeInfo => modes.find((m) => m.id === id) ?? modes[0]
