import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowUpRight, LoaderCircle, ShieldCheck } from "lucide-react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { contactFormDefaults, contactSchema } from "@/components/contact/contactSchema"
import { serviceOptions } from "@/data/contactContent"
import { Reveal } from "@/components/shared/Motion"

function FieldError({ id, message }) {
  if (!message) return null
  return <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-red-700">{message}</p>
}

export function EnquiryForm() {
  const [submissionMessage, setSubmissionMessage] = useState("")
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: contactFormDefaults,
    mode: "onBlur",
  })

  const submitDemo = async () => {
    setSubmissionMessage("")
    await new Promise((resolve) => window.setTimeout(resolve, 650))
    setSubmissionMessage("Demo complete. Your details were checked in this browser only; the clinic has not received or stored them.")
    toast.success("Demo enquiry complete", {
      description: "No information was sent to or stored by the clinic.",
    })
    reset(contactFormDefaults)
  }

  const handleInvalid = () => {
    setSubmissionMessage("Please review the highlighted fields and try again.")
    toast.error("Please check the highlighted fields.")
  }

  const fullNameErrorId = errors.fullName ? "full-name-error" : undefined
  const emailErrorId = errors.email ? "email-error" : undefined
  const phoneErrorId = errors.phone ? "phone-error" : undefined
  const serviceErrorId = errors.service ? "service-error" : undefined
  const messageErrorId = errors.message ? "message-error" : undefined
  const consentErrorId = errors.consent ? "consent-error" : undefined

  return (
    <section id="appointment-form" className="scroll-mt-28 bg-background py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16 lg:px-12">
        <Reveal className="max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Enquiry form</p>
          <h2 className="mt-5 font-heading text-3xl font-semibold leading-[1.07] tracking-[-0.05em] text-foreground sm:text-4xl lg:text-5xl">Appointment and contact enquiry demo.</h2>
          <p className="mt-5 text-base leading-7 text-foreground/65 sm:text-lg sm:leading-8">A few details help shape a useful conversation. Only the browser validation and demo confirmation run here—nothing is transmitted to the centre.</p>
          <div className="mt-8 rounded-2xl border border-brand/10 bg-sage/65 p-5">
            <div className="flex items-start gap-3">
              <ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand" />
              <div>
                <p className="text-sm font-semibold text-brand">Your details stay in this demonstration.</p>
                <p className="mt-1.5 text-xs leading-5 text-foreground/60">The form does not send email, contact the clinic, or save your information.</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form noValidate onSubmit={handleSubmit(submitDemo, handleInvalid)} className="rounded-[1.5rem] border border-brand/10 bg-white p-5 shadow-[0_28px_80px_-56px_rgba(18,60,53,0.42)] sm:p-8 lg:p-9">
            <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="full-name" className="text-sm text-foreground">Name <span className="text-brand">*</span></Label>
                <Input id="full-name" type="text" autoComplete="name" placeholder="Your name" aria-invalid={Boolean(errors.fullName)} aria-describedby={fullNameErrorId} disabled={isSubmitting} className="mt-2 h-12 rounded-xl border-brand/15 bg-background px-4 text-sm focus-visible:ring-brand/25" {...register("fullName")} />
                <FieldError id="full-name-error" message={errors.fullName?.message} />
              </div>

              <div>
                <Label htmlFor="email" className="text-sm text-foreground">Email <span className="text-brand">*</span></Label>
                <Input id="email" type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={emailErrorId} disabled={isSubmitting} className="mt-2 h-12 rounded-xl border-brand/15 bg-background px-4 text-sm focus-visible:ring-brand/25" {...register("email")} />
                <FieldError id="email-error" message={errors.email?.message} />
              </div>

              <div>
                <Label htmlFor="phone" className="text-sm text-foreground">Phone number <span className="font-normal text-foreground/45">(optional)</span></Label>
                <Input id="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="Add a number if you’d like" aria-invalid={Boolean(errors.phone)} aria-describedby={phoneErrorId} disabled={isSubmitting} className="mt-2 h-12 rounded-xl border-brand/15 bg-background px-4 text-sm focus-visible:ring-brand/25" {...register("phone")} />
                <FieldError id="phone-error" message={errors.phone?.message} />
              </div>

              <div>
                <Label htmlFor="service" className="text-sm text-foreground">Service of interest <span className="font-normal text-foreground/45">(optional)</span></Label>
                <select id="service" aria-invalid={Boolean(errors.service)} aria-describedby={serviceErrorId} disabled={isSubmitting} className="mt-2 h-12 w-full min-w-0 rounded-xl border border-brand/15 bg-background px-4 text-sm text-foreground outline-none transition focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/20 disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none" {...register("service")}>
                  <option value="">Choose an area of interest</option>
                  {serviceOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
                <p className="mt-1.5 text-[0.68rem] leading-5 text-foreground/45">These are interests for the demo, not a confirmed service list.</p>
                <FieldError id="service-error" message={errors.service?.message} />
              </div>

              <div className="sm:col-span-2">
                <Label htmlFor="message" className="text-sm text-foreground">Message <span className="text-brand">*</span></Label>
                <Textarea id="message" autoComplete="off" placeholder="What would you include in a sample enquiry?" aria-invalid={Boolean(errors.message)} aria-describedby={messageErrorId} disabled={isSubmitting} className="mt-2 min-h-36 resize-y rounded-xl border-brand/15 bg-background px-4 py-3 text-sm leading-6 focus-visible:ring-brand/25" {...register("message")} />
                <FieldError id="message-error" message={errors.message?.message} />
              </div>

              <div className="sm:col-span-2">
                <div className="flex items-start gap-3 rounded-xl border border-brand/10 bg-background p-4">
                  <input id="consent" type="checkbox" aria-invalid={Boolean(errors.consent)} aria-describedby={consentErrorId} disabled={isSubmitting} className="mt-0.5 size-4 shrink-0 accent-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed" {...register("consent")} />
                  <Label htmlFor="consent" className="cursor-pointer text-xs leading-5 text-foreground/70">
                    I understand this is a demonstration form. My details are checked in this browser and are not sent to or stored by the clinic. <span className="font-semibold text-brand">*</span>
                  </Label>
                </div>
                <FieldError id="consent-error" message={errors.consent?.message} />
              </div>
            </div>

            {submissionMessage && (
              <p role={submissionMessage.startsWith("Demo complete") ? "status" : "alert"} aria-live="polite" className={["mt-5 rounded-xl px-4 py-3 text-sm leading-6", submissionMessage.startsWith("Demo complete") ? "border border-brand/10 bg-sage text-brand" : "border border-red-700/15 bg-red-50 text-red-800"].join(" ")}>
                {submissionMessage}
              </p>
            )}

            <div className="mt-6 flex flex-col gap-4 border-t border-brand/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-sm text-xs leading-5 text-foreground/50">Required fields are marked with <span className="font-semibold text-brand">*</span>.</p>
              <Button type="submit" size="lg" disabled={isSubmitting} className="min-h-12 w-full gap-2 rounded-full px-6 sm:w-auto">
                {isSubmitting ? <><LoaderCircle aria-hidden="true" className="size-4 animate-spin motion-reduce:animate-none" /> Validating demo…</> : <>Submit demo enquiry <ArrowUpRight aria-hidden="true" className="size-4" /></>}
              </Button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

