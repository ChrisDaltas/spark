// The Spark brand in words. The story page (/brand) and the cover page (/) both read from here,
// so the idea, the story and the lines are written once.
// Every line sells what a person gets (the answer, the time back), never how it works.

export const idea = "You already have the answer."

export const ideaNote =
  "It’s somewhere in your photo library, your client list, your blueprints, your user data. Spark gets it out in seconds and shows you where it was. Think Google plus ChatGPT, for your own stuff."

export const pair = "Graphon keeps. Spark finds."

/** The story in four beats. Each is a heading and a short paragraph. */
export const story: { title: string; body: string }[] = [
  {
    title: "Keeping got easy.",
    body: "Forty thousand photos. Six years of client email. Every drawing set, every export, every recording. Storage got cheap, so we kept all of it.",
  },
  {
    title: "Using it didn’t.",
    body: "The web has Google. The world’s knowledge has ChatGPT. Your own stuff has folders. So the answer you need sits in there unused, while you spend an afternoon looking or go without.",
  },
  {
    title: "Now you get it in seconds.",
    body: "The clips for the birthday video. The clients who have gone quiet. The sheet that settles it on site. Why users left in March. Spark hands it over and shows you where it was. Nothing to organise first. Nothing to learn.",
  },
  {
    title: "Underneath is Graphon.",
    body: "Graphon Labs builds the graph: everything you store, connected to everything else, across video, audio, photos, documents and data. A graph on its own is silent. A spark is what happens when a few words cross it and a connection closes.",
  },
]

export const nameAndMark: [string, string][] = [
  ["The name", "A spark is the smallest visible sign that a connection has been made. The word is short, it is a noun and a verb, and it says what the product feels like at its best: something lights up."],
  ["The mark", "Nine strokes turning around one centre: many sources, one point. It turns while Spark reads and rests when the result is on screen."],
  ["The color", "Orange, a spark at its brightest. It belongs to the mark and to the one thing worth doing on a screen. Graphon Labs’ aqua is the alternate, kept for where Spark stands beside its parent."],
  ["In a sentence", "Spark gets you the answer that is already in your own stuff, in seconds, with the source to prove it."],
]

/** Spark beside its parent. The last row is what the two share. */
export const beside: { row: string; graphon: string; spark: string }[] = [
  { row: "Role", graphon: "The lab. It builds the technology.", spark: "The product. It puts the technology in people’s hands." },
  { row: "Promise", graphon: "Nothing here is ever lost.", spark: "And all of it is there when you need it." },
  { row: "Speaks to", graphon: "Researchers, developers, enterprises.", spark: "Anyone with a camera roll, a client list or a drawing set." },
  { row: "Talks about", graphon: "Persistent intelligence, graphs, benchmarks.", spark: "Your things: a birthday, a client, a floor plan." },
  { row: "Sounds like", graphon: "A good paper: considered, exact, a little dry.", spark: "A sharp friend: exact, quick, warm." },
  { row: "Looks like", graphon: "Editorial. Serif headlines, painted plates, cyan.", spark: "A quiet tool. Grays, one sans family, hairlines and one orange." },
]

export const shared = "Ink on quiet grounds. Graphon’s aqua, where Spark signs as part of the family. Show the source. Say only what is true."

export const traits: { title: string; body: string }[] = [
  { title: "Smart", body: "It understands what you mean, not only what you typed. “The hill that nearly finished me” is a search." },
  { title: "Exact", body: "It finds the second, the page, the row. It says how many it found and where. It never rounds up." },
  { title: "Warm", body: "It talks about your things in your words: Maya’s candles, the Ortiz account, the level-two plan. Never “assets” or “content”." },
  { title: "Open", body: "Every result shows its source. When it can’t find something, it says so and offers the closest thing." },
]

export const voice = {
  yes: [
    "“Found 7 moments across 6 years.”",
    "“Opened at 12:41, where she adds the miso.”",
    "“Three clients have gone quiet since March. Here are their last emails.”",
    "“I couldn’t find that. The closest is two clips from August.”",
    "“Connect a source to search it and ask it. It takes about a minute.”",
  ],
  no: [
    "“Our AI leverages multimodal embeddings to surface relevant assets.”",
    "“Unlock the magic of your memories!”",
    "“Oops! Something went sideways.”",
    "“Great question! Let’s dive in.”",
    "“Query returned 7 results (0.42s).”",
  ],
}

/** What is true under the product, and the plain way to say each. */
export const underneath: [string, string][] = [
  ["One graph", "Photos, video, audio, documents and data are connected to each other, not searched one type at a time. Say: “It looks across everything at once.”"],
  ["Find or ask", "The same graph does both: it returns the exact place, or writes an answer from several places. Say: “Find it, or ask it.”"],
  ["The moment, not the file", "A result opens at a timestamp, a page or a row. Say: “It opens at the second it happens.”"],
  ["Sources shown", "Every result and every answer cites where it came from. Say: “It shows you where it found it.”"],
  ["Nothing lost", "Running out of credits pauses new searches. It never removes data. Say: “Everything you’ve added stays.”"],
  ["Not said", "No AGI, no magic, and no selling the mechanism. People pay for the answer, not for how it was found. The proof is the source on screen."],
]

export const lines: [string, string][] = [
  ["The idea", idea],
  ["The shorthand", "Google plus ChatGPT, for your own stuff."],
  ["The payoff", "Seconds, not an afternoon of looking."],
  ["Films and the end slug", "Relive every moment."],
  ["Beside Graphon", pair],
  ["Short", "It’s in there. Spark gets it out."],
]
