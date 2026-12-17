// Email building blocks. Email clients need tables and inline styles, so nothing here uses
// Tailwind or CSS variables: values come from src/lib/email-tokens.ts (a mirror of the app tokens).
// The look is Spark's (decided Dec 17, 2026): a white card on the gray shell, hairlines, 16/12/8 corners,
// Inter, and one orange button. Every Spark email has the same spine: thanks, usage, the message, something to try,
// community examples with what they cost, a feedback line, the footer.

import * as React from "react"
import { ef, er, et } from "@/lib/email-tokens"
import { coverSrc, type Example } from "@/lib/spark-examples"

type Children = { children?: React.ReactNode }
const fmt = (n: number) => n.toLocaleString("en-US")

/** Layout tables: no borders, no spacing. `round` gives the table corners (a collapsed table can't have them). */
function T({ children, style, width = "100%", round }: Children & { style?: React.CSSProperties; width?: string | number; round?: number }) {
  const shape: React.CSSProperties = round ? { borderCollapse: "separate", borderSpacing: 0, borderRadius: round, overflow: "hidden" } : { borderCollapse: "collapse" }
  return (
    <table role="presentation" width={width} cellPadding={0} cellSpacing={0} border={0} style={{ ...shape, ...style }}>
      <tbody>{children}</tbody>
    </table>
  )
}

const css = `
  body { margin: 0; padding: 0; -webkit-text-size-adjust: 100%; }
  a { color: ${et.ink}; }
  @media (max-width: 520px) {
    .px { padding-left: 20px !important; padding-right: 20px !important; }
    .h1 { font-size: 24px !important; line-height: 28px !important; }
    .col { display: block !important; width: 100% !important; height: auto !important; padding: 0 0 12px 0 !important; }
    .col:last-child { padding-bottom: 0 !important; }
    .stat { font-size: 28px !important; }
    .stack-left { display: block !important; text-align: left !important; padding: 0 !important; }
  }
`

