"use client"

import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { TemplateIcon } from "@/components/spark/template/tiles"
import { IconTile } from "@/components/ui/icon-tile"
import { useTemplateStore } from "@/lib/template-store"
import { templateGroups, templatesIn } from "@/lib/templates"

/**
 * The ideas under the home's prompt box (decided Dec 10, 2026; replaces the row of sample
 * prompts). Four groups that mirror what you can connect above the box: Media, Health, Smart
 * home, Money. Each row is a template, a finished dashboard on sample data you can open, read
 * and then make yours. A template you already made yours wears a check. Each group is a card in
 * the GrowAI kit's "Get started" style: a tinted icon tile, the group's name and line, its templates as rows.
 */
export function TemplateIdeas() {
  const store = useTemplateStore()
  return (
    <section aria-labelledby="ideas-title" className="@container grid grid-cols-1 gap-4">
      <div className="grid gap-1">
        <h2 id="ideas-title" className="type-heading-md">
          Start from a template
        </h2>
        <p className="type-body-sm text-muted-foreground">Built on sample data. Open one, then swap in yours.</p>
      </div>
      {/* The kit's "Get started" cards: a 12px bordered card per group, its tinted icon tile on top. */}
      <div className="grid grid-cols-1 gap-3 @xl:grid-cols-2">
        {templateGroups.map((g) => (
          <div key={g.id} className="grid min-w-0 grid-cols-1 content-start gap-4 rounded-lg border bg-card p-4">
            <div className="flex items-center gap-3">
              <IconTile hue={g.hue} size="lg">
                <TemplateIcon name={g.icon} />
              </IconTile>
              <span className="grid min-w-0">
                <h3 className="truncate type-heading-sm">{g.name}</h3>
                <span className="truncate type-label">{g.line}</span>
              </span>
            </div>
            {/* Each template is a quiet row, not a button: the card is the container, so nothing nests a second raised box. */}
            <ul aria-label={`${g.name} templates`} className="-mx-2 grid gap-0.5">
              {templatesIn(g.id).map((t) => (
                <li key={t.id}>
                  <Link
                    href={`/spark/templates/${t.id}`}
                    className="group/t flex min-h-9 items-center gap-2 rounded-md px-2 py-1.5 type-body-sm transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <span className="min-w-0 flex-1 truncate">{t.title}</span>
                    {store?.mine[t.id] && <Check aria-label="Made yours" className="size-4 shrink-0 text-success" />}
                    <ArrowRight aria-hidden className="size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover/t:opacity-100 group-focus-visible/t:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

