import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

// Square tags. `brand` is the "Most popular" treatment; `tone` takes a --tone color (file types).
const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1.5 border px-2.5 py-1 text-xs leading-none font-medium whitespace-nowrap [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "border-foreground bg-primary text-primary-foreground",
        brand: "border-(--brand-edge) bg-paint",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        outline:
          "border-border bg-transparent font-mono text-[length:var(--text-label)] leading-none font-normal tracking-mono text-muted-foreground",
        success: "border-success bg-transparent text-success",
        warning: "border-warning bg-transparent text-warning-strong",
        destructive: "border-destructive bg-transparent text-destructive",
        tone: "border-transparent bg-[color-mix(in_srgb,var(--tone,var(--border))_32%,var(--background))] font-mono text-[length:var(--text-label)] leading-none font-normal tracking-mono text-foreground before:size-1.5 before:bg-(--tone,var(--border)) before:content-['']",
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
