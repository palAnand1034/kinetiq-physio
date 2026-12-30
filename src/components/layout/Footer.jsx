import { ArrowUpRight } from "lucide-react"
import { Link, NavLink } from "react-router-dom"
import { contactDetails } from "@/data/contactContent"

const footerLinks = [{ label: "Home", to: "/", end: true }, { label: "About", to: "/about" }, { label: "Contact", to: "/contact" }]

export function Footer() {
  return (
    <footer className="bg-brand text-background">
      <div className="mx-auto max-w-[1440px] px-5 pb-7 pt-14 sm:px-8 sm:pt-16 lg:px-12">
        <div className="grid gap-12 border-b border-background/15 pb-12 md:grid-cols-[1.35fr_0.7fr_1fr] md:gap-10">
          <div className="max-w-md">
            <Link to="/" className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light focus-visible:ring-offset-4 focus-visible:ring-offset-brand">
              <span className="grid size-11 place-items-center rounded-full bg-brand-light text-brand"><span className="font-heading text-lg font-extrabold">K</span></span>
              <span className="font-heading text-lg font-extrabold tracking-[0.14em]">KINETIQ</span>
            </Link>
            <p className="mt-5 text-sm leading-6 text-background/70">Move better. Live stronger.</p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-background/60">KINETIQ is a fictional concept brand. Clinic, team, and contact details shown here are illustrative demo content.</p>
          </div>

          <div>
            <h2 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-brand-light">Explore</h2>
            <nav aria-label="Footer navigation" className="mt-5 flex flex-col items-start gap-3">
              {footerLinks.map(({ label, to, end }) => (
                <NavLink key={to} to={to} end={end} className="text-sm text-background/70 transition-colors hover:text-brand-light focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light">
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-brand-light">Get in touch</h2>
            <ul className="mt-5 space-y-3 text-sm text-background/70">
              {contactDetails.map((item) => (
                <li key={item.label} className="break-words">
                  <span className="text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-brand-light/60">{item.label}</span>
                  <span className="mt-0.5 block">{item.value}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-background/50">Fictional demo details · sample social links on Contact</p>
            <div className="mt-4">
              <Link to="/contact#appointment-form" className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-light hover:text-background focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light">
                Open demo enquiry form
                <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-6 text-xs text-background/50 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} KINETIQ concept · Demonstration website</span>
          <span>Move better. Live stronger.</span>
        </div>
      </div>
    </footer>
  )
}

