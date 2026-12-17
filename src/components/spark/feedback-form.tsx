"use client"

import * as React from "react"
import Link from "next/link"
import { Check } from "lucide-react"
import { useDemo } from "@/components/spark/demo-provider"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Segmented, SegmentedItem } from "@/components/ui/segmented"
import { Textarea } from "@/components/ui/textarea"

/** Where every email's "Give feedback" lands: one rating, one line, done. Nothing is sent in the concept. */
export function FeedbackForm() {
  const [sent, setSent] = React.useState(false)
  const [rating, setRating] = React.useState("")
  // A visitor's one orange button is "Sign up free" in the top bar, so theirs is ink.
  const visitor = useDemo().preset.mode === "anonymous"

  if (sent)
    return (
      <div className="grid justify-items-start gap-3">
        <p className="flex items-center gap-2 type-body-sm font-medium">
          <span aria-hidden className="inline-flex size-6 items-center justify-center rounded-full bg-success text-primary-foreground">
            <Check className="size-3.5" strokeWidth={2.5} />
          </span>
          Sent
        </p>
        <h1 className="type-heading-lg">Thank you. We read every one.</h1>
        <p className="type-body-sm text-muted-foreground">
          If you left a question, a person on the team will reply by email within two working days.
        </p>
        <Button asChild variant="outline" className="mt-2">
          <Link href="/spark">Back to Spark</Link>
        </Button>
      </div>
    )

  return (
    <form
      className="grid gap-6"
      onSubmit={(e) => {
        e.preventDefault()
        setSent(true)
      }}
    >
      <div className="grid gap-1">
        <h1 className="type-heading-lg">How is Spark so far?</h1>
        <p className="type-body-sm text-muted-foreground">Two questions, under a minute. It goes straight to the people building it.</p>
      </div>
      <div className="grid gap-2">
        <Label>So far, Spark is</Label>
        <Segmented aria-label="Rating" value={rating} onValueChange={setRating} className="flex w-full sm:w-fit">
          {["Not useful yet", "Getting there", "Already useful"].map((r) => (
            <SegmentedItem key={r} value={r} className="flex-1 justify-center px-2 whitespace-nowrap sm:px-4.5">
              {r}
            </SegmentedItem>
          ))}
        </Segmented>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="note">One thing that would make it better</Label>
        <Textarea id="note" rows={4} placeholder="What were you trying to do? What got in the way?" />
      </div>
      <div className="flex flex-wrap items-center gap-4 border-t pt-5">
        <Button type="submit" variant={visitor ? "default" : "brand"} disabled={!rating}>
          Send feedback
        </Button>
        <span className="type-label">Concept: nothing is sent.</span>
      </div>
    </form>
  )
}
