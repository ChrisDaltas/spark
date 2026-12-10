import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

// Tags. `brand` is the "Most popular" / "Recommended" treatment (ink, no paint); `tone` takes a --tone color (file types).
const badgeVariants = cva(
  "inline-flex w-fit shrink-0 rounded-sm items-center justify-center gap-1.5 border px-2.5 py-1 text-xs leading-none font-medium whitespace-nowrap [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "border-edge bg-primary text-primary-foreground",
        brand: "border-edge bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        outline:
          "border-border bg-transparent text-[length:var(--text-label)] leading-none font-normal text-muted-foreground",
        // What a price has off it ("10% off"): the soft green of the segmented note, ink text.
        offer: "border-transparent bg-hue-green-soft text-[length:var(--text-label)] leading-none text-foreground",
        success: "border-success bg-transparent text-foreground",
        warning: "border-warning bg-transparent text-foreground",
        destructive: "border-destructive bg-transparent text-foreground",
        tone: "border-transparent bg-muted text-[length:var(--text-label)] leading-none font-normal text-foreground before:size-1.5 before:bg-(--tone,var(--border)) before:content-['']",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
