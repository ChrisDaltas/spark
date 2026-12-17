import { cn } from "cn"

export type Hue = "red" | "orange" | "yellow" | "green" | "cyan" | "blue" | "violet" | "pink"

/** The icon color for a hue on the page or on its soft ground (at least 4:1). */
export const hueText: Record<Hue, string> = {
  red: "text-hue-red-strong",
  orange: "text-hue-orange-strong",
  yellow: "text-hue-yellow-strong",
  green: "text-hue-green-strong",
  cyan: "text-hue-cyan-strong",
  blue: "text-hue-blue-strong",
  violet: "text-hue-violet-strong",
  pink: "text-hue-pink-strong",
}

/** The tinted ground for a hue. */
export const hueSoft: Record<Hue, string> = {
  red: "bg-hue-red-soft",
  orange: "bg-hue-orange-soft",
  yellow: "bg-hue-yellow-soft",
  green: "bg-hue-green-soft",
  cyan: "bg-hue-cyan-soft",
  blue: "bg-hue-blue-soft",
  violet: "bg-hue-violet-soft",
  pink: "bg-hue-pink-soft",
}

/** The solid fill for a hue: dots, bars, chart marks. */
export const hueSolid: Record<Hue, string> = {
  red: "bg-hue-red",
  orange: "bg-hue-orange",
  yellow: "bg-hue-yellow",
  green: "bg-hue-green",
  cyan: "bg-hue-cyan",
  blue: "bg-hue-blue",
  violet: "bg-hue-violet",
  pink: "bg-hue-pink",
}

const sizes = {
  sm: "size-6 rounded-sm [&>svg]:size-3.5",
  default: "size-8 rounded-md [&>svg]:size-4",
  lg: "size-10 rounded-lg [&>svg]:size-5",
}

/**
 * An icon on a tinted square: how Spark gives a kind of thing its color (a source, a category, a
 * kind of result), as the GrowAI kit's tinted tiles. The ground is the hue's soft step, the icon its
 * strong step; corners step with size (6 · 8 · 12 in the tool, square on paper). Color says what
 * kind of thing this is, never how it is doing: status uses the status tokens. Decorative, so the
 * name always sits beside it in ink.
 */
function IconTile({
  hue,
  size = "default",
  className,
  ...props
}: React.ComponentProps<"span"> & { hue: Hue; size?: keyof typeof sizes }) {
  return (
    <span
      data-slot="icon-tile"
      data-hue={hue}
      aria-hidden
      className={cn("inline-flex shrink-0 items-center justify-center", sizes[size], hueSoft[hue], hueText[hue], className)}
      {...props}
    />
  )
}

export { IconTile }
