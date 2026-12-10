"use client"

import * as React from "react"
import Image from "next/image"
import {
  Activity,
  Backpack,
  BellRing,
  CakeSlice,
  CalendarDays,
  Cctv,
  Check,
  CircleDot,
  Droplet,
  Eye,
  Flame,
  Gauge,
  GlassWater,
  House,
  Images,
  ListFilter,
  Moon,
  Receipt,
  Salad,
  Search,
  Smile,
  Sparkles,
  Sun,
  Target,
  Thermometer,
  Users,
  Utensils,
  Wallet,
  Watch,
  Zap,
} from "lucide-react"
import { cn } from "cn"
import { DashboardWidget } from "@/components/spark/project/widgets"
import { hueSolid, type Hue } from "@/components/ui/icon-tile"
import type { Tile } from "@/lib/templates"
import { Widget, WidgetHeader } from "@/spark-widgets/motion/widget"

// A template's own tiles (decided Dec 10, 2026). They sit in the same shell and on the same grid
// as Spark Widgets, so a template's dashboard reads as one set: library widgets, project widgets
// and these, which show what no widget in the library does yet (a set of photos, a ranked list of
// reasons, a week of events).

type Icon = React.ComponentType<{ className?: string }>

/** Icons by the name a template stores. Generic for the kind of thing: no borrowed logos. */
export const templateIcons: Record<string, Icon> = {
  activity: Activity,
  backpack: Backpack,
  cake: CakeSlice,
  calendar: CalendarDays,
  cctv: Cctv,
  check: Check,
  doorbell: BellRing,
  droplet: Droplet,
  eye: Eye,
  filter: ListFilter,
  flame: Flame,
  food: Salad,
  gauge: Gauge,
  house: House,
  images: Images,
  moon: Moon,
  receipt: Receipt,
  ring: CircleDot,
  search: Search,
  smile: Smile,
  sun: Sun,
  target: Target,
  thermometer: Thermometer,
  users: Users,
  utensils: Utensils,
  wallet: Wallet,
  watch: Watch,
  water: GlassWater,
  zap: Zap,
}

export function TemplateIcon({ name, className }: { name: string; className?: string }) {
  const Glyph = templateIcons[name] ?? Sparkles
  return <Glyph className={className} />
}

/** The widget header takes its tint as one of the library's color names; each maps to a Spark hue. */
const tints: Record<Hue, string> = {
  red: "var(--ios-red)",
  orange: "var(--ios-orange)",
  yellow: "var(--ios-yellow)",
  green: "var(--ios-green)",
  cyan: "var(--ios-teal)",
  blue: "var(--ios-blue)",
  violet: "var(--ios-purple)",
  pink: "var(--ios-pink)",
}

type Of<K extends Tile["kind"]> = Extract<Tile, { kind: K }>

/** A sentence Spark found, with what it is based on. */
function Finding({ tile, index }: { tile: Of<"finding">; index: number }) {
  return (
    <Widget size="medium" index={index} label="Spark noticed">
      <WidgetHeader icon={<Sparkles />} tint={tints.cyan} title="Spark noticed" subtitle={`From ${tile.basis}`} />
      <p className="mt-3 line-clamp-5 type-body-sm">{tile.text}</p>
    </Widget>
  )
}

/** One number, or one word, with a line under it. */
function Stat({ tile, index }: { tile: Of<"stat">; index: number }) {
  return (
    <Widget size="small" index={index} label={tile.title}>
      <WidgetHeader icon={<TemplateIcon name={tile.icon} />} tint={tints[tile.hue]} title={tile.title} subtitle={tile.subtitle} />
      <div className="mt-auto grid gap-0.5">
        <p className="flex items-baseline gap-1.5 whitespace-nowrap">
          <span className="type-heading-xl tabular-nums">{tile.value}</span>
          {tile.unit && <span className="type-label">{tile.unit}</span>}
        </p>
        <p className="truncate type-label">{tile.note}</p>
      </div>
    </Widget>
  )
}

