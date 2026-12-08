"use client"

import * as React from "react"
import Link from "next/link"
import { Check, Copy, ExternalLink } from "lucide-react"
import { useDemo } from "@/components/spark/demo-provider"
import { NeedsAccount, PageSection, PageShell } from "@/components/spark/page-shell"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Meter } from "@/components/ui/meter"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { agentSetups, apiKeys, apis } from "@/lib/workspace"

const API_BASE = "https://api.graphon.ai/v1"

/** A line to copy: Instrument Sans in a ruled box (no mono anywhere), with a copy button. */
function CopyLine({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = React.useState(false)
  return (
    <div className="flex min-w-0 items-center gap-2 rounded-md border border-input bg-background py-1 pr-1 pl-3">
      <code className="min-w-0 flex-1 truncate font-sans type-body-sm leading-normal">{text}</code>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={copied ? "Copied" : `Copy ${label}`}
        onClick={() => {
          void navigator.clipboard?.writeText(text)
          setCopied(true)
          window.setTimeout(() => setCopied(false), 1600)
        }}
      >
        {copied ? <Check className="text-success-strong" /> : <Copy />}
      </Button>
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
        >
          {notice && (
            <Alert variant="info">
              <AlertTitle>Making a key isn&apos;t wired up in this demo</AlertTitle>
              <AlertDescription>
                <p>In the product it would name the key, pick a role, and show the secret once with a copy button.</p>
              </AlertDescription>
            </Alert>
          )}
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Key</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead>Last used</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {apiKeys.map((k) => (
                  <TableRow key={k.last4}>
                    <TableCell className="font-medium">{k.name}</TableCell>
                    <TableCell className="text-muted-foreground">•••• {k.last4}</TableCell>
                    <TableCell>{k.role}</TableCell>
                    <TableCell className="text-muted-foreground">{k.created}</TableCell>
                    <TableCell className="text-muted-foreground">{k.lastUsed}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={() => setNotice(true)}>Create key</Button>
            {!teamKeys && (
              <p className="type-body-sm text-muted-foreground">
                Workspace keys, roles and webhooks come with Team.{" "}
                <Link href="/pricing" className="text-foreground underline underline-offset-4">
                  Compare plans
                </Link>
              </p>
            )}
          </div>
        </PageSection>
      )}

      <PageSection
        id="agents"
        title="Connect an agent"
        description="Use your Sparks from Claude Code, Codex, Cursor or any MCP client."
      >
        <ul className="grid grid-cols-1 gap-3">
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
                className="inline-flex w-fit items-center gap-1 type-label text-foreground underline underline-offset-4"
              >
                Setup guide <ExternalLink className="size-3" />
              </a>
            </li>
          ))}
        </ul>
      </PageSection>

      <PageSection id="endpoints" title="Endpoints" description="Four APIs on one base URL.">
        <CopyLine text={API_BASE} label="the base URL" />
        <dl className="border-t border-edge">
          {apis.map((a) => (
            <div key={a.name} className="grid grid-cols-[120px_minmax(0,1fr)] gap-4 border-b py-3 sm:grid-cols-[160px_minmax(0,1fr)_auto]">
              <dt className="type-heading-sm">{a.name}</dt>
              <dd className="type-body-sm text-muted-foreground">{a.what}</dd>
              <dd className="col-start-2 sm:col-start-3">
                <a href={a.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 type-label text-foreground underline underline-offset-4">
                  Docs <ExternalLink className="size-3" />
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </PageSection>

      <PageSection id="usage" title="Usage" description="The app, the API, the CLI and your agents all draw from one pool of credits.">
        {visitor ? (
          <p className="type-body text-muted-foreground">With an account you&apos;d see this month&apos;s credits here.</p>
        ) : (
          <>
            <Meter label="Credits this month" used={used} total={total} unit="credits" />
            <Button asChild variant="outline" className="w-fit">
              <Link href="/spark/billing">Billing and plan</Link>
            </Button>
          </>
        )}
      </PageSection>
    </PageShell>
  )
}
