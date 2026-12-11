// The inbox preview: who gets which Spark email, when, and the ordinary mail around them.
// Everyone and everything here is invented. Each inbox is seen on its own day: Maya's on Thursday Dec 10, the day she runs out and tops up;
// Sam's on Friday Dec 11, the day the team runs out. The dates follow the demo week in lib/demo.

export type InboxAccount = { id: "maya" | "sam"; name: string; email: string; role: string }

export const inboxAccounts: InboxAccount[] = [
  { id: "maya", name: "Maya Ortiz", email: "maya@example.com", role: "Owner of a Personal workspace, admin of Northside Ops" },
  { id: "sam", name: "Sam Lee", email: "sam@example.com", role: "Member of Northside Ops" },
]

export type InboxMessage = {
  id: string
  account: InboxAccount["id"]
  /** A Spark email id (rendered from /emails/[id]/html), or null for ordinary mail. */
  spark: string | null
  from: string
  fromEmail: string
  /** Ordinary mail only: Spark emails take theirs from the email itself. */
  subject?: string
  snippet?: string
  body?: string[]
  /** "Dec 10" style; today's show only the time in the list. */
  date: string
  time: string
  unread?: boolean
  starred?: boolean
  /** File-type tone for the letter avatar (the Spark sender uses ink). */
  tone?: "video" | "audio" | "pdf" | "text" | "data"
}

/** The day each inbox is seen on. */
export const INBOX_TODAY: Record<InboxAccount["id"], string> = { maya: "Dec 10", sam: "Dec 11" }

const spark = (account: InboxAccount["id"], id: string, date: string, time: string, unread = false): InboxMessage => ({
  id: `${account}-${id}`,
  account,
  spark: id,
  from: "Spark by Graphon",
  fromEmail: "spark@graphon.ai",
  date,
  time,
  unread,
})

export const inboxMessages: InboxMessage[] = [
  // Maya, newest first
  spark("maya", "receipt-topup", "Dec 10", "3:47 PM", true),
  spark("maya", "usage-100", "Dec 10", "3:41 PM", true),
  {
    id: "maya-lena",
    account: "maya",
    spark: null,
    from: "Lena Park",
    fromEmail: "lena.park@example.com",
    subject: "Re: Bakery line notes for Thursday",
    snippet: "Thanks, the oven profile you pulled is exactly what I needed. Can we go through zone 3 together before the shift?",
    body: [
      "Hi Maya,",
      "Thanks, the oven profile you pulled is exactly what I needed. Can we go through zone 3 together before tonight's shift? I think the dryness lines up with the belt speed change on the 4th.",
      "I'll bring the training video timestamps.",
      "Lena",
    ],
    date: "Dec 10",
    time: "1:12 PM",
    tone: "text",
  },
  spark("maya", "team-admin-80", "Dec 10", "11:05 AM"),
  {
    id: "maya-club",
    account: "maya",
    spark: null,
    from: "Ridgeway Running Club",
    fromEmail: "hello@ridgeway-run.example",
    subject: "Saturday long run: route change",
    snippet: "The river path is closed past the footbridge, so we're starting at the north lot instead. Same time, 7:30.",
    body: [
      "Hi runners,",
      "The river path is closed past the footbridge, so we're starting at the north lot instead. Same time, 7:30. Coffee after, as always.",
      "See you Saturday.",
    ],
    date: "Dec 10",
    time: "10:30 AM",
    tone: "audio",
  },
  spark("maya", "usage-80", "Dec 10", "9:02 AM"),
  {
    id: "maya-jonah",
    account: "maya",
    spark: null,
    from: "Jonah Weiss",
    fromEmail: "jonah@northside.example",
    subject: "Q1 planning doc",
    snippet: "Dropped the draft in the shared folder. Mostly the turbine work and the support backlog. Comments by Friday?",
    body: ["Maya,", "Dropped the draft in the shared folder. Mostly the turbine work and the support backlog. Comments by Friday?", "J"],
    date: "Dec 9",
    time: "5:20 PM",
    starred: true,
    tone: "pdf",
  },
  spark("maya", "usage-60", "Dec 9", "4:01 PM"),
  spark("maya", "usage-40", "Dec 9", "9:00 AM"),
  {
    id: "maya-books",
    account: "maya",
    spark: null,
    from: "Harbor Books",
    fromEmail: "orders@harborbooks.example",
    subject: "Your order has shipped",
    snippet: "Good news: “The Craft of Bread” is on its way and should arrive Monday.",
    body: ["Good news: “The Craft of Bread” is on its way and should arrive Monday.", "Thanks for shopping with a small bookshop."],
    date: "Dec 8",
    time: "2:44 PM",
    tone: "data",
  },
  spark("maya", "usage-20", "Dec 8", "9:00 AM"),

  // Sam
  spark("sam", "team-member-out", "Dec 11", "10:14 AM", true),
  {
    id: "sam-jonah",
    account: "sam",
    spark: null,
    from: "Jonah Weiss",
    fromEmail: "jonah@northside.example",
    subject: "Standup moved to 10:30",
    snippet: "Customer call ran long. Same link.",
    body: ["Customer call ran long. Same link.", "J"],
    date: "Dec 11",
    time: "9:02 AM",
    unread: true,
    tone: "pdf",
  },
  {
    id: "sam-priya",
    account: "sam",
    spark: null,
    from: "Priya Nair",
    fromEmail: "priya@northside.example",
    subject: "Customer call recordings are uploaded",
    snippet: "All 14 calls from November are in the workspace, plus the survey export. Ask away.",
    body: ["Hi Sam,", "All 14 calls from November are in the workspace, plus the survey export. Ask away.", "Priya"],
    date: "Dec 10",
    time: "5:51 PM",
    tone: "video",
  },
  {
    id: "sam-club",
    account: "sam",
    spark: null,
    from: "Ridgeway Running Club",
    fromEmail: "hello@ridgeway-run.example",
    subject: "Saturday long run: route change",
    snippet: "The river path is closed past the footbridge, so we're starting at the north lot instead. Same time, 7:30.",
    body: ["Hi runners,", "The river path is closed past the footbridge, so we're starting at the north lot instead. Same time, 7:30."],
    date: "Dec 10",
    time: "10:30 AM",
    tone: "audio",
  },
]
