import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

// Alert: a boxed callout. Paper: the page ground, an ink edge and a 4px bar on the left in the status
// color. Tool: the GrowAI kit's soft box (12px, a hairline, the muted ground; the brand one on the soft
// orange) with no bar; status rides on the leading icon, or on a dot where the bar was when there is no
// icon (see globals.css). The bar's width and the grounds are tokens, so paper is unchanged.
const alertVariants = cva(
  "relative grid w-full shrink-0 rounded-lg grid-cols-[0_1fr] items-start gap-y-1 border border-callout-edge bg-callout py-3.5 pr-4 pl-5 text-sm text-foreground before:absolute before:inset-y-0 before:left-0 before:w-(--size-callout-stripe) before:rounded-l-[inherit] before:content-[''] has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] has-[>svg]:gap-x-3 [&>svg]:size-4 [&>svg]:translate-y-0.5",
  {
    variants: {
      variant: {
        default: "before:bg-foreground",
        info: "before:bg-info [&>svg]:text-info",
        success: "before:bg-success [&>svg]:text-success",
        warning: "before:bg-warning [&>svg]:text-warning",
        destructive: "before:bg-destructive [&>svg]:text-destructive",
        brand: "bg-callout-brand before:bg-brand",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn("col-start-2 type-heading-sm", className)}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "col-start-2 grid justify-items-start gap-1 type-body-sm text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function AlertActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-actions"
      className={cn("col-start-2 mt-2 flex flex-wrap items-center gap-x-4 gap-y-2", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertActions }
