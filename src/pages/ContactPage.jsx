import { Toaster } from "sonner"
import { ContactClosingCTA } from "@/components/contact/ContactClosingCTA"
import { ContactDetails } from "@/components/contact/ContactDetails"
import { ContactHero } from "@/components/contact/ContactHero"
import { EnquiryForm } from "@/components/contact/EnquiryForm"
import { LocationSection } from "@/components/contact/LocationSection"

export function ContactPage() {
  return (
    <>
      <Toaster position="top-right" richColors closeButton />
      <ContactHero />
      <ContactDetails />
      <EnquiryForm />
      <LocationSection />
      <ContactClosingCTA />
    </>
  )
}

