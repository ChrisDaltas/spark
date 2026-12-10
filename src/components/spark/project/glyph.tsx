"use client"

import * as React from "react"
import { Apple, Bike, Brain, Coffee, Droplet, Dumbbell, Flame, Footprints, Heart, Layers, Leaf, Moon, Mountain, Scale, Star, Sun, Target, Trophy, Utensils, Zap } from "lucide-react"
import { cn } from "cn"
import { sourceHues, sourceIcons } from "@/components/spark/connect-sources"
import { IconTile, hueText, type Hue } from "@/components/ui/icon-tile"
import type { Project } from "@/lib/projects"
import { getSource } from "@/lib/workspace"

type Icon = React.ComponentType<{ className?: string }>

/** The icons a project can wear, by the name stored on it. */
export const projectIcons: Record<string, Icon> = {
  layers: Layers,
  heart: Heart,
  flame: Flame,
  moon: Moon,
  droplet: Droplet,
  footprints: Footprints,
  dumbbell: Dumbbell,
  bike: Bike,
  mountain: Mountain,
  utensils: Utensils,
  apple: Apple,
  coffee: Coffee,
  leaf: Leaf,
  sun: Sun,
  zap: Zap,
  brain: Brain,
  scale: Scale,
  target: Target,
  trophy: Trophy,
  star: Star,
}

export const projectHues: Hue[] = ["red", "orange", "yellow", "green", "cyan", "blue", "violet", "pink"]

export const projectEmoji = ["❤️", "🏃", "🚴", "🏋️", "🧘", "🥗", "🍎", "💧", "😴", "🔥", "⚡", "🌙", "☀️", "🌱", "🏔️", "🎯", "🏆", "⭐", "🧠", "🫀", "👟", "⌚", "🥑", "☕"]

const box = {
  sm: "size-6 rounded-sm",
  default: "size-8 rounded-md",
  lg: "size-10 rounded-md",
}
const emojiSize = { sm: "text-sm", default: "text-base", lg: "text-[length:var(--text-cta)]" }

/**
 * A project's icon (decided Dec 10, 2026): its source's own, until the person picks another icon
 * with a hue, an emoji, or a picture of their own. Always a tile of the same size, so a list of
 * projects lines up whatever each one wears. Decorative: the name sits beside it.
 */
export function ProjectGlyph({ project, size = "default", className }: { project: Pick<Project, "icon" | "sources" | "kind">; size?: keyof typeof box; className?: string }) {
  const icon = project.icon
  if (icon.type === "emoji")
    return (
      <span aria-hidden className={cn("inline-flex shrink-0 items-center justify-center bg-muted leading-none", box[size], emojiSize[size], className)}>
        {icon.char}
      </span>
    )
  if (icon.type === "image")
    return <span aria-hidden className={cn("inline-block shrink-0 border bg-muted bg-cover bg-center", box[size], className)} style={{ backgroundImage: `url(${icon.src})` }} />
  if (icon.type === "icon") {
    const Glyph = projectIcons[icon.name] ?? Layers
    return (
      <IconTile hue={icon.hue} size={size} className={className}>
        <Glyph />
      </IconTile>
    )
  }
  const source = project.kind === "source" ? getSource(project.sources[0]) : undefined
  if (!source)
    return (
      <IconTile hue="blue" size={size} className={className}>
        <Layers />
      </IconTile>
    )
  const Glyph = sourceIcons[source.kind]
  return (
    <IconTile hue={sourceHues[source.kind]} size={size} className={className}>
      <Glyph />
    </IconTile>
  )
}

/** The same icon with no tile, 16px: for the left menu, where every row leads with a bare icon. */
export function ProjectMark({ project, className }: { project: Pick<Project, "icon" | "sources" | "kind">; className?: string }) {
  const icon = project.icon
  if (icon.type === "emoji")
    return (
      <span aria-hidden className={cn("inline-flex size-4 shrink-0 items-center justify-center text-sm leading-none", className)}>
        {icon.char}
      </span>
    )
  if (icon.type === "image") return <span aria-hidden className={cn("inline-block size-4 shrink-0 rounded-xs bg-muted bg-cover bg-center", className)} style={{ backgroundImage: `url(${icon.src})` }} />
  if (icon.type === "icon") {
    const Glyph = projectIcons[icon.name] ?? Layers
    return <Glyph className={cn("size-4 shrink-0", hueText[icon.hue], className)} />
  }
  const source = project.kind === "source" ? getSource(project.sources[0]) : undefined
  if (!source) return <Layers className={cn("size-4 shrink-0", hueText.blue, className)} />
  const Glyph = sourceIcons[source.kind]
  return <Glyph className={cn("size-4 shrink-0", className)} />
}
