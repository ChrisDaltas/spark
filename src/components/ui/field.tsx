import { CircleAlert } from "lucide-react"
import { cn } from "cn"

/**
 * One form field: the label above, the control, then one line under it. The line is help text
 * (muted) or, when the value is wrong, the error: ink text behind a red icon (text is never
 * colored). Pass `aria-invalid` to the control itself; it draws the red edge.
 */
function Field({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="field" className={cn("grid content-start gap-1.5", className)} {...props} />
}

function FieldHelp({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="field-help" className={cn("type-caption text-muted-foreground", className)} {...props} />
}

function FieldError({ className, children, ...props }: React.ComponentProps<"p">) {
  return (
    <p data-slot="field-error" role="alert" className={cn("flex items-center gap-1.5 type-caption text-foreground", className)} {...props}>
      <CircleAlert aria-hidden className="size-3.5 shrink-0 text-destructive" />
      {children}
    </p>
  )
}

export { Field, FieldError, FieldHelp }
