"use client"

import * as React from "react"
import Link from "next/link"
import { Check, CircleAlert, Copy, ExternalLink } from "lucide-react"
import { cn } from "cn"
import { useDemo } from "@/components/spark/demo-provider"
import { NeedsAccount, PageSection, PageShell } from "@/components/spark/page-shell"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Meter } from "@/components/ui/meter"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { agentSetups, apiKeys, apis } from "@/lib/workspace"

const API_BASE = "https://api.graphon.ai/v1"

/**
 * A line to copy: the UI sans on the muted field (no mono anywhere), with a copy button. It says
 * "Copied" only once the clipboard write has gone through; when the browser refuses, it says so
 * under the line and selects the text, ready to copy by hand.
 */
function CopyLine({ text, label }: { text: string; label: string }) {
  const [state, setState] = React.useState<"idle" | "copied" | "failed">("idle")
  const reset = React.useRef<number | undefined>(undefined)
  const line = React.useRef<HTMLElement>(null)
  React.useEffect(() => () => window.clearTimeout(reset.current), [])
  const settle = (next: "copied" | "failed") => {
    setState(next)
    window.clearTimeout(reset.current)
    reset.current = window.setTimeout(() => setState("idle"), next === "copied" ? 1600 : 3200)
  }
  const copy = async () => {
    try {
      if (!navigator.clipboard) throw new Error("No clipboard")
      await navigator.clipboard.writeText(text)
      settle("copied")
    } catch {
      settle("failed")
      const sel = window.getSelection()
      if (line.current && sel) sel.selectAllChildren(line.current)
    }
  }
  return (
    <div className="grid min-w-0 gap-1.5">
      <div className="flex min-w-0 items-center gap-2 rounded-md border bg-muted py-1 pr-1 pl-3">
        <code ref={line} className="min-w-0 flex-1 truncate font-sans type-body-sm leading-normal">{text}</code>
        <Button variant="ghost" size="icon-sm" aria-label={`Copy ${label}`} onClick={() => void copy()}>
          {state === "copied" ? <Check className="text-success" /> : state === "failed" ? <CircleAlert className="text-destructive" /> : <Copy />}
        </Button>
      </div>
      <p role="status" className={cn("type-label", state !== "failed" && "sr-only")}>
        {state === "copied" ? `${label} copied` : state === "failed" ? "Your browser blocked copying. The text is selected: press ⌘C or Ctrl+C." : ""}
      </p>
    </div>
  )
}

/**
 * API: keys, the agent setups (plugin, MCP server, CLI), the four APIs, and the one credit pool
 * they all draw from. Keys are only ever shown masked; creating one is a concept step here.
 */
export function ApiAccess() {
  const { preset, planId, used, total } = useDemo()
  const visitor = preset.mode === "anonymous"
  const teamKeys = planId === "team" || planId === "business"
  const [notice, setNotice] = React.useState(false)

  return (
    <PageShell
      title="API"
      lede="Everything Spark does is also an API, and every call spends the same credits as the app."
      actions={
        <Button asChild variant="outline">
          <a href="https://docs.graphon.ai" target="_blank" rel="noreferrer">
            Docs <ExternalLink />
          </a>
        </Button>
      }
    >
      {visitor ? (
        <NeedsAccount title="API keys">
          Keys belong to a workspace, so they start with a free account. The Free plan includes the Search, Answer
          and Research APIs.
        </NeedsAccount>
      ) : (
        <PageSection
          id="keys"
          title="API keys"
          description="Send one as a bearer token. A key is shown once, when you make it; after that only its last four characters."
          action={<Button onClick={() => setNotice(true)}>Create key</Button>}
        >
          {notice && (
            <Alert variant="info">
              <AlertTitle>Making a key isn&apos;t wired up in this demo</AlertTitle>
              <AlertDescription>
                <p>In the product it would name the key, pick a role, and show the secret once with a copy button.</p>
              </AlertDescription>
            </Alert>
          )}
          <div className="overflow-hidden rounded-lg border">
            <Table>
              <TableHeader className="bg-muted [&_tr]:border-border">
                <TableRow>
                  <TableHead className="pl-4">Name</TableHead>
                  <TableHead>Key</TableHead>
                  {/* Under sm only what tells keys apart and whether they're in use stays. */}
                  <TableHead className="hidden sm:table-cell">Role</TableHead>
                  <TableHead className="hidden sm:table-cell">Created</TableHead>
                  <TableHead className="pr-4">Last used</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {apiKeys.map((k) => (
                  <TableRow key={k.last4} className="h-14">
                    <TableCell className="pl-4 type-body-sm font-medium">{k.name}</TableCell>
                    <TableCell className="type-body-sm text-muted-foreground tabular-nums">•••• {k.last4}</TableCell>
                    <TableCell className="hidden type-body-sm sm:table-cell">{k.role}</TableCell>
                    <TableCell className="hidden type-body-sm text-muted-foreground sm:table-cell">{k.created}</TableCell>
                    <TableCell className="pr-4 type-body-sm text-muted-foreground">{k.lastUsed}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {!teamKeys && (
            <p className="type-body-sm text-muted-foreground">
              Workspace keys, roles and webhooks come with Team.{" "}
              <Link href="/pricing" className="text-foreground underline">
                Compare plans
              </Link>
            </p>
          )}
        </PageSection>
      )}

      <PageSection
        id="agents"
        title="Connect an agent"
        description="Use your Sparks from Claude Code, Codex, Cursor or any MCP client."
      >
        <ul className="grid grid-cols-1 gap-4">
          {agentSetups.map((a) => (
            <li key={a.name} className="grid gap-3 rounded-lg border bg-card p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="grid min-w-0 gap-1">
                  <p className="type-heading-sm">{a.name}</p>
                  <p className="type-body-sm text-muted-foreground">{a.what}</p>
                </div>
                <Badge variant="outline">{a.plan === "Free" ? "Every plan" : `${a.plan} and up`}</Badge>
              </div>
              {a.line && <CopyLine text={a.line} label={a.name} />}
              <a
                href={a.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center gap-1 type-label text-foreground underline"
              >
                Setup guide <ExternalLink className="size-3" />
              </a>
            </li>
          ))}
        </ul>
      </PageSection>

      <PageSection id="endpoints" title="Endpoints" description="Four APIs on one base URL.">
        <CopyLine text={API_BASE} label="the base URL" />
        <dl className="divide-y rounded-lg border">
          {apis.map((a) => (
            <div key={a.name} className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-4 px-4 py-3 sm:grid-cols-[10rem_minmax(0,1fr)_auto] sm:items-center">
              <dt className="type-body-sm font-medium">{a.name}</dt>
              <dd className="type-body-sm text-muted-foreground">{a.what}</dd>
              <dd className="col-start-2 flex sm:col-start-3">
                <a href={a.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 type-label text-foreground underline">
                  Docs <ExternalLink className="size-3" />
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </PageSection>

      <PageSection id="usage" title="Usage" description="The app, the API, the CLI and your agents all draw from one pool of credits.">
        {visitor ? (
          <p className="type-body text-muted-foreground">With an account you&apos;d see this week&apos;s credits here.</p>
        ) : (
          <>
            <Meter label="Credits this week" used={used} total={total} unit="credits" />
            <Button asChild variant="outline" className="w-fit">
              <Link href="/spark/billing">Billing and plan</Link>
            </Button>
          </>
        )}
      </PageSection>
    </PageShell>
  )
}
