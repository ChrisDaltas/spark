// Email clients don't read CSS variables or Tailwind, so emails take literal values.
// These mirror the light theme in src/app/globals.css (:root). Change both together.
// Emails are always light: paper and ink, whatever the reader's client does.

export const et = {
  paper: "#F2F0EB", // --background
  card: "#F7F6F2", // --card
  ink: "#111111", // --foreground
  muted: "#6B6862", // --muted-foreground
  subtle: "#8D8A83", // --subtle-foreground
  rule: "#DCD9D2", // --border
  track: "#EAE7E0", // --muted (meter track)
  brand: "#08C6CA", // --brand (flat fallback for the paint)
  brandStrong: "#0E9AA0", // --brand-strong
  pen: "#2A3FB8", // --pen
  // Functional status: green go, yellow slow down, red stop, blue info. Fill + strong (text).
  success: "#16A34A", // --success
  successStrong: "#166534", // --success-strong
  warning: "#EAB308", // --warning
  warningStrong: "#854D0E", // --warning-strong
  destructive: "#DC2626", // --destructive
  destructiveStrong: "#B91C1C", // --destructive-strong
  info: "#2A3FB8", // --info (= --pen: one blue)
  infoStrong: "#2A3FB8", // --info-strong (= --pen)
  tone: {
    video: "#D98C78",
    audio: "#D4B160",
    pdf: "#9DB8C9",
    text: "#9FB096",
    data: "#B3A5C4",
  },
  /** --brand-paint. Clients that drop gradients (Outlook) fall back to `brand`. */
  paint:
    "repeating-linear-gradient(176deg, rgba(255,255,255,.13) 0 1px, transparent 1px 3px, rgba(0,60,66,.07) 3px 4px, transparent 4px 6px), linear-gradient(100deg, #00ECF0 0%, #0BD3D8 38%, #10B4BB 72%, #16A0A8 100%)",
} as const

/** The two voices, with fallbacks for clients that don't load web fonts. */
export const ef = {
  sans: "'Instrument Sans', -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif",
  display: "Fraunces, Georgia, 'Times New Roman', serif",
  href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT,WONK@9..144,400,0..100,0..1&family=Instrument+Sans:wght@400;500;600&display=swap",
} as const
