// The tables of contents for the two reference sections, Brand and Design system. The side nav,
// the overview cards and the Paper file's pages all follow these lists, in this order.
export type DsLink = { href: string; label: string; what: string }

export const dsNav: { title: string; items: DsLink[] }[] = [
  {
    title: "Start",
    items: [{ href: "/design-system", label: "Overview", what: "What the system is, and where everything lives." }],
  },
  {
    title: "Foundations",
    items: [
      { href: "/design-system/color", label: "Colors", what: "Every token in light and dark, with contrast." },
      { href: "/design-system/typography", label: "Typography", what: "One family, ten sizes, two label styles." },
      { href: "/design-system/layout", label: "Space and shape", what: "Spacing, radius, edges, shadows, icons, breakpoints." },
    ],
  },
  {
    title: "Components",
    items: [
      { href: "/design-system/components", label: "All components", what: "The full list, with what each one is for." },
      { href: "/design-system/components/buttons", label: "Buttons", what: "Buttons, toggles, chips, tags, menus." },
      { href: "/design-system/components/forms", label: "Forms", what: "Fields, selects, checks, choices, the prompt box." },
      { href: "/design-system/components/feedback", label: "Feedback", what: "Alerts, banners, toasts, meters, loading, empty." },
      { href: "/design-system/components/surfaces", label: "Surfaces", what: "Cards, dialogs, sheets, tabs, tables, carousels." },
      { href: "/design-system/components/spark", label: "Spark parts", what: "Credit bar, sources, sample cards, citations, plans." },
    ],
  },
  {
    title: "Page templates",
    items: [
      { href: "/design-system/templates/web", label: "Web", what: "Six page layouts at 1440, with their measurements." },
      { href: "/design-system/templates/mobile", label: "Mobile", what: "The same six at 375." },
    ],
  },
  {
    title: "Marketing",
    items: [{ href: "/design-system/paper", label: "Paper surface", what: "The same parts as graphon.ai wears them: pricing, emails." }],
  },
]

/** Brand is its own section, beside the design system: what Spark means, then how it looks. */
export const brandNav: { title: string; items: DsLink[] }[] = [
  {
    title: "Brand",
    items: [
      { href: "/brand", label: "Story", what: "The idea, the story, the name, the voice, and how Spark sits beside Graphon." },
      { href: "/brand/logo", label: "Logo", what: "The mark, the wordmark, clear space, sizes and color." },
      { href: "/brand/in-use", label: "Brand in use", what: "Two films, then the kit: tee, mug, cards, tote, cap, notebook, stickers." },
    ],
  },
]

export const sections = {
  "design-system": { name: "Design system", home: "/design-system", nav: dsNav, other: { href: "/brand", label: "Brand" } },
  brand: { name: "Brand", home: "/brand", nav: brandNav, other: { href: "/design-system", label: "Design system" } },
} as const
export type SectionId = keyof typeof sections
