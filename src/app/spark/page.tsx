import { ExampleGallery, HomeComposer } from "@/components/spark/spark-home"

export default function SparkHome() {
  return (
    <main className="flex-1">
      <div className="mx-auto w-full max-w-[760px] px-5 pt-16 pb-14 sm:px-8 sm:pt-20">
        <p className="label-mono">Spark · no sign-up needed</p>
        <h1 className="mt-3 type-heading-xl">What do you want Graphon to remember?</h1>
        <p className="mt-3 mb-8 max-w-[560px] type-body text-muted-foreground">
          Ask across video, audio, PDFs and spreadsheets at once. Every answer shows where it came from.
        </p>
        <HomeComposer />
      </div>
      <div className="border-t border-foreground">
        <div className="wrap pt-10 pb-24">
          <ExampleGallery />
        </div>
      </div>
      <footer className="border-t">
        <p className="wrap py-6 label-mono">
          Concept by Chris Daltas. Not an official Graphon page. Examples, community names and answers are scripted.
        </p>
      </footer>
    </main>
  )
}
