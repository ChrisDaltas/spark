import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content rounded-md min-h-24 w-full border border-input bg-field-fill px-3 py-2.5 text-[length:var(--text-field)] leading-[1.55] text-foreground placeholder:text-placeholder disabled:cursor-not-allowed disabled:opacity-45",
        "focus-visible:border-ring focus-visible:outline-1 focus-visible:outline-offset-0 focus-visible:outline-ring",
        "aria-invalid:border-destructive aria-invalid:outline-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
