import { HandHeart, HeartHandshake, MoveUpRight, PersonStanding } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Reveal, Stagger, StaggerItem } from "@/components/shared/Motion"
import { aboutValues } from "@/data/aboutContent"
import { SectionHeading } from "@/components/shared/SectionHeading"

const valueIcons = {
  person: PersonStanding,
  heart: HandHeart,
  hands: HeartHandshake,
  growth: MoveUpRight,
}

export function ValuesSection() {
  return (
    <section className="bg-background py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="What guides the work" title="Care with intention in every step." description="These are the working KINETIQ brand values. They are not a statement of clinic policies or verified clinical practices." />
          <p className="max-w-xs text-xs leading-5 text-foreground/50 md:mb-1">A design direction for the centre, to be confirmed with the clinic.</p>
        </Reveal>
        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {aboutValues.map((value, index) => {
            const Icon = valueIcons[value.icon]
            return (
              <StaggerItem key={value.title} className="h-full">
                <Card className="group h-full rounded-[1.3rem] border border-brand/10 bg-white p-6 shadow-[0_4px_24px_-20px_rgba(18,60,53,0.22)] transition duration-300 hover:-translate-y-1 hover:border-brand/25 hover:shadow-[0_22px_48px_-32px_rgba(18,60,53,0.38)] motion-reduce:transform-none motion-reduce:transition-none sm:p-7">
                  <div className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-sage text-brand transition-colors group-hover:bg-brand group-hover:text-brand-light motion-reduce:transition-none"><Icon aria-hidden="true" className="size-5" strokeWidth={1.7} /></span>
                    <span className="font-heading text-xs font-semibold tracking-[0.16em] text-brand/40">0{index + 1}</span>
                  </div>
                  <h3 className="mt-8 font-heading text-xl font-semibold tracking-tight text-foreground">{value.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-foreground/60">{value.description}</p>
                </Card>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}

