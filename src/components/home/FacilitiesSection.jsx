import { ArrowUpRight, Expand, Leaf, Sun } from "lucide-react"
import { Link } from "react-router-dom"
import { homePhotos } from "@/data/homeContent"
import { Reveal } from "@/components/shared/Motion"
import { PhotoFrame } from "./PhotoFrame"
import { SectionHeading } from "@/components/shared/SectionHeading"

export function FacilitiesSection() {
  return (
    <section className="bg-background py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Space to move" title="Room for the work that matters." description="Spaces for focused care and movement are an important part of the experience. The centre’s actual facilities will be described once verified." />
            <p className="max-w-xs text-xs leading-5 text-foreground/50 md:mb-1">Illustrative photography only. Replace with approved images and confirmed facility details.</p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal className="group relative min-h-[24rem] overflow-hidden rounded-[1.5rem] sm:min-h-[32rem]">
            <PhotoFrame src={homePhotos.studio.src} srcSet={homePhotos.studio.srcSet} sizes={homePhotos.studio.sizes} alt="A physiotherapist assisting a patient with a leg stretch during a clinic session. Illustrative stock photo." className="absolute inset-0 h-full" imageClassName="transition duration-700 group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:transform-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand/85 via-brand/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-background sm:p-9">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-brand/35 px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] backdrop-blur"><Expand aria-hidden="true" className="size-3.5" /> Movement space</span>
              <h3 className="mt-4 max-w-md font-heading text-2xl font-semibold tracking-tight sm:text-3xl">A place to practice the next step.</h3>
              <p className="mt-2 max-w-md text-sm leading-6 text-background/70">Illustrative rehabilitation studio photography; centre-specific spaces are not yet confirmed.</p>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <Reveal className="group relative min-h-[16rem] overflow-hidden rounded-[1.5rem] sm:min-h-[20rem] lg:min-h-0 lg:flex-1">
              <PhotoFrame src={homePhotos.training.src} srcSet={homePhotos.training.srcSet} sizes={homePhotos.training.sizes} alt="A physiotherapist crouching beside a patient during a floor stretching exercise. Illustrative stock photo." className="absolute inset-0 h-full" imageClassName="transition duration-700 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:transform-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand/80 via-brand/5 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 text-background">
                <div className="grid size-10 place-items-center rounded-full border border-white/25 bg-brand/35 backdrop-blur"><Sun aria-hidden="true" className="size-4 text-brand-light" /></div>
                <h3 className="mt-4 font-heading text-xl font-semibold">A thoughtful setting</h3>
                <p className="mt-1 text-xs text-background/70">Actual environment details to be confirmed.</p>
              </div>
            </Reveal>
            <div className="flex flex-col justify-between rounded-[1.5rem] bg-sage p-6 sm:col-span-2 sm:flex-row sm:items-center sm:gap-8 sm:p-8 lg:col-span-1 lg:flex-col lg:items-start">
              <div>
                <div className="grid size-11 place-items-center rounded-full bg-brand text-brand-light"><Leaf aria-hidden="true" className="size-5" /></div>
                <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-brand">Designed around movement.</h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-foreground/60">A visual direction for welcoming, movement-focused spaces. The clinic’s real facilities remain to be provided.</p>
              </div>
              <Link to="/about" className="group mt-6 inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:mt-0 lg:mt-7">
                About KINETIQ <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

