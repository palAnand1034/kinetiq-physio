import { AppointmentCTA } from "@/components/home/AppointmentCTA"
import { ApproachSection } from "@/components/home/ApproachSection"
import { FacilitiesSection } from "@/components/home/FacilitiesSection"
import { Hero } from "@/components/home/Hero"
import { IntroSection } from "@/components/home/IntroSection"
import { ServicesSection } from "@/components/home/ServicesSection"
import { TeamSection } from "@/components/home/TeamSection"
import { TestimonialsSection } from "@/components/home/TestimonialsSection"

export function HomePage() {
  return (
    <>
      <Hero />
      <IntroSection />
      <ServicesSection />
      <ApproachSection />
      <TeamSection />
      <FacilitiesSection />
      <TestimonialsSection />
      <AppointmentCTA />
    </>
  )
}