/** A ranked breakdown: a name, a bar and its number, longest first as written. */
function Bars({ tile, index }: { tile: Of<"bars">; index: number }) {
  const top = Math.max(...tile.bars.map((b) => b.value)) || 1
  return (
    <Widget size="medium" index={index} label={tile.title}>
      <WidgetHeader icon={<TemplateIcon name={tile.icon} />} tint={tints[tile.hue]} title={tile.title} subtitle={tile.subtitle} />
      <ul className="mt-3 grid min-h-0 flex-1 content-center gap-1.5">
        {tile.bars.map((b) => (
          <li key={b.label} className="flex items-center gap-2.5">
            <span className="w-28 shrink-0 truncate type-label text-foreground">{b.label}</span>
            <span aria-hidden className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-muted">
              <span className={cn("block h-full rounded-full", hueSolid[tile.hue])} style={{ width: `${Math.max(2, (b.value / top) * 100)}%` }} />
            </span>
            <span className="w-11 shrink-0 text-right type-label tabular-nums">{b.say}</span>
          </li>
        ))}
      </ul>
    </Widget>
  )
}

/** Events in order: when, what happened, and one detail. Two lines a row when large, one when wide. */
function Events({ tile, index }: { tile: Of<"list">; index: number }) {
  const large = tile.size === "large"
  return (
    <Widget size={tile.size} index={index} label={tile.title}>
      <WidgetHeader icon={<TemplateIcon name={tile.icon} />} tint={tints[tile.hue]} title={tile.title} subtitle={tile.subtitle} />
      <ul className={cn("mt-3 grid min-h-0 flex-1 overflow-hidden", large ? "content-start gap-2.5" : "content-center gap-2")}>
        {tile.rows.map((r) => (
          <li key={`${r.when}-${r.what}`} className="flex items-baseline gap-3">
            <span className={cn("shrink-0 type-label tabular-nums", large ? "w-14" : "w-8")}>{r.when}</span>
            {large ? (
              <span className="grid min-w-0">
                <span className="truncate type-body-sm font-medium">{r.what}</span>
                <span className="truncate type-label">{r.note}</span>
              </span>
            ) : (
              <>
                <span className="shrink-0 type-body-sm font-medium">{r.what}</span>
                <span className="min-w-0 flex-1 truncate text-right type-label">{r.note}</span>
              </>
            )}
          </li>
        ))}
      </ul>
    </Widget>
  )
}

const columns: Record<number, string> = { 1: "grid-cols-1", 2: "grid-cols-2", 3: "grid-cols-3", 4: "grid-cols-4" }

/** The photos a media template found, each with the reason it is here. */
function Photos({ tile, index }: { tile: Of<"photos">; index: number }) {
  const n = tile.photos.length
  const cols = tile.size === "large" ? 1 : n <= 3 ? n : Math.ceil(n / 2)
  return (
    <Widget size={tile.size} index={index} label={tile.title}>
      <WidgetHeader icon={<Images />} tint={tints.pink} title={tile.title} subtitle={tile.subtitle} />
      <ul className={cn("mt-3 grid min-h-0 flex-1 auto-rows-fr gap-2", columns[cols] ?? columns[4])}>
        {tile.photos.map((p) => (
          <li key={p.src} className="flex min-h-0 min-w-0 flex-col gap-1">
            <span className="relative block min-h-0 flex-1 overflow-hidden rounded-sm bg-muted">
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 280px, 45vw" className="object-cover" />
            </span>
            <span className="truncate type-label">{p.note}</span>
          </li>
        ))}
      </ul>
    </Widget>
  )
}

/** One tile of a template's dashboard: a project or library widget, or one of the template's own. */
export function TemplateTile({ tile, index }: { tile: Tile; index: number }) {
  switch (tile.kind) {
    case "spec":
      return <DashboardWidget spec={tile.spec} index={index} shared={false} />
    case "finding":
      return <Finding tile={tile} index={index} />
    case "stat":
      return <Stat tile={tile} index={index} />
    case "bars":
      return <Bars tile={tile} index={index} />
    case "list":
      return <Events tile={tile} index={index} />
    case "photos":
      return <Photos tile={tile} index={index} />
  }
}
