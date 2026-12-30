import { ArrowUpRight, Activity, HandHeart, ScanLine, Sparkles } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { serviceCards } from "@/data/homeContent"
import { Reveal, Stagger, StaggerItem } from "@/components/shared/Motion"
import { SectionHeading } from "@/components/shared/SectionHeading"

const icons = { scan: ScanLine, hand: HandHeart, activity: Activity, arrow: Sparkles }

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-24 bg-background py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow="Support in motion" title="A path that starts with you." description="Thoughtful care can take many forms. These illustrative categories show the kinds of support a rehabilitation journey may include." />
            <p className="max-w-xs border-l border-brand/20 pl-4 text-xs leading-5 text-foreground/50 md:mb-1">Examples only. The centre’s confirmed services and availability are still to be provided.</p>
          </div>
        </Reveal>
        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {serviceCards.map((service) => {
            const Icon = icons[service.icon]
            return (
              <StaggerItem key={service.number} className="h-full">
                <Card className="group h-full rounded-[1.35rem] border border-brand/10 bg-white px-0 py-0 shadow-[0_4px_24px_-20px_rgba(18,60,53,0.25)] transition duration-300 hover:-translate-y-1 hover:border-brand/20 hover:shadow-[0_22px_48px_-30px_rgba(18,60,53,0.4)] motion-reduce:transform-none motion-reduce:transition-none">
                  <CardHeader className="px-6 pb-0 pt-6 sm:px-7 sm:pt-7">
                    <div className="flex items-start justify-between">
                      <span className="grid size-12 place-items-center rounded-2xl bg-sage text-brand transition duration-300 group-hover:bg-brand group-hover:text-brand-light">
                        <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
                      </span>
                      <span className="font-heading text-xs font-semibold tracking-[0.16em] text-brand/40">{service.number}</span>
                    </div>
                    <CardTitle className="mt-7 font-heading text-xl font-semibold tracking-tight text-foreground">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex h-full flex-col px-6 pb-6 pt-3 sm:px-7 sm:pb-7">
                    <p className="text-sm leading-6 text-foreground/60">{service.description}</p>
                    <div aria-hidden="true" className="mt-7 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-brand/65">
                      Personal by design <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </CardContent>
                </Card>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}

