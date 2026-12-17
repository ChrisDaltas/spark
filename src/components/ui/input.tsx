import * as React from "react"
import { cn } from "cn"

// A field: 1px input edge on the field fill (the page color on paper, white in the tool), and a
// 2px focus edge in --ring (ink on paper, orange in the tool). No glow, and the text stays ink.
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-10 w-full min-w-0 rounded-md border border-input bg-field-fill px-3 text-[length:var(--text-field)] text-foreground selection:bg-brand selection:text-brand-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-placeholder disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-45",
        "focus-visible:border-ring focus-visible:outline-1 focus-visible:outline-offset-0 focus-visible:outline-ring",
        "aria-invalid:border-destructive aria-invalid:outline-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Input }
