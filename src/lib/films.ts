// The brand films, served from public/brand/spark/films (copies of the files in /videos).
export const FILMS = "/brand/spark/films"

export type Film = { id: string; title: string; length: string; line: string }

export const films: Film[] = [
  {
    id: "birthday-candles",
    title: "Birthday candles",
    length: "0:40",
    line: "“Show me every time Maya blew out her candles.” One question, typed on a phone, turns into every birthday in the camera roll.",
  },
  {
    id: "cooking-with-carol",
    title: "Cooking with Carol",
    length: "0:35",
    line: "“Which of Carol’s recipes use miso, and where does she add it?” Spark searches 214 episodes and opens each one at the moment.",
  },
]

export const endSlug: Film = {
  id: "end-slug",
  title: "End slug",
  length: "0:06",
  line: "The closing six seconds, as its own file, to put on the end of any film.",
}
