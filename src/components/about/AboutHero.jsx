import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"
import { Reveal } from "@/components/shared/Motion"
import { homePhotos } from "@/data/homeContent"
import { aboutHero } from "@/data/aboutContent"
import { PhotoFrame } from "@/components/home/PhotoFrame"

export function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden bg-background">
      <div aria-hidden="true" className="absolute -right-36 -top-40 -z-10 size-[30rem] rounded-full border border-brand/10 sm:size-[44rem]" />
      <div aria-hidden="true" className="absolute right-0 top-0 -z-10 h-full w-[36%] bg-gradient-to-l from-sage/70 to-transparent" />
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 pb-16 pt-12 sm:px-8 md:grid-cols-[1fr_0.9fr] md:gap-8 md:py-20 lg:gap-16 lg:px-12 lg:py-24">
        <Reveal className="relative z-10 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">{aboutHero.eyebrow}</p>
          <h1 className="mt-6 max-w-[13ch] font-heading text-[clamp(2.9rem,6.6vw,5.75rem)] font-semibold leading-[0.97] tracking-[-0.07em] text-brand">
            <span className="block">Movement is</span>
            <span className="block text-foreground">personal.</span>
            <span className="mt-2 block text-[0.78em] leading-[1.04]">So is the care</span>
            <span className="block text-[0.78em] leading-[1.04]">behind it.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-foreground/65 sm:text-lg sm:leading-8">{aboutHero.description}</p>
          <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
            <Link to="/contact#appointment-form" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-background shadow-lg shadow-brand/10 transition hover:-translate-y-0.5 hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4 motion-reduce:transform-none motion-reduce:transition-none">
              View demo enquiry form <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
            </Link>
            <a href="#philosophy" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brand/15 bg-background/85 px-6 py-3 text-sm font-semibold text-brand transition hover:border-brand/30 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4 motion-reduce:transition-none">
              Our philosophy <ArrowDownRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </a>
          </div>
        </Reveal>

        <Reveal className="relative mx-auto w-full max-w-[35rem] md:ml-auto" delay={0.14}>
          <div className="relative p-2 sm:p-3">
            <div aria-hidden="true" className="absolute -bottom-3 -left-5 z-0 size-24 rounded-full bg-brand-light/80 blur-2xl sm:size-36" />
            <PhotoFrame
              src={homePhotos.training.src}
              srcSet={homePhotos.training.srcSet}
              sizes={homePhotos.training.sizes}
              alt="A physiotherapist crouching beside a patient during a floor stretching exercise. Illustrative stock photo."
              caption="Illustrative stock photo"
              priority
              className="relative z-10 aspect-[0.9] overflow-hidden rounded-[2rem] shadow-[0_36px_90px_-45px_rgba(18,60,53,0.5)] sm:aspect-[1.02] md:aspect-[0.88]"
              imageClassName="object-[center_38%]"
            />
            <div className="absolute -bottom-1 right-0 z-20 max-w-[14rem] rounded-2xl border border-white/70 bg-background/95 p-4 shadow-xl shadow-brand/10 backdrop-blur sm:-right-4 sm:bottom-5 sm:p-5">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-brand/55">KINETIQ / ABOUT</p>
              <p className="mt-2 font-heading text-lg font-semibold leading-tight tracking-tight text-brand">A journey shaped around you.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

