import { ArrowUpRight, MapPinned } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Reveal } from "@/components/shared/Motion"
import { locationPlaceholder } from "@/data/contactContent"

export function LocationSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-stretch lg:gap-12 lg:px-12">
        <Reveal className="flex flex-col justify-center py-3">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">{locationPlaceholder.eyebrow}</p>
          <h2 className="mt-5 max-w-lg font-heading text-3xl font-semibold leading-[1.08] tracking-[-0.05em] text-foreground sm:text-4xl lg:text-5xl">{locationPlaceholder.title}</h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-foreground/65">{locationPlaceholder.description}</p>
          <a href="#contact-details" className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-semibold text-brand underline decoration-brand/25 underline-offset-4 transition hover:decoration-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4 motion-reduce:transition-none">
            Review the sample contact details <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </Reveal>
        <Reveal delay={0.1}>
          <Card className="relative flex min-h-[17rem] items-center justify-center overflow-hidden rounded-[1.5rem] border border-brand/10 bg-sage p-6 sm:min-h-[21rem] lg:min-h-full">
            <div aria-hidden="true" className="absolute inset-0 opacity-50 [background-image:linear-gradient(rgba(18,60,53,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(18,60,53,.08)_1px,transparent_1px)] [background-size:34px_34px]" />
            <div aria-hidden="true" className="absolute left-[18%] top-[20%] size-40 rounded-full border border-brand/10 sm:size-56" />
            <div aria-hidden="true" className="absolute bottom-[8%] right-[10%] size-48 rounded-full border border-brand/10 sm:size-64" />
            <div className="relative max-w-sm rounded-2xl border border-white/80 bg-background/95 px-6 py-7 text-center shadow-xl shadow-brand/[0.07]">
              <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-brand text-brand-light"><MapPinned aria-hidden="true" className="size-5" /></span>
              <p className="mt-4 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-brand/60">Fictional demo address</p>
              <p className="mt-2 font-heading text-lg font-semibold tracking-tight text-foreground">Sample details only · no real clinic</p>
              <p className="mt-2 text-xs leading-5 text-foreground/55">This is a decorative illustration, not a map or real destination.</p>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}
