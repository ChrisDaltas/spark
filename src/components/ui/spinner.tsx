import { LoaderCircle } from "lucide-react"
import { cn } from "cn"

/**
 * A small busy mark for controls: inside a button that is working ("Connecting…"), or beside a
 * line that is loading. 16px, `currentColor`. Whole-page waits use the Spark mark instead
 * (`SparkMark thinking`). It stops turning for people who ask for reduced motion.
 */
function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <LoaderCircle
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      className={cn("size-4 shrink-0 animate-spin motion-reduce:animate-none", className)}
      {...props}
    />
  )
}

export { Spinner }
