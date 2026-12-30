import { ArrowUpRight, UserRound } from "lucide-react"
import { Link } from "react-router-dom"
import { Reveal, Stagger, StaggerItem } from "@/components/shared/Motion"
import { Card } from "@/components/ui/card"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { demoTherapists } from "@/data/aboutContent"

export function TeamProfilesSection() {
  return (
    <section className="bg-background py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="People behind the care · fictional demo profiles"
            title="A team concept built around listening."
            description="These sample profiles demonstrate the intended presentation only. The names, roles, and qualifications below are fictional and do not represent real clinicians."
          />
          <span className="w-fit shrink-0 rounded-full border border-brand/10 bg-white px-3 py-2 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-brand/65">All profiles are fictional</span>
        </Reveal>

        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {demoTherapists.map((therapist) => (
            <StaggerItem key={therapist.name} className="h-full">
              <Card className="group h-full rounded-[1.35rem] border border-brand/10 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-brand/25 hover:shadow-xl hover:shadow-brand/[0.06] motion-reduce:transform-none motion-reduce:transition-none sm:p-7">
                <div className="flex items-center gap-4">
                  <div aria-hidden="true" className="grid size-16 shrink-0 place-items-center rounded-[1.2rem] bg-sage font-heading text-lg font-bold tracking-tight text-brand sm:size-[4.5rem]">
                    {therapist.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-brand/55">Fictional sample</p>
                    <h3 className="mt-1 font-heading text-lg font-semibold leading-tight tracking-tight text-foreground sm:text-xl">{therapist.name}</h3>
                  </div>
                </div>
                <p className="mt-6 text-sm font-semibold leading-5 text-brand">{therapist.role}</p>
                <div className="mt-4 space-y-3 border-t border-brand/10 pt-4 text-sm leading-6 text-foreground/65">
                  <p><span className="font-semibold text-foreground">Focus:</span> {therapist.specialty}</p>
                  <p><span className="font-semibold text-foreground">Qualification:</span> {therapist.qualification}</p>
                </div>
                <div className="mt-5 flex items-center gap-2 text-xs font-medium text-foreground/45">
                  <UserRound aria-hidden="true" className="size-4" />
                  Text profile only · no real portrait
                </div>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>

        <Link to="/contact#appointment-form" className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
          Ask about an appointment <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
        </Link>
      </div>
    </section>
  )
}
