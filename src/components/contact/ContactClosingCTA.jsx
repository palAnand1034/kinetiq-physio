import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/shared/Motion"

export function ContactClosingCTA() {
  return (
    <section className="bg-background px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
      <Reveal className="mx-auto max-w-[1440px] overflow-hidden rounded-[1.5rem] bg-brand px-6 py-12 text-brand-light sm:px-10 sm:py-16 lg:px-16 lg:py-20">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-light/65">Your next step</p>
            <h2 className="mt-4 font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.05em] sm:text-4xl lg:text-5xl">Try a thoughtful first step.</h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-brand-light/70 sm:text-base sm:leading-7">Use the demo enquiry form to share a sample message and see its local validation and feedback.</p>
          </div>
          <a href="#appointment-form" className="inline-flex min-h-12 w-fit items-center justify-center gap-2 rounded-full bg-brand-light px-6 py-3 text-sm font-semibold text-brand transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light focus-visible:ring-offset-4 focus-visible:ring-offset-brand motion-reduce:transform-none motion-reduce:transition-none">
            Open demo enquiry form <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </Reveal>
    </section>
  )
}
