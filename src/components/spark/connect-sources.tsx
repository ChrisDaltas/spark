"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "cn"
import { Activity, Bike, Check, CircleDot, Ellipsis, GlassWater, Images, Mail, Salad, Sheet, Watch } from "lucide-react"
import { SourceDialog } from "@/components/spark/source-dialog"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { hueText, type Hue } from "@/components/ui/icon-tile"
import { useConnected } from "@/lib/connected"
import { connectLabel, isReady, sources, type Source, type SourceKind } from "@/lib/workspace"

/** Each kind of source has a color of its own, so you can find yours at a glance. */
export const sourceHues: Record<SourceKind, Hue> = {
  photos: "pink",
  health: "red",
  watch: "blue",
  ring: "violet",
  water: "cyan",
  food: "green",
  rides: "orange",
  mail: "violet",
  sheets: "green",
}

const glyphs: Record<SourceKind, React.ComponentType<{ className?: string }>> = {
  photos: Images,
  health: Activity,
  watch: Watch,
  ring: CircleDot,
  water: GlassWater,
  food: Salad,
  rides: Bike,
  mail: Mail,
  sheets: Sheet,
}

const inHue = (kind: SourceKind) => {
  const Glyph = glyphs[kind]
  const Tinted = ({ className }: { className?: string }) => <Glyph className={cn(hueText[sourceHues[kind]], className)} />
  Tinted.displayName = `SourceIcon(${kind})`
  return Tinted
}

/** A source's icon, in its hue. No borrowed logos: a generic icon for the kind of data. */
export const sourceIcons: Record<SourceKind, React.ComponentType<{ className?: string }>> = {
  photos: inHue("photos"),
  health: inHue("health"),
  watch: inHue("watch"),
  ring: inHue("ring"),
  water: inHue("water"),
  food: inHue("food"),
  rides: inHue("rides"),
  mail: inHue("mail"),
  sheets: inHue("sheets"),
}

/** The buttons shown before More. The rest, the single-purpose devices and apps included, sit under it. */
const UP_FRONT = ["photos", "health", "garmin", "strava"]

/**
 * The row over the home's prompt box: personal sources by name, one click to connect each
 * (decided Dec 9, 2026; replaces the kinds-of-data buttons, which hid the sources in menus).
 * A source is the thing in your life (Photo Library, Health); which device or service it comes
 * from is picked in the dialog. The first four are buttons, the rest sit under More. A connected
 * source wears a check and opens its own page.
 */
export function ConnectSources({ className }: { className?: string }) {
  const connected = useConnected() ?? []
  const [source, setSource] = React.useState<Source | null>(null)
  const isOn = (s: Source) => connected.some((c) => c.id === s.id)
  return (
    <>
      {/* On phones the row scrolls sideways, edge to edge, instead of wrapping. */}
      <div role="group" aria-label="Connect your data" className={cn("-mx-5 -my-1 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:mx-0 sm:my-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:py-0", className)}>
        {sources.filter((s) => UP_FRONT.includes(s.id)).map((s) => {
          const Icon = sourceIcons[s.kind]
          return isOn(s) ? (
            <Button key={s.id} asChild variant="outline" size="sm" className="shrink-0">
              <Link href={`/spark/my/${s.id}`} aria-label={`${s.name}, connected`}>
                <Icon />
                {s.name}
                <Check />
              </Link>
            </Button>
          ) : (
            <Button key={s.id} variant="outline" size="sm" aria-label={connectLabel(s)} className="shrink-0" onClick={() => setSource(s)}>
              <Icon />
              {s.name}
            </Button>
          )
        })}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="shrink-0 data-[state=open]:bg-accent">
              <Ellipsis />
              More
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-55">
            <DropdownMenuLabel className="type-key">Connect your data</DropdownMenuLabel>
            {sources.filter((s) => !UP_FRONT.includes(s.id)).map((s) => {
              const Icon = sourceIcons[s.kind]
              return isOn(s) ? (
                <DropdownMenuItem key={s.id} asChild>
                  <Link href={`/spark/my/${s.id}`}>
                    <Icon />
                    <span className="flex-1">{s.name}</span>
                    <Check />
                  </Link>
                </DropdownMenuItem>
              ) : (
                <DropdownMenuItem key={s.id} disabled={!isReady(s)} onSelect={() => setSource(s)}>
                  <Icon />
                  <span className="flex-1">{s.name}</span>
                  {!isReady(s) && <span className="type-label">Soon</span>}
                </DropdownMenuItem>
              )
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <SourceDialog source={source} onClose={() => setSource(null)} />
    </>
  )
}
