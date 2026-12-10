"use client"

import * as React from "react"
import { OptionCard, OptionChip, OptionGroup } from "@/components/ui/option"

/** Options on the tool surface, over the sign-up glow, in light and dark (the attributes scope the tokens). */
export function OptionDemo() {
  const [chips, setChips] = React.useState(["finance"])
  const [cards, setCards] = React.useState(["ask"])
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {(["light", "dark"] as const).map((theme) => (
        <div
          key={theme}
          data-surface="tool"
          data-theme={theme === "dark" ? "dark" : undefined}
          className="glow grid content-start gap-5 rounded-lg border bg-background p-6 pb-16 text-foreground"
        >
          <p className="type-label">{theme === "dark" ? "Dark" : "Light"} · tool surface · .glow</p>
          <OptionGroup value={chips} onValueChange={setChips} aria-label={`Fields, ${theme}`} className="flex flex-wrap gap-2">
            <OptionChip value="operations">Operations</OptionChip>
            <OptionChip value="finance">Finance and investing</OptionChip>
            <OptionChip value="research">Research</OptionChip>
          </OptionGroup>
          <OptionGroup value={cards} onValueChange={setCards} aria-label={`Uses, ${theme}`} className="grid gap-2">
            <OptionCard value="ask" title="Ask questions across my files" description="One answer from video, PDFs and spreadsheets, with sources." />
            <OptionCard value="team" title="Share a workspace with my team" description="Everyone asks the same files, with roles." />
          </OptionGroup>
        </div>
      ))}
    </div>
  )
}
