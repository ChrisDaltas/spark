"use client"

import { TemplateIdeas } from "@/components/spark/template/ideas"
import { TemplateTile } from "@/components/spark/template/tiles"
import { getTemplate, type Tile } from "@/lib/templates"
import { SparkWidgets } from "@/spark-widgets/provider"

/** One of each template tile, taken from real templates: a stat, a "Spark noticed", bars, events and photos. */
const pick = (id: string, kind: Tile["kind"], size?: string) => getTemplate(id)?.tiles.find((t) => t.kind === kind && (!size || ("size" in t && t.size === size)))
const SHOWN = [pick("front-door", "stat"), pick("front-door", "finding"), pick("front-door", "bars"), pick("credit", "list"), pick("front-door", "list", "large"), pick("all-four", "photos")].filter((t) => t !== undefined)

export function TemplateTileSpecimens() {
  return (
    <SparkWidgets fallback={<div className="h-50" />}>
      <div className="widget-shelf">
        <div className="widget-grid">
          {SHOWN.map((tile, i) => (
            <TemplateTile key={i} tile={tile} index={i} />
          ))}
        </div>
      </div>
    </SparkWidgets>
  )
}

/** The home's template ideas, as they sit under the prompt box. */
export function TemplateIdeasSpecimen() {
  return <TemplateIdeas />
}
