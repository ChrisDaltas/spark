// The Spark brand in words. The story page (/brand) and the cover page (/) both read from here,
// so the idea, the story and the lines are written once.

export const idea = "Everything you’ve kept, one sentence away."

export const ideaNote =
  "People keep everything and can find almost none of it. Spark lets you describe what you remember, in your own words, and brings back the exact moment: the clip, the page, the row."

export const pair = "Graphon keeps. Spark finds."

/** The story in four beats. Each is a heading and a short paragraph. */
export const story: { title: string; body: string }[] = [
  {
    title: "Keeping got easy.",
    body: "Forty thousand photos. Nine years of runs. Every episode, every receipt, every voice note. Storage got cheap and cameras got good, so we kept all of it.",
  },
  {
    title: "Finding didn’t.",
    body: "Folders, dates and keywords ask you to remember how you filed a thing. Nobody remembers that. You remember the thing itself: the candles, the laugh, the hill that nearly finished you.",
  },
  {
    title: "So start from what you remember.",
    body: "Say it the way you would say it to a friend. Spark goes and gets it, opens it at the second it happens, and shows you where it came from. Nothing to organise first. Nothing to learn.",
  },
  {
    title: "Underneath is Graphon.",
    body: "Graphon Labs builds the graph: everything you store, connected to everything else, across video, audio, photos, documents and data. A graph on its own is silent. A spark is what happens when a few words cross it and a connection closes.",
  },
]

export const nameAndMark: [string, string][] = [
  ["The name", "A spark is the smallest visible sign that a connection has been made. The word is short, it is a noun and a verb, and it says what the product feels like at its best: something lights up."],
  ["The mark", "Nine strokes turning around one centre: many sources, one point. It turns while Spark reads and rests when the result is on screen."],
  ["In a sentence", "Spark finds the exact moment in everything you’ve kept, from a description in your own words."],
]

/** Spark beside its parent. The last row is what the two share. */
export const beside: { row: string; graphon: string; spark: string }[] = [
  { row: "Role", graphon: "The lab. It builds the technology.", spark: "The product. It puts the technology in people’s hands." },
  { row: "Promise", graphon: "Nothing here is ever lost.", spark: "And all of it can be found." },
  { row: "Speaks to", graphon: "Researchers, developers, enterprises.", spark: "Anyone with a camera roll." },
  { row: "Talks about", graphon: "Persistent intelligence, graphs, benchmarks.", spark: "Birthdays, recipes, a Tuesday run." },
  { row: "Sounds like", graphon: "A good paper: considered, exact, a little dry.", spark: "A sharp friend: exact, quick, warm." },
  { row: "Looks like", graphon: "Editorial. Serif headlines and painted plates.", spark: "A quiet tool. One sans family and hairlines." },
]

export const shared = "Paper and ink. One cyan. Show the source. Say only what is true."

export const traits: { title: string; body: string }[] = [
  { title: "Smart", body: "It understands what you mean, not only what you typed. “The hill that nearly finished me” is a search." },
  { title: "Exact", body: "It finds the second, the page, the row. It says how many it found and where. It never rounds up." },
  { title: "Warm", body: "It talks about your life in your words: Maya’s candles, Carol’s miso. Never “assets” or “content”." },
  { title: "Open", body: "Every result shows its source. When it can’t find something, it says so and offers the closest thing." },
]

export const voice = {
  yes: [
    "“Found 7 moments across 6 years.”",
    "“Opened at 12:41, where she adds the miso.”",
    "“I couldn’t find that. The closest is two clips from August.”",
    "“Connect your photos to search them. It takes about a minute.”",
  ],
  no: [
    "“Our AI leverages multimodal embeddings to surface relevant assets.”",
    "“Unlock the magic of your memories!”",
    "“Oops! Something went sideways.”",
    "“Query returned 7 results (0.42s).”",
  ],
}

/** What is true under the product, and the plain way to say each. */
export const underneath: [string, string][] = [
  ["One graph", "Photos, video, audio, documents and data are connected to each other, not searched one type at a time. Say: “It looks across everything at once.”"],
  ["The moment, not the file", "A result opens at a timestamp, a page or a row. Say: “It opens at the second it happens.”"],
  ["Sources shown", "Every result cites where it came from. Say: “It shows you where it found it.”"],
  ["Nothing lost", "Running out of credits pauses new searches. It never removes data. Say: “Everything you’ve added stays.”"],
  ["Not said", "No AGI, no magic, no “chat with your data”. Spark is search, and the proof is the result on screen."],
]

export const lines: [string, string][] = [
  ["The idea", idea],
  ["The product", "Find it by describing it."],
  ["Films and the end slug", "Relive every moment."],
  ["Beside Graphon", pair],
  ["Short", "It’s in there. Describe it."],
]
