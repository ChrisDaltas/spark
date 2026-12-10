import fs from "node:fs"
import path from "node:path"
import type { Metadata } from "next"
import Link from "next/link"
import Markdown from "react-markdown"
import rehypeRaw from "rehype-raw"
import remarkGfm from "remark-gfm"
import { ArrowLeft, ArrowRight, PlusIcon } from "lucide-react"
import { CoverFooter, CoverNav } from "@/components/cover/cover-nav"
import { ToolSurface } from "@/components/spark/appearance"
import { Button } from "@/components/ui/button"
import { concept } from "@/lib/concept"

export const metadata: Metadata = {
  title: { absolute: "Product requirements · Spark concept" },
  description: "The full product requirements for Spark: open questions, decisions and why, the interface, the free-to-paid path, and how success is measured.",
}

// The PRD has one source: README.md at the repo root. This page reads it when the site is built.
const readme = fs.readFileSync(path.join(process.cwd(), "README.md"), "utf8")

/** The same ids GitHub gives headings, so the README's own #links work here too. */
const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s/g, "-")

const plain = (node: React.ReactNode): string =>
  typeof node === "string" || typeof node === "number"
    ? String(node)
    : Array.isArray(node)
      ? node.map(plain).join("")
      : node && typeof node === "object" && "props" in node
        ? plain((node as { props: { children?: React.ReactNode } }).props.children)
        : ""

// The page draws its own title and contents, so the README's title, meta table and contents list are left out.
const start = readme.indexOf("Spark lets a person")
const body = readme
  .slice(start === -1 ? 0 : start)
  .replace(/## Contents[\s\S]*?\n---\n/, "")
  .replace(/\n---\n\n\*Spark is a concept\.[\s\S]*$/, "\n")

const sections = [...body.matchAll(/^## (.+)$/gm)].map((m) => ({ title: m[1].replace(/^\d+\.\s*/, ""), id: slug(m[1]) }))

const link = "underline underline-offset-[3px] hover:decoration-2"

export default function PrdPage() {
  return (
    <>
      <ToolSurface />
      <div className="flex min-h-dvh flex-1 flex-col">
        <CoverNav current="/prd" />
        <main className="wrap grid flex-1 gap-x-12 pt-10 pb-24 lg:grid-cols-[220px_minmax(0,1fr)]">
          <nav aria-label="Sections" className="hidden lg:block">
            <div className="sticky top-24 grid gap-4">
              <Link href="/" className="flex items-center gap-1.5 type-ui leading-normal text-muted-foreground hover:text-foreground">
                <ArrowLeft className="size-4 translate-y-px" /> Overview
              </Link>
              <ol className="grid gap-0.5 border-l">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="-ml-px flex gap-2 border-l border-transparent py-1 pl-3 type-body-sm text-muted-foreground hover:border-foreground hover:text-foreground">
                      <span className="w-4 shrink-0 tabular-nums">{i + 1}</span>
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <article className="min-w-0 max-w-[760px]">
            <p className="type-label">Product requirements</p>
            <h1 className="mt-1.5 type-stat leading-[1.08] text-balance">Spark: a self-serve, consumer-facing product built on Graphon&apos;s technology</h1>
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-y py-4 sm:grid-cols-4">
              {[
                ["Made for", concept.madeFor],
                ["By", concept.author],
                ["Date", concept.date],
                ["Status", "Working concept"],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-0.5">
                  <dt className="type-label">{k}</dt>
                  <dd className="type-ui leading-normal font-semibold">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <Markdown
                remarkPlugins={[remarkGfm]}
                // The README is our own file, so the little HTML it uses (<details> for the open questions) is drawn as written.
                rehypePlugins={[rehypeRaw]}
                components={{
                  // An open question: the accordion from the system, as a native <details> so it needs no script.
                  details: ({ children }) => (
                    <details className="group border-b border-t-edge [&:not(details+details)]:mt-6 [&:not(details+details)]:border-t [&>p:first-of-type]:mt-0 [&>p:last-of-type]:pb-6">
                      {children}
                    </details>
                  ),
                  summary: ({ children }) => (
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 type-heading-md hover:underline hover:underline-offset-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground [&::-webkit-details-marker]:hidden [&_strong]:font-semibold">
                      <span>{children}</span>
                      <PlusIcon aria-hidden className="pointer-events-none mt-1 size-4 shrink-0 transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none" />
                    </summary>
                  ),
                  h2: ({ children }) => (
                    <h2 id={slug(plain(children))} className="mt-14 scroll-mt-20 border-t pt-6 type-heading-xl">
                      {children}
                    </h2>
                  ),
                  h3: ({ children }) => (
                    <h3 id={slug(plain(children))} className="mt-9 scroll-mt-20 type-heading-md">
                      {children}
                    </h3>
                  ),
                  p: ({ children }) => <p className="mt-4 type-body">{children}</p>,
                  ul: ({ children }) => <ul className="mt-4 grid list-disc gap-2 pl-5 type-body marker:text-muted-foreground">{children}</ul>,
                  ol: ({ children, start }) => (
                    <ol start={start} className="mt-4 grid list-decimal gap-2 pl-5 type-body marker:text-muted-foreground marker:tabular-nums">
                      {children}
                    </ol>
                  ),
                  li: ({ children }) => <li className="pl-1 [&>p]:mt-0">{children}</li>,
                  strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
                  a: ({ href = "", children }) =>
                    href.startsWith("#") || href.startsWith("/") ? (
                      <a href={href} className={link}>
                        {children}
                      </a>
                    ) : (
                      <a href={href} target="_blank" rel="noreferrer" className={link}>
                        {children}
                      </a>
                    ),
                  // Each section already opens with a rule, so the README's own dividers are dropped.
                  hr: () => null,
                  code: ({ children }) => <code className="rounded-sm bg-muted px-1 py-0.5 text-[0.9em]">{children}</code>,
                  pre: ({ children }) => <pre className="mt-4 overflow-x-auto rounded-md border bg-card p-3 type-body-sm [&_code]:bg-transparent [&_code]:p-0">{children}</pre>,
                  table: ({ children }) => (
                    <div className="mt-5 overflow-x-auto rounded-lg border bg-card">
                      <table className="w-full min-w-[520px] border-collapse text-left type-body-sm">{children}</table>
                    </div>
                  ),
                  thead: ({ children }) => <thead className="border-b">{children}</thead>,
                  tr: ({ children }) => <tr className="border-b last:border-b-0">{children}</tr>,
                  th: ({ children }) => <th className="px-4 py-2.5 align-bottom type-label font-normal">{children}</th>,
                  td: ({ children }) => <td className="px-4 py-2.5 align-top">{children}</td>,
                }}
              >
                {body}
              </Markdown>
            </div>

            <div className="mt-14 flex flex-wrap items-center gap-2 border-t pt-6">
              <Button asChild>
                <Link href="/spark">
                  Open the product demo <ArrowRight className="translate-y-px" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/design-system">Design system</Link>
              </Button>
              <Button asChild variant="ghost">
                <Link href="/">
                  <ArrowLeft className="translate-y-px" /> Back to the overview
                </Link>
              </Button>
            </div>
          </article>
        </main>
        <CoverFooter />
      </div>
    </>
  )
}
