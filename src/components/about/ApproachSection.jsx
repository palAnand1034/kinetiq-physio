import { ArrowUpRight, Check } from "lucide-react"
import { Link } from "react-router-dom"
import { Stagger, StaggerItem, Reveal } from "@/components/shared/Motion"
import { aboutJourney } from "@/data/aboutContent"
import { SectionHeading } from "@/components/shared/SectionHeading"

export function ApproachSection() {
  return (
    <section className="overflow-hidden bg-brand py-20 text-background sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
          <Reveal className="max-w-xl">
            <SectionHeading eyebrow="A considered journey" title="Four stages. One person at the centre." description="The path can shift with the person and their goals. These four stages are a guiding framework, not a fixed clinical protocol." light />
            <Link to="/contact#appointment-form" className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-light focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light">
              Ask about the approach <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
            </Link>
          </Reveal>
          <Stagger className="grid gap-3 sm:grid-cols-2">
            {aboutJourney.map((stage) => (
              <StaggerItem key={stage.number} className="h-full">
                <article className="group flex h-full flex-col rounded-[1.35rem] border border-background/10 bg-background/[0.045] p-5 transition duration-300 hover:border-brand-light/30 hover:bg-background/[0.08] sm:p-6 motion-reduce:transition-none">
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-full border border-brand-light/30 bg-brand text-xs font-bold text-brand-light transition-colors group-hover:bg-brand-light group-hover:text-brand motion-reduce:transition-none">{stage.number}</span>
                    <span className="h-px w-12 bg-brand-light/25 sm:w-16" />
                  </div>
                  <h3 className="mt-7 font-heading text-xl font-semibold tracking-tight sm:text-2xl">{stage.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-background/65">{stage.detail}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <div className="mt-7 flex items-start gap-2 text-xs leading-5 text-background/50"><Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-light" />Final care plans and treatment decisions are made by qualified clinicians with each person.</div>
      </div>
    </section>
  )
}

