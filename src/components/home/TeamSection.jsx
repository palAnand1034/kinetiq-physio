import { ArrowUpRight, BadgeCheck, UserRoundCheck } from "lucide-react"
import { Link } from "react-router-dom"
import { Reveal } from "@/components/shared/Motion"
import { SectionHeading } from "@/components/shared/SectionHeading"

const pendingDetails = [
  { icon: UserRoundCheck, label: "Clinician names and portraits" },
  { icon: BadgeCheck, label: "Verified specialties and qualifications" },
]

export function TeamSection() {
  return (
    <section className="overflow-hidden bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-end gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal className="max-w-2xl">
            <SectionHeading
              eyebrow="People behind the care"
              title="Movement is personal. So is the support around it."
              description="We’ll introduce the KINETIQ clinicians here when the centre shares their approved profiles. Until then, the focus stays on the kind of experience this brand is being built to represent: thoughtful, clear, and human."
            />
            <Link to="/about" className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-brand focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
              Explore the KINETIQ approach
              <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
            </Link>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative isolate overflow-hidden rounded-[1.6rem] bg-brand p-6 text-background sm:p-9 lg:p-10">
              <div aria-hidden="true" className="absolute -right-16 -top-28 -z-10 size-64 rounded-full border border-brand-light/15 sm:-right-12 sm:size-80" />
              <div aria-hidden="true" className="absolute -bottom-40 right-16 -z-10 size-80 rounded-full border border-brand-light/10" />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-background/15 bg-background/[0.06] px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-brand-light">
                  <span className="size-1.5 rounded-full bg-brand-light" />
                  Team profiles in progress
                </span>
                <span className="font-heading text-xs font-semibold tracking-[0.18em] text-background/35">KINETIQ / PEOPLE</span>
              </div>

              <div className="mt-10 grid gap-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:gap-6 lg:mt-14">
                <div className="max-w-md">
                  <p className="font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.05em] sm:text-4xl">Good care begins with a conversation.</p>
                  <p className="mt-4 text-sm leading-6 text-background/65">Names, portraits, specialties, and qualifications will be added when verified details are provided by the clinic.</p>
                </div>
                <div aria-hidden="true" className="hidden size-24 place-items-center rounded-full border border-brand-light/25 bg-brand-light/10 text-brand-light sm:grid lg:size-28">
                  <UserRoundCheck className="size-10 stroke-[1.2] lg:size-12" />
                </div>
              </div>

              <div className="mt-8 grid gap-3 border-t border-background/15 pt-5 sm:grid-cols-2 sm:gap-5">
                {pendingDetails.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-start gap-3 text-xs leading-5 text-background/65">
                    <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-light" />
                    <span>{label}<span className="mt-0.5 block text-background/60">Awaiting confirmed clinic information</span></span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

