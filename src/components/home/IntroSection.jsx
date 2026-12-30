import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"
import { homePhotos } from "@/data/homeContent"
import { Reveal } from "@/components/shared/Motion"
import { PhotoFrame } from "./PhotoFrame"

export function IntroSection() {
  return (
    <section className="overflow-hidden bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 md:grid-cols-[0.92fr_1.08fr] md:gap-14 lg:gap-24 lg:px-12">
        <Reveal className="relative mx-auto w-full max-w-[35rem] md:mx-0">
          <div aria-hidden="true" className="absolute -bottom-5 -left-5 z-0 size-32 rounded-full bg-brand-light/70 sm:-bottom-8 sm:-left-8 sm:size-48" />
          <PhotoFrame src={homePhotos.introduction.src} srcSet={homePhotos.introduction.srcSet} sizes={homePhotos.introduction.sizes} alt="A physiotherapist assisting a patient with a leg stretch on a treatment table. Illustrative stock photo." caption="Illustrative stock photo" className="relative z-10 aspect-[0.96] rounded-[1.75rem] sm:aspect-[1.08]" imageClassName="object-[center_42%]" />
          <div className="absolute -right-2 bottom-6 z-20 max-w-[11rem] rounded-2xl bg-brand p-4 text-background shadow-xl sm:-right-5 sm:bottom-10 sm:max-w-[13rem] sm:p-5">
            <p className="font-heading text-2xl font-semibold tracking-tight text-brand-light">Move</p>
            <p className="mt-1 text-xs leading-5 text-background/75">with care, clarity, and a plan shaped around you.</p>
          </div>
        </Reveal>

        <Reveal className="max-w-2xl" delay={0.1}>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">A more considered way forward</p>
          <h2 className="mt-5 font-heading text-3xl font-semibold leading-[1.08] tracking-[-0.05em] text-foreground sm:text-4xl lg:text-[3.5rem]">
            Your movement is personal. <span className="text-brand/65">Your care should be, too.</span>
          </h2>
          <p className="mt-6 text-base leading-7 text-foreground/65 sm:text-lg sm:leading-8">
            KINETIQ is built around a simple idea: meaningful progress begins with listening. We want every step, stretch, and return to activity to feel clear, purposeful, and connected to what matters in your life.
          </p>
          <p className="mt-4 text-sm leading-6 text-foreground/55">
            This introduction describes the KINETIQ design direction; centre history, services, and care details will be confirmed with the clinic.
          </p>
          <Link to="/about" className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
            Discover our approach <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

