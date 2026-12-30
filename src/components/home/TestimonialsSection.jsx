import { Quote } from "lucide-react"
import { Reveal } from "@/components/shared/Motion"
import { SectionHeading } from "@/components/shared/SectionHeading"

export function TestimonialsSection() {
  return (
    <section className="overflow-hidden bg-[#F1F3EB] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mx-auto max-w-4xl text-center">
          <div className="mx-auto grid size-12 place-items-center rounded-full bg-brand text-brand-light"><Quote aria-hidden="true" className="size-5" /></div>
          <SectionHeading eyebrow="In their own words" title="The experience should speak for itself." className="mx-auto mt-7" />
          <div className="mx-auto mt-8 max-w-2xl rounded-[1.5rem] border border-brand/10 bg-background/75 px-6 py-8 sm:px-10 sm:py-10">
            <span className="inline-flex rounded-full border border-brand/15 bg-sage px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.15em] text-brand">Genuine reviews needed</span>
            <p className="mt-5 font-heading text-xl font-medium leading-8 tracking-tight text-foreground/75 sm:text-2xl sm:leading-9">Patient feedback will appear here once authentic, approved testimonials are provided by the centre.</p>
            <p className="mt-5 text-xs leading-5 text-foreground/45">No patient names, quotes, or outcomes are currently published.</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

