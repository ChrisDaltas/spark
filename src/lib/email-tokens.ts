// Email clients don't read CSS variables or Tailwind, so emails take literal values.
// They come from the same ramps as the stylesheet (src/lib/ramps.ts), by step name, and follow
// Spark's light theme (the tool surface): Apple's grays, one orange, Inter. Emails are always
// light, whatever the reader's client does.
import { ramps } from "./ramps"

export const et = {
  shell: ramps["gray-100"], // --background: the page around the email
  card: ramps["gray-0"], // --card: the email itself, and boxes on it
  soft: ramps["gray-100"], // --callout: a quiet box on the card
  ink: ramps["gray-900"], // --foreground
  onInk: ramps["gray-0"], // --primary-foreground: a label on an ink or orange button
  muted: ramps["gray-600"], // --muted-foreground
  rule: ramps["gray-200"], // --border
  edge: ramps["gray-300"], // --edge: an outline button
  track: ramps["gray-200"], // --meter-track
  brand: ramps["orange-500"], // --brand: the mark and meters
  brandAction: ramps["orange-600"], // --brand-action: the one recommended button
  brandSoft: ramps["orange-50"], // --brand-soft: the suggestion box
  added: ramps["orange-200"], // --meter-added: top-up credits not used yet
  // Functional status: green go, yellow slow down, red stop, blue info. One color each, never text.
  success: ramps["green-500"], // --success
  warning: ramps["yellow-600"], // --warning
  destructive: ramps["red-600"], // --destructive
  info: ramps["blue-500"], // --info
  // File types take the accent hues, as in Spark.
  tone: {
    video: ramps["red-500"],
    audio: ramps["yellow-500"],
    pdf: ramps["blue-500"],
    text: ramps["green-500"],
    data: ramps["violet-500"],
    photo: ramps["pink-500"],
  },
} as const

/** Corner steps, as the tool: the email 16, boxes and cards 12, buttons 8. */
export const er = { doc: 16, box: 12, control: 8, round: 999 } as const

/** One voice: Inter, held at its display cut (opsz 32), with fallbacks for clients that don't load web fonts. */
export const ef = {
  sans: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
  optical: '"opsz" 32',
  href: "https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..600&display=swap",
} as const
