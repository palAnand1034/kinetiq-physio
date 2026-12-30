import { Briefcase, Camera, Clock3, Mail, MapPin, PhoneCall, Users } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Reveal, Stagger, StaggerItem } from "@/components/shared/Motion"
import { contactDetails, contactSocialLinks } from "@/data/contactContent"
import { SectionHeading } from "@/components/shared/SectionHeading"

const detailIcons = { phone: PhoneCall, email: Mail, location: MapPin, clock: Clock3 }
const socialIcons = { camera: Camera, community: Users, work: Briefcase }

export function ContactDetails() {
  return (
    <section id="contact-details" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Contact details · fictional demo" title="Sample details for this concept." description="These example contact details are fictional and are included to demonstrate the finished layout. They do not identify a real clinic." />
          <p className="max-w-xs text-xs leading-5 text-foreground/50 md:mb-1">Demo information only · please do not use for real appointments.</p>
        </Reveal>
        <Stagger className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {contactDetails.map((item) => {
            const Icon = detailIcons[item.icon]
            return (
              <StaggerItem key={item.label} className="h-full">
                <Card className="group h-full rounded-[1.25rem] border border-brand/10 bg-background p-5 transition duration-300 hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-lg hover:shadow-brand/[0.06] motion-reduce:transform-none motion-reduce:transition-none sm:p-6">
                  <span className="grid size-11 place-items-center rounded-2xl bg-sage text-brand transition-colors group-hover:bg-brand group-hover:text-brand-light motion-reduce:transition-none">
                    <Icon aria-hidden="true" className="size-5" strokeWidth={1.7} />
                  </span>
                  <p className="mt-5 text-[0.62rem] font-bold uppercase tracking-[0.17em] text-brand/55">{item.label}</p>
                  <p className="mt-2 break-words font-heading text-base font-semibold tracking-tight text-foreground sm:text-lg">
                    {item.href ? <a href={item.href} className="rounded-sm underline decoration-brand/20 underline-offset-4 hover:decoration-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">{item.value}</a> : item.value}
                  </p>
                  <p className="mt-2 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-brand/45">Fictional demo information</p>
                </Card>
              </StaggerItem>
            )
          })}
        </Stagger>
        <div className="mt-8 flex flex-col gap-4 border-t border-brand/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-heading text-base font-semibold text-foreground">Social · demo links</h3>
            <p className="mt-1 text-xs leading-5 text-foreground/55">These example destinations are not official KINETIQ profiles.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {contactSocialLinks.map((item) => {
              const Icon = socialIcons[item.icon]
              return (
                <a key={item.platform} href={item.href} target="_blank" rel="noreferrer" aria-label={`${item.platform} demo link; not an official KINETIQ profile`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-brand/15 bg-background px-4 py-2 text-sm font-semibold text-brand transition hover:border-brand/30 hover:bg-sage focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 motion-reduce:transition-none">
                  <Icon aria-hidden="true" className="size-4" /> {item.platform} <span className="text-[0.6rem] font-medium uppercase tracking-wide text-brand/50">Demo</span>
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

