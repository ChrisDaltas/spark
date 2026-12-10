// The color ramps as data. A mirror of the first block of src/app/globals.css ("COLOR 1 of 3"),
// for the two places that cannot read a CSS variable: the emails, and the reference page that
// draws the ramps. `npm run lint` fails if this file and the stylesheet disagree.
// Nothing else imports a step: product code uses the semantic tokens (bg-muted, border-edge, ...).

export const ramps = {
  // sand: the warm neutral. Paper is sand-100, ink is sand-950; dark mode swaps them.
  "sand-50": "#FDFCFA",
  "sand-100": "#F2F0EB",
  "sand-150": "#E6E3DC",
  "sand-200": "#DCD9D2",
  "sand-250": "#CCC8BF",
  "sand-300": "#BDB9B0",
  "sand-400": "#A29E95",
  "sand-500": "#8D8A83",
  "sand-600": "#6B6862",
  "sand-700": "#4A4843",
  "sand-800": "#33322F",
  "sand-850": "#262624",
  "sand-900": "#1A1917",
  "sand-950": "#111111",
  black: "#000000",

  // Hues: 50 soft ground in light, 300 icon in dark, 500 the solid, 700 icon in light,
  // 950 soft ground in dark. red-600 is "stop" only.
  "red-50": "#F2D5CF",
  "red-300": "#FF9A93",
  "red-500": "#F0473C",
  "red-600": "#DC2626",
  "red-700": "#B3261E",
  "red-950": "#421D1A",
  "orange-50": "#F4DDCA",
  "orange-300": "#FFB27A",
  "orange-500": "#FF7A1A",
  "orange-700": "#A84A08",
  "orange-950": "#452813",
  "yellow-50": "#F4E7C5",
  "yellow-300": "#FFD970",
  "yellow-500": "#FFB800",
  "yellow-700": "#7A5800",
  "yellow-950": "#45360D",
  "green-50": "#D0E6D5",
  "green-300": "#74E0A3",
  "green-500": "#1FB25F",
  "green-700": "#13733D",
  "green-950": "#143422",
  "cyan-50": "#CDE9E6",
  "cyan-300": "#6FE6E8",
  "cyan-500": "#08C6CA",
  "cyan-700": "#06777A",
  "cyan-950": "#0F393A",
  "blue-50": "#D3DBEE",
  "blue-300": "#9AAEFF",
  "blue-500": "#2F6BFF",
  "blue-700": "#2A3FB8",
  "blue-950": "#182545",
  "violet-50": "#E1D8ED",
  "violet-300": "#BEA6FF",
  "violet-500": "#8757F5",
  "violet-700": "#5A34BA",
  "violet-950": "#2B2043",
  "pink-50": "#F2D5DE",
  "pink-300": "#FF9CCB",
  "pink-500": "#F0489B",
  "pink-700": "#AD226C",
  "pink-950": "#421D2F",

  // Fenced sets: named and closed, not ramps, and not Spark's own palette.
  "chalk-red": "#D98C78",
  "chalk-yellow": "#D4B160",
  "chalk-blue": "#9DB8C9",
  "chalk-green": "#9FB096",
  "chalk-violet": "#B3A5C4",
  "chalk-pink": "#CFA0AC",
  "paint-1": "#00ECF0",
  "paint-2": "#0BD3D8",
  "paint-3": "#10B4BB",
  "paint-4": "#16A0A8",
  "paint-shade": "#003C42",
  "mail-chrome": "#DEE1E6",
  "mail-field": "#EEF1F5",
  "mail-canvas": "#F6F8FC",
  "mail-surface": "#FFFFFF",
  "mail-text": "#1F1F1F",
  "mail-muted": "#5F6368",
  "mail-shadow": "#3C4043",
  "mail-close": "#FF5F57",
  "mail-zoom": "#28C840",
} as const

export type Step = keyof typeof ramps

export const hueNames = ["red", "orange", "yellow", "green", "cyan", "blue", "violet", "pink"] as const

const steps = Object.keys(ramps) as Step[]
const of = (prefix: string) => steps.filter((s) => s.startsWith(prefix + "-"))

/** The ramps in the order the reference draws them. */
export const rampGroups: { name: string; note: string; steps: Step[] }[] = [
  { name: "sand", note: "The warm neutral. One ramp for both themes: paper is sand-100, ink is sand-950.", steps: of("sand") },
  ...hueNames.map((h) => ({ name: h, note: "", steps: of(h) })),
]

/** Named, closed sets that are not Spark's palette: Graphon's pastels and paint, and the mail client stage. */
export const fencedGroups: { name: string; note: string; steps: Step[] }[] = [
  { name: "chalk", note: "graphon.ai's pastels: file types on marketing pages and in emails.", steps: of("chalk") },
  { name: "paint", note: "The stops of graphon.ai's cyan paint. Only the stripe on paper-surface menus.", steps: of("paint") },
  { name: "mail", note: "Someone else's software: the inbox preview around an email.", steps: of("mail") },
]

/** The step a resolved color sits on ("sand-150"), or null when it is on no ramp. */
export function stepOf(hex: string): Step | null {
  const want = hex.toUpperCase()
  return steps.find((s) => ramps[s] === want) ?? null
}
