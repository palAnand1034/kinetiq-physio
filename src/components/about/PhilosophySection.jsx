import { ArrowUpRight, Compass, Sparkles } from "lucide-react"
import { Link } from "react-router-dom"
import { Reveal } from "@/components/shared/Motion"
import { homePhotos } from "@/data/homeContent"
import { aboutPhilosophy, aboutStatements } from "@/data/aboutContent"
import { PhotoFrame } from "@/components/home/PhotoFrame"

const statementIcons = [Compass, Sparkles]

export function PhilosophySection() {
  return (
    <section id="philosophy" className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 md:grid-cols-[1.02fr_0.98fr] md:gap-12 lg:gap-20 lg:px-12">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">{aboutPhilosophy.eyebrow}</p>
          <h2 className="mt-5 font-heading text-3xl font-semibold leading-[1.06] tracking-[-0.055em] text-foreground sm:text-4xl lg:text-[3.5rem]">{aboutPhilosophy.title}</h2>
          <p className="mt-6 text-base leading-7 text-foreground/65 sm:text-lg sm:leading-8">{aboutPhilosophy.description}</p>
          <p className="mt-4 text-sm leading-6 text-foreground/50">{aboutPhilosophy.supporting}</p>
          <Link to="/contact#appointment-form" className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-brand focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
            Start with a conversation <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
          </Link>
        </Reveal>

        <Reveal className="relative mx-auto w-full max-w-[36rem]" delay={0.12}>
          <div className="relative p-2 sm:p-3">
            <PhotoFrame
              src={homePhotos.studio.src}
              srcSet={homePhotos.studio.srcSet}
              sizes={homePhotos.studio.sizes}
              alt="A physiotherapist assisting a patient with a leg stretch during a clinic session. Illustrative stock photo."
              className="aspect-[1.03] overflow-hidden rounded-[1.7rem] sm:aspect-[1.08]"
              imageClassName="object-[center_46%]"
            />
            <p className="mt-2 text-right text-[0.62rem] font-medium text-foreground/45">Illustrative stock photo</p>
            <div className="relative z-10 mt-4 grid gap-3 sm:-mt-16 sm:-left-5 sm:grid-cols-2">
              {aboutStatements.map((statement, index) => {
                const Icon = statementIcons[index]
                return (
                  <div key={statement.label} className="rounded-2xl border border-brand/10 bg-background/96 p-4 shadow-lg shadow-brand/10 backdrop-blur-sm sm:p-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-brand/60">{statement.label}</span>
                      <Icon aria-hidden="true" className="size-4 text-brand" />
                    </div>
                    <p className="mt-3 font-heading text-base font-semibold leading-tight tracking-tight text-foreground">{statement.title}</p>
                    <p className="mt-1.5 text-xs leading-5 text-foreground/55">{statement.detail}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

