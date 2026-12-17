"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { X } from "lucide-react"
import { cn } from "cn"

// Page banner: a full-width strip under the app bar. One line on wide screens, the action
// wraps under the text on phones. On paper the same 4px status bar on the left as the boxed Alert;
// the tool has no bar (--size-callout-stripe is 0) and the caller's status icon carries the status.
// The ground is the page on paper and the white canvas in the tool, text stays ink.
const bannerVariants = cva(
  "relative border-b border-edge bg-banner before:absolute before:inset-y-0 before:left-0 before:w-(--size-callout-stripe) before:content-['']",
  {
    variants: {
      variant: {
        default: "before:bg-foreground",
        info: "before:bg-info",
        warning: "before:bg-warning",
        destructive: "before:bg-destructive",
        brand: "before:bg-brand",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

function Banner({
  className,
  variant,
  dismissible,
  onDismiss,
  children,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof bannerVariants> & {
    /** Shows a close button. Leave it off for banners that must stay (80% and 100%). */
    dismissible?: boolean
    /** Controlled close. Without it the banner just hides itself. */
    onDismiss?: () => void
  }) {
  const [hidden, setHidden] = React.useState(false)
  if (hidden) return null
  const closable = dismissible || !!onDismiss
  return (
    <div
      data-slot="banner"
      role={variant === "destructive" || variant === "warning" ? "alert" : "status"}
      className={cn(bannerVariants({ variant }), className)}
      {...props}
    >
      <div className="flex items-start gap-3 py-2.5 pr-2 pl-5 sm:items-center sm:pr-5 sm:pl-6 lg:pr-6">
        {/* On phones the message wraps: the status icon pins to the first line and the text and the
            wrapped action share one column beside it. */}
        <div className="relative flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2 max-sm:has-[>svg]:pl-8 max-sm:[&>svg]:absolute max-sm:[&>svg]:top-0.5 max-sm:[&>svg]:left-0">{children}</div>
        {closable && (
          <button
            type="button"
            onClick={() => (onDismiss ? onDismiss() : setHidden(true))}
            aria-label="Dismiss"
            className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <X className="size-4" />
          </button>
        )}
      </div>
    </div>
  )
}

/** The sentence: a short title in ink, then what happens next in muted text. */
function BannerText({ title, children, className }: { title: React.ReactNode; children?: React.ReactNode; className?: string }) {
  return (
    <p className={cn("min-w-0 flex-1 basis-80 type-body-sm text-muted-foreground", className)}>
      <span className="font-medium text-foreground">{title}</span> {children}
    </p>
  )
}

function BannerActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="banner-actions" className={cn("flex shrink-0 items-center gap-3", className)} {...props} />
}

export { Banner, BannerText, BannerActions }
