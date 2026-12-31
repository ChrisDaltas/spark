// The Spark brand in words. The story page (/brand) and the cover page (/) both read from here,
// so the idea and the lines are written once.
// Every line sells what a person gets (what their data says together, kept private), never how it works.
// Don't go back to "it's already in there, Spark finds it": the product is the connection between sources.

// A no-break space keeps "private AI" on one line.
export const idea = "Your own private\u00a0AI, for all your data."

export const ideaNote =
  "Connect your sleep app, your running app, your photos, your files. Spark looks across all of them and finds what connects, like how a short night slows the next day’s run. Video, audio and photos count too. Nothing is shared between your apps, or handed to a third party."

export const pair = "Graphon keeps. Spark connects."

export const nameAndMark: [string, string][] = [
  ["The name", "A spark is the smallest visible sign that a connection has been made. The word is short, it is a noun and a verb, and it says what the product feels like at its best: something lights up."],
  ["The mark", "Nine strokes turning around one centre: many sources, one point. It turns while Spark reads and rests when the result is on screen."],
  ["The color", "Orange, a spark at its brightest. It belongs to the mark and to the one thing worth doing on a screen. Graphon Labs’ aqua is the alternate, kept for where Spark stands beside its parent."],
  ["In a sentence", "Spark is a private AI that finds the connections between your data sources, without sharing your data between them or handing it to a third party."],
]

/** Spark beside its parent. The last row is what the two share. */
export const beside: { row: string; graphon: string; spark: string }[] = [
  { row: "Role", graphon: "The lab. It builds the technology.", spark: "The product. It puts the technology in people’s hands." },
  { row: "Promise", graphon: "Nothing here is ever lost.", spark: "And all of it works together, in private." },
  { row: "Speaks to", graphon: "Researchers, developers, enterprises.", spark: "Anyone with more than one source: a runner, a shop owner, a hospital." },
  { row: "Talks about", graphon: "Persistent intelligence, graphs, benchmarks.", spark: "Your things: last night’s sleep, this morning’s run, a late shipment." },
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
    "“After a short night, your easy runs are 14 seconds per km slower.”",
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
  ["Private", "Each source stays separate, and files are not handed to a third party. Confirm how with engineering before this runs in an ad. Say: “Your sleep app never sees your runs.”"],
  ["Not said", "No AGI, no magic, and no selling the mechanism. People pay for what they learn, not for how it was found. The proof is the source on screen."],
]

export const lines: [string, string][] = [
  ["The idea", idea],
  ["The shorthand", "Like having your own private AI, running on everything you connect."],
  ["The payoff", "See what your apps can’t tell you on their own."],
  ["Films and the end slug", "Relive every moment."],
  ["Beside Graphon", pair],
  ["Short", "All your data together, and still private."],
]
