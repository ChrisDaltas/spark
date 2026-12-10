import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

// A person: initials on ink, always round (people are the one round thing on both surfaces).
// No photos in the concept; `tone="muted"` is for someone who hasn't joined yet (an invite).
const avatarVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-full font-medium uppercase select-none",
  {
    variants: {
      size: {
        sm: "size-6 text-[length:var(--text-micro)]",
        default: "size-8 text-xs",
        lg: "size-10 text-sm",
      },
      tone: {
        ink: "bg-foreground text-background",
        muted: "border border-dashed border-muted-foreground bg-transparent text-muted-foreground",
      },
    },
    defaultVariants: { size: "default", tone: "ink" },
  }
)

/** Initials from a name: "Maya Ortiz" → "MO". */
const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")

function Avatar({
  name,
  size,
  tone,
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & VariantProps<typeof avatarVariants> & { name: string }) {
  return (
    <span data-slot="avatar" aria-hidden className={cn(avatarVariants({ size, tone }), className)} {...props}>
      {initials(name)}
    </span>
  )
}

export { Avatar }
