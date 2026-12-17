import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

// Graphon button: 1px edge, solid fills only (no cyan paint: text on the gradient was hard to read).
// `brand` is the one recommended action in a view: the ink button on paper, Spark's orange in the
// tool (--brand-action), edged in its own color. Depth comes from the surface: on paper the control
// tokens are flat (square ink, as graphon.ai); in the tool they give a raised fill, a drop shadow, a
// sheen and an inner top highlight on the filled buttons (the orange one deepens toward the bottom
// instead, so its white label keeps 4.5:1), and a 1px press. Sizes follow the GrowAI
// kit in the tool (28 · 32 · 40 · 48, icon buttons 36); `lg`, `icon` and the `sm` label read size
// tokens so paper keeps its 44, 40 and 13px (the tool's small button reads 14, as the kit's).
const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer rounded-md items-center transition-[background-color,border-color,box-shadow,translate] duration-150 active:translate-y-(--control-press) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring justify-center gap-2.5 border text-sm font-medium whitespace-nowrap select-none disabled:pointer-events-none disabled:opacity-45 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "border-control-primary-edge bg-primary bg-(image:--control-sheen) text-primary-foreground shadow-control-primary hover:border-transparent hover:bg-primary-hover active:shadow-none",
        outline:
          "border-edge bg-control text-foreground shadow-control hover:bg-accent active:shadow-none",
        brand:
          "border-brand-action bg-brand-action bg-(image:--brand-action-sheen) text-brand-action-foreground shadow-control-primary hover:border-brand-action-hover hover:bg-brand-action-hover active:shadow-none",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground shadow-control hover:bg-accent active:shadow-none",
        destructive:
          "border-destructive bg-destructive text-destructive-foreground hover:border-destructive-hover hover:bg-destructive-hover",
        ghost:
          "border-transparent bg-transparent text-foreground hover:bg-accent",
        link: "h-auto border-transparent bg-transparent p-0 text-foreground underline hover:decoration-2",
      },
      size: {
        default: "h-10 px-4",
        xs: "h-7 gap-1.5 px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-2 px-3 text-[length:var(--size-button-sm-font)]",
        lg: "h-(--size-button-lg) px-5 text-[length:var(--text-field)]",
        display:
          // Marketing CTAs only (hero, footer): the one button that speaks in Fraunces.
          "h-11 px-5 font-display text-[length:var(--text-cta)] leading-[1.2] font-normal",
        icon: "size-(--size-button-icon)",
        "icon-xs": "size-7 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-(--size-button-lg)",
      },
    },
    compoundVariants: [
      { variant: "link", className: "h-auto px-0" },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
