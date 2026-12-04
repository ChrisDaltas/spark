// Graphon's published plans (graphon.ai/pricing, captured Dec 4, 2026).
// "Queries" on the live page; this concept calls them credits (1 credit = 1 query).

export type PlanId = "free" | "personal" | "team" | "business" | "enterprise"

export type Plan = {
  id: PlanId
  name: string
  /** USD per month on monthly billing; null = contact sales. */
  monthly: number | null
  storage: string
  credits: number | null
  creditsLabel: string
  users: string
  features: string[]
  cta: string
  featured?: boolean
}

export const YEARLY_MONTHS_FREE = 2

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    monthly: 0,
    storage: "100 GB storage",
    credits: 100,
    creditsLabel: "100 credits / mo",
    users: "1 user",
    features: ["S3 compatible API", "Search / Answer / Research API", "Claude / Codex / Grok plugin"],
    cta: "Start free",
  },
  {
    id: "personal",
    name: "Personal",
    monthly: 25,
    storage: "100 GB storage",
    credits: 500,
    creditsLabel: "500 credits / mo",
    users: "3 users",
    features: ["S3 compatible API", "Search", "Answers", "Research", "MCP server for coding agents"],
    cta: "Get started",
  },
  {
    id: "team",
    name: "Team",
    monthly: 100,
    storage: "1 TB storage",
    credits: 25_000,
    creditsLabel: "25K credits / mo",
    users: "10 users",
    features: ["Everything in Personal", "Role based access control", "Workspace API keys and webhooks", "Email support"],
    cta: "Get started",
  },
  {
    id: "business",
    name: "Business",
    monthly: 500,
    storage: "5 TB storage",
    credits: 100_000,
    creditsLabel: "100K credits / mo",
    users: "Unlimited users",
    features: ["Everything in Team", "Security and compliance documents", "Onboarding help for your team", "Priority support"],
    cta: "Get started",
    featured: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthly: null,
    storage: "Bring the whole data lake",
    credits: null,
    creditsLabel: "Curiosity, uncapped",
    users: "Invite the whole org chart",
    features: [
      "Everything in Business",
      "SSO with SAML or OIDC",
      "SCIM provisioning",
      "SOC 2 Type II report",
      "Audit logs",
      "Uptime SLA",
      "Custom terms and invoicing",
      "Named support contact",
      "Security review and DPA",
    ],
    cta: "Contact sales",
  },
]

export const getPlan = (id: PlanId) => plans.find((p) => p.id === id)!

/** Yearly billing = pay for 10 months. Returns the effective monthly price. */
export const yearlyMonthly = (monthly: number) =>
  Math.round(((monthly * (12 - YEARLY_MONTHS_FREE)) / 12) * 100) / 100
