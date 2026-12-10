// Spark Widgets, as Spark shows them (Dec 10, 2026). The kit's 42 shelves were made for control
// rooms and admin tools; Spark is a consumer product, so the shelves are regrouped by what feeds
// them: the thing in your life you connect (your health data, your home, your car), named for the
// thing and not the vendor. Personal groups come first; the business shelves sit under "Work",
// fed by spreadsheets. Every widget shows sample numbers until its source is connected.
// Concept: which services can feed a widget is a question for engineering (see /notes).

import type { Hue } from "@/components/ui/icon-tile"
import { categories, type Category } from "@/spark-widgets/catalog"

export type WidgetGroup = {
  id: string
  name: string
  /** What you connect to fill these widgets in, as the person would say it. */
  source: string
  /** Where it can come from: picked while connecting. */
  from: string[]
  hue: Hue
  shelves: Category[]
}

const shelf = (slug: string) => {
  const c = categories.find((x) => x.slug === slug)
  if (!c) throw new Error(`No widget shelf "${slug}"`)
  return c
}

const groupsSpec: [Omit<WidgetGroup, "shelves">, string[]][] = [
  [{ id: "health", name: "Health and fitness", source: "Health", from: ["Apple Health", "Google Health", "Samsung Health", "a watch or ring"], hue: "red" }, ["fitness", "healthcare"]],
  [{ id: "home", name: "Home", source: "Smart home", from: ["Apple Home", "Google Home", "SmartThings", "Alexa"], hue: "yellow" }, ["smart-home"]],
  [{ id: "car", name: "Car", source: "Car", from: ["Tesla", "Rivian", "Android Auto", "your charger's app"], hue: "orange" }, ["in-car", "ev-charging"]],
  [{ id: "weather", name: "Weather", source: "Your location", from: ["This device"], hue: "blue" }, ["weather"]],
  [{ id: "travel", name: "Travel", source: "Email", from: ["Gmail", "Outlook", "iCloud Mail"], hue: "violet" }, ["travel"]],
  [{ id: "money", name: "Money", source: "Spreadsheets", from: ["Google Sheets", "Excel", "Numbers"], hue: "green" }, ["finance"]],
]

const claimed = new Set(groupsSpec.flatMap(([, s]) => s))

/** Spark's groups, personal first, then every business shelf under Work. */
export const widgetGroups: WidgetGroup[] = [
  ...groupsSpec.map(([g, slugs]) => ({ ...g, shelves: slugs.map(shelf) })),
  {
    id: "work",
    name: "Work",
    source: "Spreadsheets",
    from: ["Google Sheets", "Excel", "Numbers", "a database"],
    hue: "green",
    shelves: categories.filter((c) => !claimed.has(c.slug)),
  },
]

export const widgetCount = (g: WidgetGroup) => g.shelves.reduce((n, c) => n + c.entries.length, 0)
export const totalWidgets = categories.reduce((n, c) => n + c.entries.length, 0)
