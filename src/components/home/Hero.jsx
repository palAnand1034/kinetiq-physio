import { ArrowDownRight, ArrowUpRight, MoveUpRight } from "lucide-react"
import { Link } from "react-router-dom"
import { homePhotos } from "@/data/homeContent"
import { Reveal } from "@/components/shared/Motion"
import { PhotoFrame } from "./PhotoFrame"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-52 size-[34rem] rounded-full border border-brand/5 sm:size-[48rem]" />
      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-full w-[42%] bg-gradient-to-l from-sage/60 to-transparent" />
      <div className="relative mx-auto grid min-h-[42rem] max-w-[1440px] items-center gap-12 px-5 pb-16 pt-10 sm:px-8 md:min-h-[48rem] md:grid-cols-[1.02fr_0.98fr] md:gap-8 md:py-16 lg:px-12 lg:py-20">
        <Reveal className="relative z-10 max-w-2xl" delay={0.04}>
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/10 bg-white/70 px-3.5 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-brand shadow-sm">
            <span className="size-1.5 rounded-full bg-brand" />
            Physiotherapy · Rehabilitation
          </div>
          <h1 className="mt-7 font-heading text-[clamp(2.75rem,7.4vw,6.25rem)] font-semibold leading-[0.96] tracking-[-0.075em] text-brand">
            <span className="block">Move with</span>
            <span className="block text-foreground">more ease.</span>
            <span className="mt-2 block text-[0.76em] leading-[1.04]">Return to what</span>
            <span className="block text-[0.76em] leading-[1.04]">moves you.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-foreground/65 sm:text-lg sm:leading-8">
            A considered approach to movement and rehabilitation starts by understanding what matters to you, then finding a clear path forward.
          </p>
          <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
            <Link to="/contact#appointment-form" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-background shadow-lg shadow-brand/10 transition duration-200 hover:-translate-y-0.5 hover:bg-brand/90 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4 motion-reduce:transform-none motion-reduce:transition-none">
              Start a conversation
              <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
            </Link>
            <a href="#services" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brand/15 bg-background/80 px-6 py-3 text-sm font-semibold text-brand transition hover:border-brand/35 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4">
              Explore our approach
              <ArrowDownRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </a>
          </div>
          <div className="mt-10 flex items-center gap-3 text-xs font-medium text-foreground/50">
            <span className="grid size-8 place-items-center rounded-full bg-brand-light/70 text-brand"><MoveUpRight aria-hidden="true" className="size-4" /></span>
            Move better. Live stronger.
          </div>
        </Reveal>

        <Reveal className="relative mx-auto w-full max-w-[37rem] md:ml-auto" delay={0.16}>
          <div className="relative p-2 sm:p-3">
            <div aria-hidden="true" className="absolute -left-2 top-[12%] z-10 size-20 rounded-full bg-brand-light/80 blur-2xl sm:-left-5 sm:size-28" />
            <PhotoFrame src={homePhotos.hero.src} srcSet={homePhotos.hero.srcSet} sizes={homePhotos.hero.sizes} alt="A physiotherapist instructing a patient during a back exercise in a clinic. Illustrative stock photo." caption="Illustrative stock photo" priority className="relative aspect-[0.9] overflow-hidden rounded-[2rem] shadow-[0_36px_90px_-45px_rgba(18,60,53,0.5)] sm:aspect-[1.04] md:aspect-[0.86]" imageClassName="scale-[1.02] object-[center_38%]" />
            <div className="absolute bottom-7 left-0 z-10 max-w-[15rem] rounded-2xl border border-white/70 bg-background/95 p-4 shadow-xl shadow-brand/10 backdrop-blur sm:bottom-10 sm:-left-5 sm:p-5">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-brand/60">KINETIQ philosophy</p>
              <p className="mt-2 font-heading text-lg font-semibold leading-tight tracking-tight text-brand">Care that meets you in motion.</p>
            </div>
            <div className="absolute right-1 top-6 z-10 rounded-full border border-white/60 bg-brand px-4 py-2 text-xs font-medium text-background shadow-lg sm:right-0 sm:top-10">
              Move with intention
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

