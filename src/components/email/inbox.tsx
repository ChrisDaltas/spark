"use client"

import * as React from "react"
import {
  Archive,
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  CornerUpLeft,
  CornerUpRight,
  File,
  Grid3x3,
  HelpCircle,
  Inbox as InboxIcon,
  Lock,
  MailOpen,
  Menu,
  MoreVertical,
  Pencil,
  RotateCw,
  Search,
  Send,
  Settings,
  SlidersHorizontal,
  Square,
  Star,
  Tag,
  Trash2,
  Users,
} from "lucide-react"
import { cn } from "cn"
import { INBOX_TODAY, inboxAccounts, inboxMessages, type InboxAccount, type InboxMessage } from "@/lib/inbox"

export type SparkMeta = Record<string, { subject: string; preheader: string }>

const toneBg = {
  video: "bg-tone-video",
  audio: "bg-tone-audio",
  pdf: "bg-tone-pdf",
  text: "bg-tone-text",
  data: "bg-tone-data",
} as const

function Avatar({ m, size = "md" }: { m: InboxMessage; size?: "md" | "lg" }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-stage-pill font-medium",
        size === "lg" ? "size-10 text-base" : "size-10 text-sm",
        m.spark ? "bg-foreground text-background" : cn(toneBg[m.tone ?? "text"], "text-stage-text")
      )}
    >
      {m.spark ? "S" : m.from[0]}
    </span>
  )
}

function IconButton({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <span
      role="button"
      aria-label={label}
      title={label}
      className={cn("inline-flex size-10 shrink-0 items-center justify-center rounded-stage-pill text-stage-muted hover:bg-stage-hover", className)}
    >
      {children}
    </span>
  )
}

/** The email as sent, in an iframe that grows to its height. */
function MessageFrame({ id, title }: { id: string; title: string }) {
  const ref = React.useRef<HTMLIFrameElement>(null)
  const [height, setHeight] = React.useState(1400)
  React.useEffect(() => {
    const frame = ref.current
    if (!frame) return
    let observer: ResizeObserver | undefined
    const fit = () => {
      const body = frame.contentDocument?.body
      if (body) setHeight(body.scrollHeight)
    }
    const watch = () => {
      const body = frame.contentDocument?.body
      if (!body) return
      fit()
      observer?.disconnect()
      observer = new ResizeObserver(fit)
      observer.observe(body)
    }
    if (frame.contentDocument?.readyState === "complete") watch()
    frame.addEventListener("load", watch)
    return () => {
      frame.removeEventListener("load", watch)
      observer?.disconnect()
    }
  }, [id])
  return <iframe ref={ref} key={id} src={`/emails/${id}/html`} title={title} className="block w-full border-0" style={{ height }} />
}

const subjectOf = (m: InboxMessage, meta: SparkMeta) => (m.spark ? meta[m.spark]?.subject : m.subject) ?? ""
const snippetOf = (m: InboxMessage, meta: SparkMeta) => (m.spark ? meta[m.spark]?.preheader : m.snippet) ?? ""
const listDate = (m: InboxMessage) => (m.date === INBOX_TODAY ? m.time : m.date)

