import { ArrowUpRight, MoveRight } from "lucide-react"
import { Link } from "react-router-dom"
import { Reveal } from "@/components/shared/Motion"

export function AppointmentCTA() {
  return (
    <section className="bg-background px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <Reveal className="relative mx-auto max-w-[1392px] overflow-hidden rounded-[1.75rem] bg-brand px-6 py-12 text-background sm:px-10 sm:py-16 lg:px-16 lg:py-20">
        <div aria-hidden="true" className="absolute -right-20 -top-44 size-[26rem] rounded-full border border-brand-light/15 sm:-right-10 sm:size-[36rem]" />
        <div aria-hidden="true" className="absolute -right-5 bottom-[-14rem] size-[24rem] rounded-full bg-brand-light/10 blur-3xl sm:right-24 sm:size-[30rem]" />
        <div className="relative grid items-end gap-8 lg:grid-cols-[1fr_auto] lg:gap-12">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-light">Your next step</p>
            <h2 className="mt-5 font-heading text-3xl font-semibold leading-[1.06] tracking-[-0.05em] sm:text-4xl lg:text-6xl">Let’s talk about what movement means to you.</h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-background/70 sm:text-lg sm:leading-8">Preview the illustrative enquiry form. It does not contact a clinic, send information, or book an appointment.</p>
          </div>
          <Link to="/contact#appointment-form" className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-brand-light px-6 py-3 text-sm font-semibold text-brand shadow-lg shadow-black/10 transition duration-200 hover:-translate-y-0.5 hover:bg-[#C8EBD9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background focus-visible:ring-offset-4 focus-visible:ring-offset-brand motion-reduce:transform-none motion-reduce:transition-none">
            Open demo enquiry form
            <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
          </Link>
        </div>
        <div className="relative mt-10 flex items-center gap-2 border-t border-background/15 pt-5 text-xs font-medium text-background/55 sm:mt-12">
          <MoveRight aria-hidden="true" className="size-4 text-brand-light" />
          KINETIQ · Move better. Live stronger.
        </div>
      </Reveal>
    </section>
  )
}