/** The whole document: preheader, then a 600px white card on the gray shell. */
export function EmailDoc({ title, preheader, children }: Children & { title: string; preheader: string }) {
  return (
    <html lang="en">
      {/* A standalone email document, not a Next page: plain <head> and <img> are what clients read. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light only" />
        <meta name="supported-color-schemes" content="light" />
        <title>{title}</title>
        <link rel="stylesheet" href={ef.href} />
        <style dangerouslySetInnerHTML={{ __html: css }} />
      </head>
      <body style={{ margin: 0, padding: 0, background: et.shell, fontVariationSettings: ef.optical }}>
        <div style={{ display: "none", maxHeight: 0, overflow: "hidden", opacity: 0, fontSize: 1, lineHeight: "1px", color: et.shell }}>
          {preheader}
          {" ‌".repeat(60)}
        </div>
        <T style={{ background: et.shell }}>
          <tr>
            <td align="center" style={{ padding: "24px 12px 40px" }}>
              <T width={600} round={er.doc} style={{ width: "100%", maxWidth: 600, border: `1px solid ${et.rule}`, background: et.card }}>
                {children}
              </T>
            </td>
          </tr>
        </T>
      </body>
    </html>
  )
}

/** A padded row of the email column. */
export function Row({ children, top = 0, bottom = 0, rule = false }: Children & { top?: number; bottom?: number; rule?: boolean }) {
  return (
    <tr>
      <td className="px" style={{ padding: `${top}px 32px ${bottom}px`, borderTop: rule ? `1px solid ${et.rule}` : undefined }}>
        {children}
      </td>
    </tr>
  )
}

export function Header({ base, tag }: { base: string; tag: string }) {
  return (
    <Row top={24} bottom={24}>
      <T>
        <tr>
          <td>
            <a href={`${base}/spark`} target="_blank" rel="noreferrer">
              {/* The Spark lockup, its mark in orange. PNG in production: several clients block SVG. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${base}/brand/spark/spark-lockup-color.svg`} alt="Spark" height={26} style={{ display: "block", height: 26, border: 0 }} />
            </a>
          </td>
          <td align="right" style={{ fontFamily: ef.sans, fontSize: 12, color: et.muted }}>
            {tag}
          </td>
        </tr>
      </T>
    </Row>
  )
}

const text = (size = 16, color: string = et.ink): React.CSSProperties => ({
  margin: 0,
  fontFamily: ef.sans,
  fontSize: size,
  lineHeight: size >= 16 ? "24px" : "20px",
  letterSpacing: "-0.006em",
  color,
})

export const Small = ({ children, color = et.muted, size = 12 }: Children & { color?: string; size?: number }) => (
  <span style={{ fontFamily: ef.sans, fontSize: size, color }}>{children}</span>
)

export function Key({ children }: Children) {
  return (
    <p style={{ margin: 0, fontFamily: ef.sans, fontSize: 12, fontWeight: 500, lineHeight: "16px", color: et.muted }}>{children}</p>
  )
}

export function P({ children, size = 16, muted = false, top = 12 }: Children & { size?: number; muted?: boolean; top?: number }) {
  return <p style={{ ...text(size, muted ? et.muted : et.ink), marginTop: top }}>{children}</p>
}

/**
 * Every email opens with this line, before anything else.
 * "trying" while someone is on the free credits; "using" once they've paid (receipts, Team).
 */
export function Thanks({ name, verb = "trying" }: { name: string; verb?: "trying" | "using" }) {
  return (
    <Row top={4} bottom={20}>
      <p style={{ ...text(16), margin: 0 }}>
        Hi {name}, thanks for {verb} <strong style={{ fontWeight: 600 }}>Spark by Graphon</strong>.
      </p>
    </Row>
  )
}

/** The email's headline: Inter 600, like a page title in Spark. No display face. */
export function Headline({ children, kicker }: Children & { kicker?: string }) {
  return (
    <>
      {kicker && <Key>{kicker}</Key>}
      <h1
        className="h1"
        style={{ margin: kicker ? "8px 0 0" : 0, fontFamily: ef.sans, fontWeight: 600, fontSize: 28, lineHeight: "32px", letterSpacing: "-0.02em", color: et.ink }}
      >
        {children}
      </h1>
    </>
  )
}

const statusColor = (used: number, total: number) =>
  total > 0 && used >= total ? et.destructive : total > 0 && used / total >= 0.8 ? et.warning : et.brand

/** The bar, as Spark's meter: orange until 80%, amber from 80%, red at the limit; unused top-up credits in soft orange on the right. */
export function Bar({ used, total, added = 0 }: { used: number; total: number; added?: number }) {
  const pct = Math.min(100, Math.round((used / Math.max(1, total)) * 100))
  const extra = Math.min(100 - pct, Math.round((Math.min(added, total - used) / Math.max(1, total)) * 100))
  const rest = 100 - pct - extra
  const cell = (w: number, bg: React.CSSProperties) =>
    w > 0 ? <td width={`${w}%`} style={{ height: 8, lineHeight: "8px", fontSize: 0, ...bg }}>&nbsp;</td> : null
  return (
    <div style={{ borderRadius: er.round, overflow: "hidden", background: et.track }}>
      <T>
        <tr>
          {cell(pct, { background: statusColor(used, total) })}
          {cell(rest, { background: et.track })}
          {cell(extra, { background: et.added })}
        </tr>
      </T>
    </div>
  )
}

/** At the top of every email: used and left, in numbers and as a bar, and where the pace leads. */
export function Usage({
  label,
  used,
  total,
  added = 0,
  unit = "credits",
  reset,
  note,
}: {
  label: string
  used: number
  total: number
  added?: number
  unit?: string
  reset: string
  note: React.ReactNode
}) {
  const left = Math.max(0, total - used)
  const stat = (value: string, color: string) => (
    <p className="stat" style={{ margin: "6px 0 0", fontFamily: ef.sans, fontWeight: 600, fontSize: 32, lineHeight: "36px", letterSpacing: "-0.025em", color, fontVariantNumeric: "tabular-nums" }}>
      {value}
    </p>
  )
  return (
    <Row bottom={28}>
      <T round={er.box} style={{ border: `1px solid ${et.rule}`, background: et.card }}>
        <tr>
          <td style={{ padding: "16px 20px 18px" }}>
            <T>
              <tr>
                <td>
                  <Key>{label}</Key>
                </td>
                <td align="right">
                  <Small>{reset}</Small>
                </td>
              </tr>
            </T>
            <T style={{ marginTop: 6 }}>
              <tr>
                <td width="50%" style={{ verticalAlign: "top" }}>
                  <Small>Used</Small>
                  {stat(fmt(used), et.ink) /* ink at every level: status shows in the bar */}
                </td>
                <td width="50%" style={{ verticalAlign: "top" }}>
                  <Small>Left</Small>
                  {stat(fmt(left), et.ink)}
                </td>
              </tr>
            </T>
            <p style={{ margin: "2px 0 12px", fontFamily: ef.sans, fontSize: 12, color: et.muted }}>
              {fmt(used)} of {fmt(total)} {unit}
              {added > 0 ? ` · includes ${fmt(added)} top-up` : ""}
            </p>
            <Bar used={used} total={total} added={added} />
            <p style={{ ...text(14, et.muted), marginTop: 12 }}>{note}</p>
          </td>
        </tr>
      </T>
    </Row>
  )
}

type ButtonVariant = "brand" | "ink" | "outline"
const buttonCell: Record<ButtonVariant, React.CSSProperties> = {
  // The recommended action: Spark's one orange button.
  brand: { background: et.brandAction, border: `1px solid ${et.brandAction}` },
  ink: { background: et.ink, border: `1px solid ${et.ink}` },
  outline: { background: et.card, border: `1px solid ${et.edge}` },
}

/** A button with 8px corners. One brand (orange) button per email. */
export function Button({ href, children, variant = "ink" }: Children & { href: string; variant?: ButtonVariant }) {
  return (
    <T width="auto" round={er.control} style={{ display: "inline-table", ...buttonCell[variant] }}>
      <tr>
        <td>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            style={{ display: "inline-block", padding: "10px 16px", borderRadius: er.control, fontFamily: ef.sans, fontSize: 14, fontWeight: 500, lineHeight: "20px", letterSpacing: "-0.004em", color: variant === "outline" ? et.ink : et.onInk, textDecoration: "none" }}
          >
            {children}
          </a>
        </td>
      </tr>
    </T>
  )
}

export function TextLink({ href, children }: Children & { href: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" style={{ fontFamily: ef.sans, fontSize: 14, fontWeight: 500, color: et.ink, textDecoration: "underline", textUnderlineOffset: 3 }}>
      {children}
    </a>
  )
}

/** A button with an optional text link beside it (stacks on phones). */
export function Actions({ children, top = 20 }: Children & { top?: number }) {
  const items = React.Children.toArray(children)
  return (
    <T width="auto" style={{ marginTop: top }}>
      <tr>
        {items.map((c, i) => (
          <td key={i} className="col" style={{ paddingRight: i < items.length - 1 ? 20 : 0, verticalAlign: "middle" }}>
            {c}
          </td>
        ))}
      </tr>
    </T>
  )
}

/**
 * The boxed callout, as Spark's: a quiet gray box with 12px corners and no side bar. The suggestion
 * (`brand`) sits on soft orange; a status shows as an 8px dot before the title.
 */
export function Callout({ title, children, tone = "brand", top = 20 }: Children & { title: string; tone?: "brand" | "info" | "warning" | "destructive"; top?: number }) {
  const dot = tone === "brand" ? null : tone === "info" ? et.info : tone === "warning" ? et.warning : et.destructive
  return (
    <T round={er.box} style={{ marginTop: top, background: tone === "brand" ? et.brandSoft : et.soft }}>
      <tr>
        <td style={{ padding: "14px 16px" }}>
          <p style={{ ...text(14), fontWeight: 600, margin: 0 }}>
            {dot && <span style={{ display: "inline-block", width: 8, height: 8, marginRight: 8, borderRadius: er.round, background: dot, fontSize: 0, lineHeight: 0, verticalAlign: "middle", position: "relative", top: -1 }} />}
            {title}
          </p>
          <div style={{ ...text(14, et.muted), marginTop: 4 }}>{children}</div>
        </td>
      </tr>
    </T>
  )
}

/** Key / value rows with hairlines between. */
export function Rows({ rows, top = 20 }: { rows: [string, React.ReactNode][]; top?: number }) {
  return (
    <T style={{ marginTop: top, borderTop: `1px solid ${et.rule}` }}>
      {rows.map(([k, v]) => (
        <tr key={k}>
          <td width={140} style={{ padding: "10px 12px 10px 0", borderBottom: `1px solid ${et.rule}`, verticalAlign: "top" }}>
            <Small>{k}</Small>
          </td>
          <td style={{ padding: "9px 0", borderBottom: `1px solid ${et.rule}`, ...text(14) }}>{v}</td>
        </tr>
      ))}
    </T>
  )
}

/** Two short lists side by side: what still works, what's paused. */
export function TwoLists({ left, right }: { left: { title: string; items: string[] }; right: { title: string; items: string[] } }) {
  const list = (l: { title: string; items: string[] }, mark: string, color: string) => (
    <>
      <Key>{l.title}</Key>
      {l.items.map((it) => (
        // Mark and label in two cells, so a label that wraps stays in its own column.
        <T key={it} style={{ marginTop: 8 }}>
          <tr>
            <td width={18} style={{ ...text(14), color, fontWeight: 600, verticalAlign: "top" }}>
              {mark}
            </td>
            <td style={{ ...text(14), verticalAlign: "top" }}>{it}</td>
          </tr>
        </T>
      ))}
    </>
  )
  return (
    <T style={{ marginTop: 20, borderTop: `1px solid ${et.rule}` }}>
      <tr>
        <td className="col" width="50%" style={{ padding: "14px 16px 0 0", verticalAlign: "top" }}>
          {list(left, "✓", et.success)}
        </td>
        <td className="col" width="50%" style={{ padding: "14px 0 0", verticalAlign: "top" }}>
          {list(right, "‖", et.destructive)}
        </td>
      </tr>
    </T>
  )
}

/** Horizontal bars with a label and a count, e.g. per member or per query type. */
export function Bars({ rows, top = 20, max }: { rows: { label: string; note?: string; count: number }[]; top?: number; max?: number }) {
  const m = max ?? Math.max(1, ...rows.map((r) => r.count))
  return (
    <T style={{ marginTop: top, borderTop: `1px solid ${et.rule}` }}>
      {rows.map((r) => (
        <tr key={r.label}>
          <td style={{ padding: "10px 0", borderBottom: `1px solid ${et.rule}` }}>
            <T>
              <tr>
                <td style={text(14)}>
                  {r.label} {r.note && <Small>{r.note}</Small>}
                </td>
                <td align="right" style={{ fontFamily: ef.sans, fontSize: 13, color: et.ink }}>
                  {fmt(r.count)}
                </td>
              </tr>
            </T>
            <T style={{ marginTop: 6 }}>
              <tr>
                <td width={`${Math.max(1, Math.round((r.count / m) * 100))}%`} style={{ height: 6, fontSize: 0, lineHeight: "6px", borderRadius: er.round, background: et.brand }}>&nbsp;</td>
                <td style={{ fontSize: 0 }}>&nbsp;</td>
              </tr>
            </T>
          </td>
        </tr>
      ))}
    </T>
  )
}

/** A community example as an email card: cover, file-mix bar, category, title, first question, what it cost to make. */
function ExampleCard({ example, href }: { example: Example; href: string }) {
  const kinds = (["video", "audio", "pdf", "text", "data"] as const).filter((k) => example.mix[k])
  const total = kinds.reduce((n, k) => n + (example.mix[k] ?? 0), 0) || 1
  return (
    <a href={href} target="_blank" rel="noreferrer" style={{ textDecoration: "none", color: et.ink, display: "block", height: "100%" }}>
      <T round={er.box} style={{ height: "100%", border: `1px solid ${et.rule}`, background: et.card }}>
        <tr>
          <td style={{ padding: 0, fontSize: 0, lineHeight: 0 }}>
            {/* Relative in the concept's preview; a sent email would use the absolute URL. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={coverSrc(example.slug)} alt="" width={176} style={{ display: "block", width: "100%", height: "auto", border: 0 }} />
          </td>
        </tr>
        <tr>
          <td style={{ padding: 0, borderTop: `1px solid ${et.rule}`, borderBottom: `1px solid ${et.rule}` }}>
            <T>
              <tr>
                {kinds.map((k, i) => (
                  <td
                    key={k}
                    width={`${Math.round(((example.mix[k] ?? 0) / total) * 100)}%`}
                    style={{ height: 6, fontSize: 0, lineHeight: "6px", background: et.tone[k], borderRight: i < kinds.length - 1 ? `1px solid ${et.card}` : undefined }}
                  >
                    &nbsp;
                  </td>
                ))}
              </tr>
            </T>
          </td>
        </tr>
        <tr>
          <td style={{ height: "100%", padding: "12px 14px 0", verticalAlign: "top" }}>
            <Key>{example.category}</Key>
            <p style={{ margin: "6px 0 0", fontFamily: ef.sans, fontSize: 16, fontWeight: 500, lineHeight: "22px", letterSpacing: "-0.01em", color: et.ink }}>{example.title}</p>
            <p style={{ ...text(13, et.muted), marginTop: 4 }}>“{example.primary.q}”</p>
          </td>
        </tr>
        <tr>
          <td style={{ padding: "10px 14px 12px" }}>
            <p style={{ margin: 0, paddingTop: 8, borderTop: `1px solid ${et.rule}`, fontFamily: ef.sans, fontSize: 12, color: et.muted }}>
              <span style={{ color: et.ink }}>Made with {example.credits} credits</span>
            </p>
          </td>
        </tr>
      </T>
    </a>
  )
}

/**
 * Three community examples, each with what it cost to make, so a credit count means something.
 * `reference` is one line that puts the reader's own balance next to those costs.
 */
export function Community({ examples, hrefFor, reference, title = "From the community" }: { examples: Example[]; hrefFor: (e: Example) => string; reference: React.ReactNode; title?: string }) {
  return (
    <Row top={28} bottom={28} rule>
      <p style={{ margin: 0, fontFamily: ef.sans, fontSize: 18, fontWeight: 500, lineHeight: "24px", letterSpacing: "-0.012em", color: et.ink }}>{title}</p>
      <p style={{ ...text(14, et.muted), marginTop: 4 }}>{reference}</p>
      <T style={{ marginTop: 16 }}>
        <tr>
          {examples.slice(0, 3).map((e, i) => (
            <td key={e.slug} className="col" width="33%" style={{ height: 1, verticalAlign: "top", padding: i === 0 ? "0 8px 0 0" : i === 2 ? "0 0 0 8px" : "0 4px" }}>
              <ExampleCard example={e} href={hrefFor(e)} />
            </td>
          ))}
        </tr>
      </T>
      <p style={{ margin: "12px 0 0" }}>
        <Small>Credits each author used to make it. 1 credit = 1 question. Opening one is free: it starts with a saved answer.</Small>
      </p>
    </Row>
  )
}

/** Every email asks for feedback, in one line. */
export function Feedback({ href }: { href: string }) {
  return (
    <Row top={20} bottom={20} rule>
      <T>
        <tr>
          <td className="col" style={text(14)}>
            <strong style={{ fontWeight: 600 }}>How is Spark so far?</strong>{" "}
            <span style={{ color: et.muted }}>Reply to this email, or tell us in one line.</span>
          </td>
          <td align="right" className="stack-left" style={{ paddingLeft: 16, whiteSpace: "nowrap" }}>
            <TextLink href={href}>Give feedback →</TextLink>
          </td>
        </tr>
      </T>
    </Row>
  )
}

export function Footer({ why, manage }: { why: React.ReactNode; manage: { label: string; href: string }[] }) {
  return (
    <Row top={20} bottom={24} rule>
      <p style={{ margin: 0, fontFamily: ef.sans, fontSize: 12, lineHeight: "18px", color: et.muted }}>{why}</p>
      <p style={{ margin: "8px 0 0", fontFamily: ef.sans, fontSize: 12, lineHeight: "18px" }}>
        {manage.map((m, i) => (
          <React.Fragment key={m.label}>
            {i > 0 && <span style={{ color: et.muted }}> · </span>}
            <a href={m.href} target="_blank" rel="noreferrer" style={{ color: et.ink, textDecoration: "underline" }}>
              {m.label}
            </a>
          </React.Fragment>
        ))}
      </p>
      <p style={{ margin: "16px 0 0", fontFamily: ef.sans, fontSize: 12, lineHeight: "18px", color: et.muted }}>
        Graphon Labs, San Francisco · nothing here is ever lost (except our keys).
        <br />
        Concept for Graphon&apos;s review. Not an official email.
      </p>
    </Row>
  )
}
