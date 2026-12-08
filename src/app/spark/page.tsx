import { Suspense } from "react"
import { SparkHome } from "@/components/spark/spark-home"
import { getMode } from "@/lib/spark-modes"

/** The home in the mode named by ?mode (ask, search, research). Ask is the default. */
async function Home({ searchParams }: { searchParams: PageProps<"/spark">["searchParams"] }) {
  const { mode } = await searchParams
  const m = getMode(typeof mode === "string" ? mode : undefined)
  return <SparkHome key={m.id} mode={m.id} />
}

export default function SparkHomePage({ searchParams }: PageProps<"/spark">) {
  return (
    <Suspense fallback={<SparkHome />}>
      <Home searchParams={searchParams} />
    </Suspense>
  )
}
