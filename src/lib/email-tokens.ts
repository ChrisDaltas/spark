// Email clients don't read CSS variables or Tailwind, so emails take literal values.
// They come from the same ramps as the stylesheet (src/lib/ramps.ts), by step name, and follow
// the paper surface's light theme. Emails are always light: paper and ink, whatever the reader's
// client does.
import { ramps } from "./ramps"

export const et = {
  paper: ramps["sand-100"], // --background
  card: ramps["sand-50"], // --card
  ink: ramps["sand-950"], // --foreground
  muted: ramps["sand-600"], // --muted-foreground
  rule: ramps["sand-200"], // --border
  track: ramps["sand-150"], // --muted (meter track)
  brand: ramps["cyan-500"], // --brand
  // Functional status: green go, yellow slow down, red stop, blue info. One color each, never text.
  success: ramps["green-500"], // --success
  warning: ramps["yellow-500"], // --warning
  destructive: ramps["red-600"], // --destructive
  info: ramps["blue-700"], // --info on paper: graphon.ai's pen blue
  // File types on paper: graphon.ai's chalky tones.
  tone: {
    video: ramps["chalk-red"],
    audio: ramps["chalk-yellow"],
    pdf: ramps["chalk-blue"],
    text: ramps["chalk-green"],
    data: ramps["chalk-violet"],
    photo: ramps["chalk-pink"],
  },
} as const

/** The two voices, with fallbacks for clients that don't load web fonts. */
export const ef = {
  sans: "'Instrument Sans', -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif",
  display: "Fraunces, Georgia, 'Times New Roman', serif",
  href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT,WONK@9..144,400,0..100,0..1&family=Instrument+Sans:wght@400;500;600&display=swap",
} as const
