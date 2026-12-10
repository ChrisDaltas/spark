import { SampleGallery } from "@/components/spark/spark-home"

/** Sample data: every sandbox of real files to try Spark on, full width. "Sample data" in the nav. */
export default function ExplorePage() {
  return (
    <div className="mx-auto w-full max-w-[1400px] px-5 pt-8 pb-16 sm:px-8">
      <h1 className="type-heading-lg">Sample data</h1>
      <p className="mt-1 mb-6 type-body-sm text-muted-foreground">Real files to play with, and ideas for your own. Free to try.</p>
      <SampleGallery wide />
    </div>
  )
}