/** The message list: desktop rows (sender · subject – snippet · date) and phone rows (avatar, three lines). */
function MessageList({ items, meta, read, onOpen }: { items: InboxMessage[]; meta: SparkMeta; read: Set<string>; onOpen: (id: string) => void }) {
  return (
    <ul>
      {items.map((m) => {
        const unread = m.unread && !read.has(m.id)
        return (
          <li key={m.id}>
            <button
              type="button"
              onClick={() => onOpen(m.id)}
              className={cn(
                "group relative w-full cursor-pointer text-left font-stage text-stage-text md:border-b md:border-stage-rule",
                "md:hover:z-10 md:hover:shadow-[inset_1px_0_0_var(--stage-rule),inset_-1px_0_0_var(--stage-rule),0_1px_2px_0_rgb(60_64_67/0.3)]",
                unread ? "bg-stage-surface" : "md:bg-stage-canvas"
              )}
            >
              {/* Desktop row */}
              <span className="hidden h-10 items-center gap-1 pr-4 pl-2 text-sm md:flex">
                <span className="inline-flex size-8 items-center justify-center text-stage-muted"><Square className="size-[18px]" strokeWidth={1.5} /></span>
                <span className="inline-flex size-8 items-center justify-center">
                  <Star className={cn("size-[18px]", m.starred ? "fill-stage-minimize text-stage-minimize" : "text-stage-muted")} strokeWidth={1.5} />
                </span>
                <span className={cn("w-44 shrink-0 truncate pl-1", unread && "font-bold")}>{m.from}</span>
                <span className="min-w-0 flex-1 truncate">
                  <span className={cn(unread && "font-bold")}>{subjectOf(m, meta)}</span>
                  <span className="text-stage-muted"> - {snippetOf(m, meta)}</span>
                </span>
                <span className={cn("w-16 shrink-0 text-right text-xs", unread ? "font-bold" : "text-stage-muted")}>{listDate(m)}</span>
              </span>
              {/* Phone row */}
              <span className="flex gap-3 px-4 py-3 md:hidden">
                <Avatar m={m} />
                <span className="grid min-w-0 flex-1 gap-0.5">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className={cn("truncate text-base", unread ? "font-bold" : "")}>{m.from}</span>
                    <span className={cn("shrink-0 text-xs", unread ? "font-bold" : "text-stage-muted")}>{listDate(m)}</span>
                  </span>
                  <span className={cn("truncate text-sm", unread && "font-bold")}>{subjectOf(m, meta)}</span>
                  <span className="flex items-center gap-2">
                    <span className="line-clamp-1 flex-1 text-sm text-stage-muted">{snippetOf(m, meta)}</span>
                    <Star className={cn("size-5 shrink-0", m.starred ? "fill-stage-minimize text-stage-minimize" : "text-stage-muted")} strokeWidth={1.5} />
                  </span>
                </span>
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}

/** One open message: subject and label, the sender row, the email itself, reply and forward. */
function MessageView({ m, meta, account, onBack }: { m: InboxMessage; meta: SparkMeta; account: InboxAccount; onBack: () => void }) {
  const subject = subjectOf(m, meta)
  return (
    <div className="font-stage text-stage-text">
      <div className="flex h-12 items-center gap-1 px-2 md:px-3">
        <button type="button" onClick={onBack} aria-label="Back to Inbox" title="Back to Inbox" className="inline-flex size-10 cursor-pointer items-center justify-center rounded-stage-pill text-stage-muted hover:bg-stage-hover">
          <ArrowLeft className="size-5" strokeWidth={1.75} />
        </button>
        <IconButton label="Archive"><Archive className="size-[18px]" strokeWidth={1.75} /></IconButton>
        <IconButton label="Delete"><Trash2 className="size-[18px]" strokeWidth={1.75} /></IconButton>
        <IconButton label="Mark as unread" className="hidden sm:inline-flex"><MailOpen className="size-[18px]" strokeWidth={1.75} /></IconButton>
        <IconButton label="Snooze" className="hidden sm:inline-flex"><Clock className="size-[18px]" strokeWidth={1.75} /></IconButton>
        <IconButton label="More"><MoreVertical className="size-[18px]" strokeWidth={1.75} /></IconButton>
      </div>
      <div className="px-4 pb-10 md:pr-6 md:pl-[72px]">
        <h2 className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-3 text-[22px] leading-7 font-normal">
          {subject}
          <span className="inline-flex items-center gap-1 rounded-stage bg-stage-hover px-1.5 py-0.5 text-xs text-stage-muted">Inbox</span>
        </h2>
        <div className="mt-5 flex items-start gap-3 md:-ml-[56px]">
          <Avatar m={m} size="lg" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <p className="truncate text-sm">
                <span className="font-bold">{m.from}</span>{" "}
                <span className="text-xs text-stage-muted">&lt;{m.fromEmail}&gt;</span>
              </p>
              <p className="flex items-center gap-1 text-xs text-stage-muted">
                {m.date}, 2026, {m.time}
                <Star className="ml-2 hidden size-[18px] sm:block" strokeWidth={1.5} />
                <CornerUpLeft className="ml-2 hidden size-[18px] sm:block" strokeWidth={1.5} />
              </p>
            </div>
            <p className="flex items-center gap-0.5 text-xs text-stage-muted">
              to {m.spark === "team-admin-80" ? "me, Jonah" : "me"} <ChevronDown className="size-3.5" strokeWidth={1.75} />
            </p>
          </div>
        </div>
        <div className="mt-5">
          {m.spark ? (
            <MessageFrame id={m.spark} title={subject} />
          ) : (
            <div className="grid max-w-[640px] gap-3 text-sm leading-6">
              {(m.body ?? []).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          )}
        </div>
        <div className="mt-8 flex gap-3">
          <span className="inline-flex h-9 items-center gap-2 rounded-stage-pill border border-stage-muted px-5 text-sm font-medium text-stage-muted">
            <CornerUpLeft className="size-4" strokeWidth={1.75} /> Reply
          </span>
          <span className="inline-flex h-9 items-center gap-2 rounded-stage-pill border border-stage-muted px-5 text-sm font-medium text-stage-muted">
            <CornerUpRight className="size-4" strokeWidth={1.75} /> Forward
          </span>
        </div>
        <p className="sr-only">Replies go nowhere: this is a picture of {account.name}&apos;s inbox, not a real one.</p>
      </div>
    </div>
  )
}

const folders = [
  { label: "Inbox", icon: InboxIcon },
  { label: "Starred", icon: Star },
  { label: "Snoozed", icon: Clock },
  { label: "Sent", icon: Send },
  { label: "Drafts", icon: File },
]

/**
 * A Gmail-style inbox in a browser window, holding the Spark emails as a customer would get them.
 * Built from the system's stage tokens: generic software chrome, never Graphon's own look.
 */
export function Inbox({ meta }: { meta: SparkMeta }) {
  const [accountId, setAccountId] = React.useState<InboxAccount["id"]>("maya")
  const [openId, setOpenId] = React.useState<string | null>(null)
  const [read, setRead] = React.useState<Set<string>>(() => new Set())
  const scroller = React.useRef<HTMLDivElement>(null)

  const account = inboxAccounts.find((a) => a.id === accountId)!
  const items = inboxMessages.filter((m) => m.account === accountId)
  const open = items.find((m) => m.id === openId) ?? null
  const unreadCount = items.filter((m) => m.unread && !read.has(m.id)).length

  function openMessage(id: string) {
    setOpenId(id)
    setRead((r) => new Set(r).add(id))
    scroller.current?.scrollTo({ top: 0 })
  }

  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center gap-2" role="radiogroup" aria-label="Whose inbox">
        {inboxAccounts.map((a) => (
          <button
            key={a.id}
            type="button"
            role="radio"
            aria-checked={a.id === accountId}
            onClick={() => {
              setAccountId(a.id)
              setOpenId(null)
            }}
            className={cn(
              "inline-flex h-10 cursor-pointer items-center border border-foreground px-4 type-ui",
              a.id === accountId ? "bg-foreground text-background" : "hover:bg-accent"
            )}
          >
            {a.name}
          </button>
        ))}
        <span className="label-mono pl-2">{account.role}</span>
      </div>

      {/* The browser window */}
      <div className="overflow-hidden rounded-stage-window border border-stage-rule bg-stage-surface font-stage shadow-stage">
        {/* Tab strip */}
        <div className="hidden h-10 items-end gap-3 bg-stage-chrome pl-4 md:flex">
          <span className="flex gap-2 self-center" aria-hidden>
            <i className="size-3 rounded-stage-pill bg-stage-close" />
            <i className="size-3 rounded-stage-pill bg-stage-minimize" />
            <i className="size-3 rounded-stage-pill bg-stage-zoom" />
          </span>
          <span className="ml-3 flex h-8 w-64 items-center gap-2 rounded-t-stage bg-stage-surface px-3 text-xs text-stage-text">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/third-party/gmail-logo.svg" alt="" className="h-3 w-4 shrink-0" />
            <span className="truncate">
              {open ? subjectOf(open, meta) : `Inbox${unreadCount ? ` (${unreadCount})` : ""}`} - {account.email} - Gmail
            </span>
          </span>
        </div>
        {/* Address bar */}
        <div className="flex h-11 items-center gap-1 border-b border-stage-rule bg-stage-surface px-2">
          <span className="hidden items-center text-stage-muted md:flex" aria-hidden>
            <ChevronLeft className="size-8 p-1.5" strokeWidth={1.75} />
            <ChevronRight className="size-8 p-1.5" strokeWidth={1.75} />
            <RotateCw className="size-8 p-2" strokeWidth={1.75} />
          </span>
          <span className="flex h-8 flex-1 items-center gap-2 rounded-stage-pill bg-stage-field px-3 text-[13px] text-stage-text">
            <Lock className="size-3.5 text-stage-muted" strokeWidth={2} />
            <span className="truncate">
              mail.example.com<span className="text-stage-muted">/mail/u/0/#inbox{open ? `/${open.id}` : ""}</span>
            </span>
          </span>
        </div>

        {/* The mail app */}
        <div className="relative flex h-[min(820px,calc(100dvh-9rem))] min-h-[560px] flex-col bg-stage-canvas text-stage-text">
          {/* App header */}
          <header className="flex h-16 shrink-0 items-center gap-2 px-2 md:px-4">
            <IconButton label="Main menu" className="hidden md:inline-flex"><Menu className="size-5" strokeWidth={1.75} /></IconButton>
            <span className="hidden w-[190px] items-center gap-2 pl-1 md:flex">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/third-party/gmail-logo.svg" alt="" className="h-6 w-8 shrink-0" />
              <span className="text-[22px] leading-none text-stage-muted">Gmail</span>
            </span>
            <span className="flex h-12 max-w-[720px] flex-1 items-center gap-2 rounded-stage-pill bg-stage-field pr-2 pl-1 md:bg-stage-selected/45">
              <IconButton label="Search" className="md:inline-flex"><Search className="size-5" strokeWidth={1.75} /></IconButton>
              <span className="flex-1 truncate text-base text-stage-muted">Search mail</span>
              <IconButton label="Search options" className="hidden md:inline-flex"><SlidersHorizontal className="size-5" strokeWidth={1.75} /></IconButton>
              <span
                aria-label={account.name}
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-stage-pill bg-tone-pdf text-sm font-medium md:hidden"
              >
                {account.name[0]}
              </span>
            </span>
            <span className="ml-auto hidden items-center gap-0.5 md:flex">
              <IconButton label="Support"><HelpCircle className="size-5" strokeWidth={1.75} /></IconButton>
              <IconButton label="Settings"><Settings className="size-5" strokeWidth={1.75} /></IconButton>
              <IconButton label="Apps"><Grid3x3 className="size-5" strokeWidth={1.75} /></IconButton>
              <span
                aria-label={account.name}
                title={`${account.name}\n${account.email}`}
                className="ml-1 inline-flex size-8 items-center justify-center rounded-stage-pill bg-tone-pdf text-sm font-medium"
              >
                {account.name[0]}
              </span>
            </span>
          </header>

          <div className="flex min-h-0 flex-1">
            {/* Folders */}
            <nav aria-label="Folders" className="hidden w-64 shrink-0 pr-4 md:block">
              <span className="mb-4 ml-2 inline-flex h-14 items-center gap-3 rounded-stage-window bg-stage-compose pr-6 pl-4 text-sm font-medium shadow-[0_1px_2px_rgb(60_64_67/0.15)]">
                <Pencil className="size-5" strokeWidth={1.75} /> Compose
              </span>
              <ul>
                {folders.map((f, i) => (
                  <li key={f.label}>
                    <span
                      className={cn(
                        "flex h-8 items-center gap-4 rounded-r-stage-pill pr-3 pl-6 text-sm",
                        i === 0 ? "bg-stage-selected font-bold" : "hover:bg-stage-hover"
                      )}
                    >
                      <f.icon className="size-5" strokeWidth={i === 0 ? 2 : 1.75} />
                      <span className="flex-1">{f.label}</span>
                      {i === 0 && unreadCount > 0 && <span className="text-xs">{unreadCount}</span>}
                    </span>
                  </li>
                ))}
                <li>
                  <span className="flex h-8 items-center gap-4 rounded-r-stage-pill pr-3 pl-6 text-sm hover:bg-stage-hover">
                    <ChevronDown className="size-5" strokeWidth={1.75} /> More
                  </span>
                </li>
              </ul>
            </nav>

            {/* List or message */}
            <div ref={scroller} className="min-w-0 flex-1 overflow-y-auto bg-stage-surface md:mr-4 md:mb-4 md:rounded-stage-window">
              {open ? (
                <MessageView m={open} meta={meta} account={account} onBack={() => setOpenId(null)} />
              ) : (
                <>
                  <div className="hidden h-12 items-center gap-1 px-2 text-stage-muted md:flex">
                    <IconButton label="Select"><Square className="size-[18px]" strokeWidth={1.5} /></IconButton>
                    <IconButton label="Refresh"><RotateCw className="size-[18px]" strokeWidth={1.75} /></IconButton>
                    <IconButton label="More"><MoreVertical className="size-[18px]" strokeWidth={1.75} /></IconButton>
                    <span className="ml-auto text-xs">1–{items.length} of {items.length}</span>
                    <IconButton label="Newer"><ChevronLeft className="size-[18px]" strokeWidth={1.75} /></IconButton>
                    <IconButton label="Older"><ChevronRight className="size-[18px]" strokeWidth={1.75} /></IconButton>
                  </div>
                  <div className="hidden border-b border-stage-rule md:flex" role="tablist" aria-label="Categories">
                    {[
                      { label: "Primary", icon: InboxIcon },
                      { label: "Promotions", icon: Tag },
                      { label: "Social", icon: Users },
                    ].map((t, i) => (
                      <span
                        key={t.label}
                        role="tab"
                        aria-selected={i === 0}
                        className={cn(
                          "flex h-14 w-60 items-center gap-4 border-b-[3px] px-4 text-sm",
                          i === 0 ? "border-stage-accent font-medium text-stage-accent" : "border-transparent text-stage-muted"
                        )}
                      >
                        <t.icon className="size-5" strokeWidth={1.75} /> {t.label}
                      </span>
                    ))}
                  </div>
                  <p className="px-4 pt-3 pb-1 text-xs font-medium text-stage-muted md:hidden">Primary</p>
                  <MessageList items={items} meta={meta} read={read} onOpen={openMessage} />
                </>
              )}
            </div>
          </div>
          {!open && (
            <span className="absolute right-4 bottom-4 inline-flex h-14 items-center gap-3 rounded-stage-window bg-stage-compose pr-5 pl-4 text-sm font-medium shadow-stage md:hidden">
              <Pencil className="size-5" strokeWidth={1.75} /> Compose
            </span>
          )}
        </div>
      </div>
      <p className="label-mono">Gmail-style preview. Not a real account: nothing is sent, and the buttons don&apos;t do anything. Gmail and its logo are trademarks of Google, shown only to picture where the emails land.</p>
    </div>
  )
}
