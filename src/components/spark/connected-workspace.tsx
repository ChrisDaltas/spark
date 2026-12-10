"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { sourceIcons } from "@/components/spark/connect-sources"
import { ExampleWorkspace } from "@/components/spark/example-workspace"
import { SourceDialog } from "@/components/spark/source-dialog"
import { Button } from "@/components/ui/button"
import { Empty } from "@/components/ui/empty"
import { disconnect, useConnected } from "@/lib/connected"
import { getExample } from "@/lib/spark-examples"
import { connectLabel, getSource } from "@/lib/workspace"

/**
 * A connected source's page (decided Dec 9, 2026): the place you prompt that source, reached from
 * its item in the left nav. In the concept a sample plays the source's part, sized to what was
 * connected (one album of a photo library), and prompts spend free tries or credits, since
 * results from your own data aren't saved ones. Not connected yet: an offer to connect.
 */
export function ConnectedWorkspace({ id }: { id: string }) {
  const router = useRouter()
  const connected = useConnected()
  const [asking, setAsking] = React.useState(false)
  const source = getSource(id)
  const sample = source?.sample ? getExample(source.sample) : undefined
  const mine = connected?.find((c) => c.id === id)
  const example = React.useMemo(
    () =>
      sample && source && mine
        ? { ...sample, title: source.name, fileCount: mine.items ?? sample.fileCount, size: mine.album ? `${mine.album} album` : sample.size }
        : undefined,
    [sample, source, mine]
  )
  if (!source || !sample || connected === null) return <div className="flex-1" />
  if (!mine || !example) {
    const Icon = sourceIcons[source.kind]
    return (
      <Empty heading="h1" className="flex-1" icon={<Icon />} title={<>{source.name} isn&apos;t connected</>} description={source.what}>
        <Button onClick={() => setAsking(true)}>{connectLabel(source)}</Button>
        <SourceDialog source={asking ? source : null} onClose={() => setAsking(false)} />
      </Empty>
    )
  }
  return (
    <ExampleWorkspace
      key={`${id}:${mine.album ?? ""}`}
      example={example}
      own={{
        noun: source.noun,
        tryLimit: source.tryLimit,
        detail: [mine.from, mine.album ? `${mine.album} album · ${mine.items} items` : `${example.fileCount.toLocaleString("en-US")} files · ${example.size}`].filter(Boolean).join(" · "),
        onDisconnect: () => {
          disconnect(id)
          router.push("/spark")
        },
      }}
    />
  )
}
