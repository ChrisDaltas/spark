import Link from "next/link"

const SITE = "https://graphon.ai"

type FootLink = { label: string; href: string }

// graphon.ai's four columns, plus the Pricing link the live footer is missing.
const columns: { key: string; links: FootLink[] }[] = [
  {
    key: "Company",
    links: [
      { label: "About", href: `${SITE}/about` },
      { label: "Careers", href: "https://jobs.graphon.ai" },
      { label: "Book a Demo", href: `${SITE}/trial-request` },
    ],
  },
  {
    key: "Resources",
    links: [
      { label: "Pricing", href: "/pricing" },
      { label: "Research", href: `${SITE}/blog` },
      { label: "Developer Docs", href: "https://docs.graphon.ai/" },
    ],
  },
  {
    key: "Legal",
    links: [
      { label: "Terms of Service", href: "https://app.graphon.ai/terms-of-service" },
      { label: "Privacy Policy", href: "https://app.graphon.ai/privacy-policy" },
    ],
  },
  {
    key: "Connect",
    links: [
      { label: "LinkedIn", href: "https://linkedin.com/company/graphon-ai" },
      { label: "X", href: "https://x.com/graphonai" },
    ],
  },
]

/** Marketing footer: mono link columns, the site's closing line, and the concept label. */
export function SiteFooter() {
  return (
    <footer className="border-t border-foreground">
      <div className="wrap grid grid-cols-2 gap-x-8 gap-y-10 pt-12 pb-14 md:grid-cols-4">
        {columns.map((col) => (
          <div key={col.key}>
            <p className="key-mono opacity-60">{col.key}</p>
            <ul className="mt-4 grid gap-2.5 font-mono text-[13px] tracking-mono">
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.href.startsWith("/") ? (
                    <Link href={l.href} className="underline-offset-[3px] hover:underline">
                      {l.label}
                    </Link>
                  ) : (
                    <a href={l.href} target="_blank" rel="noreferrer" className="underline-offset-[3px] hover:underline">
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6 font-mono text-[13px] tracking-mono">
          <span>graphon · persistent intelligence</span>
          <span className="text-muted-foreground">nothing here is ever lost (except our keys)</span>
          <span className="text-muted-foreground">Concept by Chris Daltas. Not an official Graphon page.</span>
        </div>
      </div>
    </footer>
  )
}
