import { renderEmailHtml } from "@/components/email/render"

// The raw email, as it would be sent. The preview page shows it in an iframe; open it alone
// to copy the HTML.
export async function GET(request: Request, ctx: RouteContext<"/emails/[id]/html">) {
  const { id } = await ctx.params
  const html = await renderEmailHtml(id, new URL(request.url).origin)
  if (!html) return new Response("No such email", { status: 404 })
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } })
}
