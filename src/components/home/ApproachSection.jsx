import { ArrowUpRight, Check } from "lucide-react"
import { Link } from "react-router-dom"
import { careSteps } from "@/data/homeContent"
import { Reveal, Stagger, StaggerItem } from "@/components/shared/Motion"
import { SectionHeading } from "@/components/shared/SectionHeading"

export function ApproachSection() {
  return (
    <section className="overflow-hidden bg-brand py-20 text-background sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="relative">
            <div aria-hidden="true" className="absolute -left-32 -top-28 size-72 rounded-full border border-brand-light/10 sm:size-96" />
            <div className="relative">
              <SectionHeading eyebrow="The journey" title="Good care has a rhythm." description="A clear, collaborative process can make the next step feel easier to understand. The details always depend on the individual and the clinician’s guidance." light />
              <Link to="/about" className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-light focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light">
                Learn about our approach <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
              </Link>
            </div>
          </Reveal>
          <Stagger className="relative">
            <div aria-hidden="true" className="absolute bottom-5 left-[1.35rem] top-5 w-px bg-background/15" />
            <div className="space-y-3">
              {careSteps.map((step) => (
                <StaggerItem key={step.number}>
                  <article className="group relative grid grid-cols-[2.8rem_1fr] gap-4 rounded-2xl border border-background/10 bg-background/[0.035] p-4 transition-colors duration-300 hover:border-brand-light/30 hover:bg-background/[0.07] sm:grid-cols-[3.4rem_1fr] sm:gap-5 sm:p-5">
                    <div className="relative z-10 grid size-11 place-items-center rounded-full border border-brand-light/30 bg-brand text-brand-light transition duration-300 group-hover:bg-brand-light group-hover:text-brand sm:size-12">
                      <span className="font-heading text-xs font-bold">{step.number}</span>
                    </div>
                    <div className="py-0.5">
                      <h3 className="font-heading text-lg font-semibold tracking-tight sm:text-xl">{step.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-background/65">{step.detail}</p>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs text-background/50"><Check aria-hidden="true" className="size-4 text-brand-light" /> A guide to the journey, not a clinical promise.</div>
          </Stagger>
        </div>
      </div>
    </section>
  )
}

