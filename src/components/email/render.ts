import { getEmail } from "@/components/email/emails"

/**
 * The email as the HTML a sending service would get. `base` makes every link absolute.
 * Next blocks a static react-dom/server import in app code, so the renderer loads on demand.
 */
export async function renderEmailHtml(id: string, base: string): Promise<string | null> {
  const email = getEmail(id)
  if (!email) return null
  const { renderToReadableStream } = await import("react-dom/server.edge")
  const stream = await renderToReadableStream(email.render(base))
  await stream.allReady
  return await new Response(stream).text()
}
