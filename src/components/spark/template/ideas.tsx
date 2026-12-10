"use client"

import Link from "next/link"
import { Check } from "lucide-react"
import { TemplateIcon } from "@/components/spark/template/tiles"
import { Button } from "@/components/ui/button"
import { IconTile } from "@/components/ui/icon-tile"
import { useTemplateStore } from "@/lib/template-store"
import { templateGroups, templatesIn } from "@/lib/templates"

/**
 * The ideas under the home's prompt box (decided Dec 10, 2026; replaces the row of sample
 * prompts). Four groups that mirror what you can connect above the box: Media, Health, Smart
 * home, Money. Each pill is a template, a finished dashboard on sample data you can open, read
 * and then make yours. A template you already made yours wears a check.
 */
export function TemplateIdeas() {
  const store = useTemplateStore()
  return (
    <section aria-labelledby="ideas-title" className="@container grid grid-cols-1 gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="ideas-title" className="type-key">
          Start from a template
        </h2>
        <p className="type-label">Built on sample data. Open one, then swap in yours.</p>
      </div>
      <div className="grid grid-cols-1 gap-x-8 gap-y-6 @xl:grid-cols-2">
        {templateGroups.map((g) => (
          <div key={g.id} className="grid min-w-0 grid-cols-1 content-start gap-2.5">
            <h3 className="flex items-center gap-2 type-body-sm font-medium">
              <IconTile hue={g.hue} size="sm">
                <TemplateIcon name={g.icon} />
              </IconTile>
              {g.name}
            </h3>
            <ul aria-label={`${g.name} templates`} className="flex flex-wrap gap-2">
              {templatesIn(g.id).map((t) => (
                <li key={t.id} className="max-w-full">
                  <Button asChild variant="outline" size="sm" className="max-w-full rounded-full">
                    <Link href={`/spark/templates/${t.id}`}>
                      <span className="truncate">{t.title}</span>
                      {store?.mine[t.id] && <Check aria-label="Made yours" />}
                    </Link>
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
