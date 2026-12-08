import type { Metadata } from "next"
import { CommunityGallery } from "@/components/spark/spark-home"

export const metadata: Metadata = { title: "Explore" }

export default function ExplorePage() {
  return (
    <main className="flex-1 px-5 pt-10 pb-20 sm:px-8">
      <div className="mx-auto grid w-full max-w-[1400px] gap-8">
        <header className="grid gap-2">
          <p className="label-mono">Community · no account needed</p>
          <h1 className="type-heading-xl">Explore</h1>
          <p className="max-w-[560px] type-body text-muted-foreground">
            Datasets people have shared, each with a first answer you can open for free. The credit count is what the author
            spent making it.
          </p>
        </header>
        <CommunityGallery wide />
        <p className="label-mono">Concept. Examples, community names and answers are scripted.</p>
      </div>
    </main>
  )
}
