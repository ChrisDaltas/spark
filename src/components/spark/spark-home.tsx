"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowUp, Link2, Paperclip } from "lucide-react"
import { ExampleCard } from "@/components/spark/example-card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { exampleCategories, examples } from "@/lib/spark-examples"

/**
 * The composer on the Spark home. Two ways to bring data, both honest about their state:
 * a link (a concept, not wired up) and your own files (needs a free account, because they are saved).
 */
export function HomeComposer() {
  const [value, setValue] = React.useState("")
  const [notice, setNotice] = React.useState(false)
  return (
    <div className="grid gap-3">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (value.trim()) setNotice(true)
        }}
        className="border border-foreground bg-card focus-within:shadow-featured"
      >
        <label htmlFor="spark-composer" className="sr-only">
          What do you want Graphon to remember?
        </label>
        <textarea
          id="spark-composer"
          rows={2}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              if (value.trim()) setNotice(true)
            }
          }}
          placeholder="Paste a YouTube channel, a ticker or a website. Or open an example below."
          className="block w-full resize-none bg-transparent px-4 pt-4 pb-2 type-body outline-none placeholder:text-subtle-foreground"
        />
        <div className="flex items-center gap-2 px-3 pb-3">
          <Button asChild variant="ghost" size="sm">
            <Link href="/signup?plan=free">
              <Paperclip strokeWidth={1.5} /> Add your files
            </Link>
          </Button>
          <span className="inline-flex items-center gap-2 px-1 label-mono">
            <Link2 className="size-3.5" strokeWidth={1.5} /> or paste a link
          </span>
          <Button type="submit" size="icon-sm" className="ml-auto" aria-label="Build a dataset from this link">
            <ArrowUp strokeWidth={1.5} />
          </Button>
        </div>
      </form>
      {notice && (
        <Alert variant="info">
          <AlertTitle>Building from a link is a concept</AlertTitle>
          <AlertDescription>
            <p>
              It isn&apos;t wired up in this demo. Open an example below to see a real answer, with its sources.
            </p>
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}

/** The community gallery: filter by field, open any example without an account. */
export function ExampleGallery() {
  const [category, setCategory] = React.useState("All")
  const shown = category === "All" ? examples : examples.filter((e) => e.category === category)
  return (
    <section aria-labelledby="community-title">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <div>
          <h2 id="community-title" className="type-heading-lg">
            From the community
          </h2>
          <p className="mt-1 type-body-sm text-muted-foreground">
            Open one and ask it something. No account needed.
          </p>
        </div>
      </div>
      <Tabs value={category} onValueChange={setCategory} className="mt-6">
        <TabsList className="overflow-x-auto">
          {["All", ...exampleCategories].map((c) => (
            <TabsTrigger key={c} value={c}>
              {c}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((e) => (
          <ExampleCard key={e.slug} example={e} />
        ))}
      </div>
    </section>
  )
}
