import * as React from "react"
import { cn } from "cn"

// Paper fill, 1px control border, ink edge on focus. No glow.
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-10 w-full min-w-0 rounded-md border border-input bg-background px-3 text-[length:var(--text-field)] text-foreground selection:bg-brand selection:text-brand-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-subtle-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-45",
        "focus-visible:border-foreground focus-visible:outline-1 focus-visible:outline-offset-0 focus-visible:outline-foreground",
        "aria-invalid:border-destructive aria-invalid:outline-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Input }
