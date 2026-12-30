import { Activity, ArrowUpRight, Award, Building2, HeartPulse, ShieldCheck } from "lucide-react"
import { Link } from "react-router-dom"
import { Reveal, Stagger, StaggerItem } from "@/components/shared/Motion"
import { aboutDetails } from "@/data/aboutContent"
import { SectionHeading } from "@/components/shared/SectionHeading"

const detailIcons = {
  experience: Award,
  services: Activity,
  treatment: HeartPulse,
  facilities: Building2,
  why: ShieldCheck,
}

export function ClinicDetailsSection() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="The KINETIQ approach · demo content"
            title="A thoughtful plan, shaped around real life."
            description="The details below are fictional demonstration content for the KINETIQ concept. They show how the centre’s expertise, services, methods, and patient-care approach could be presented."
          />
        </Reveal>
        <Stagger className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16">
          {aboutDetails.map((item) => {
            const Icon = detailIcons[item.icon]
            return (
              <StaggerItem key={item.number}>
                <article className="group flex h-full gap-4 rounded-[1.3rem] border border-brand/10 bg-background p-5 transition-colors duration-300 hover:border-brand/25 sm:gap-5 sm:p-7 motion-reduce:transition-none">
                  <div className="grid size-11 shrink-0 place-items-center rounded-full bg-sage text-brand transition-colors group-hover:bg-brand group-hover:text-brand-light motion-reduce:transition-none">
                    <Icon aria-hidden="true" className="size-5" strokeWidth={1.7} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-heading text-[0.62rem] font-bold tracking-[0.17em] text-brand/45">{item.number}</span>
                      <span className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-brand/60">{item.status}</span>
                    </div>
                    <h3 className="mt-2 font-heading text-lg font-semibold tracking-tight text-foreground sm:text-xl">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-foreground/60">{item.detail}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {item.items.map((detail) => (
                        <li key={detail} className="rounded-full border border-brand/10 bg-white px-3 py-1.5 text-xs leading-4 text-brand/75">{detail}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </StaggerItem>
            )
          })}
        </Stagger>
        <Link to="/contact#appointment-form" className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
          View demo enquiry form <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
        </Link>
      </div>
    </section>
  )
}

