import { AboutHero } from "@/components/about/AboutHero"
import { ApproachSection } from "@/components/about/ApproachSection"
import { ClinicDetailsSection } from "@/components/about/ClinicDetailsSection"
import { PhilosophySection } from "@/components/about/PhilosophySection"
import { TeamProfilesSection } from "@/components/about/TeamProfilesSection"
import { ValuesSection } from "@/components/about/ValuesSection"
import { AppointmentCTA } from "@/components/home/AppointmentCTA"

export function AboutPage() {
  return (
    <>
      <AboutHero />
      <PhilosophySection />
      <ApproachSection />
      <ValuesSection />
      <ClinicDetailsSection />
      <TeamProfilesSection />
      <AppointmentCTA />
    </>
  )
}


