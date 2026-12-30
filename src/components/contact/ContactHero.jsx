import { ArrowDownRight, MessageCircleMore } from "lucide-react"
import { Reveal } from "@/components/shared/Motion"
import { contactHero } from "@/data/contactContent"

export function ContactHero() {
  return (
    <section className="relative isolate overflow-hidden bg-background">
      <div aria-hidden="true" className="absolute -right-40 -top-52 -z-10 size-[34rem] rounded-full border border-brand/10 sm:size-[48rem]" />
      <div aria-hidden="true" className="absolute right-0 top-0 -z-10 h-full w-[38%] bg-gradient-to-l from-sage/60 to-transparent" />
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-[1fr_auto] md:gap-14 lg:px-12 lg:py-24">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">{contactHero.eyebrow}</p>
          <h1 className="mt-5 max-w-[13ch] font-heading text-[clamp(2.8rem,6.5vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.07em] text-brand">{contactHero.title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-foreground/65 sm:text-lg sm:leading-8">{contactHero.description}</p>
          <a href="#appointment-form" className="group mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-background shadow-lg shadow-brand/10 transition hover:-translate-y-0.5 hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4 motion-reduce:transform-none motion-reduce:transition-none">
            View demo enquiry form
            <ArrowDownRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </a>
        </Reveal>

        <Reveal className="md:justify-self-end" delay={0.12}>
          <div className="relative grid size-44 place-items-center rounded-full border border-brand/10 bg-white/75 shadow-[0_30px_80px_-56px_rgba(18,60,53,0.5)] sm:size-56">
            <div aria-hidden="true" className="absolute inset-4 rounded-full border border-dashed border-brand/15" />
            <div className="relative grid size-20 place-items-center rounded-full bg-brand text-brand-light shadow-xl shadow-brand/15 sm:size-24">
              <MessageCircleMore aria-hidden="true" className="size-9 stroke-[1.4] sm:size-10" />
            </div>
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-brand/10 bg-background px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-brand/70">A demo enquiry</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

