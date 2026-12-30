import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { Link, NavLink } from "react-router-dom"
import { Button } from "@/components/ui/button"

const links = [{ label: "Home", to: "/", end: true }, { label: "About", to: "/about" }, { label: "Contact", to: "/contact" }]

function getLinkClass(isActive) {
  return [
    "rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2",
    isActive ? "bg-sage text-brand" : "text-foreground/70 hover:bg-sage/70 hover:text-brand",
  ].join(" ")
}

function Brand({ onClick }) {
  return (
    <Link to="/" onClick={onClick} aria-label="KINETIQ home — Move better. Live stronger." className="group inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4">
      <span className="grid size-10 place-items-center rounded-full bg-brand text-brand-light transition-transform duration-300 group-hover:rotate-[-8deg] motion-reduce:transition-none motion-reduce:transform-none">
        <span className="font-heading text-lg font-extrabold tracking-tight">K</span>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[1.02rem] font-extrabold tracking-[0.13em] text-brand">KINETIQ</span>
        <span className="mt-1.5 text-[0.64rem] font-medium tracking-[0.04em] text-foreground/60">Move better. Live stronger.</span>
      </span>
    </Link>
  )
}

function NavigationLinks({ onNavigate, mobile = false, firstLinkRef }) {
  return links.map(({ label, to, end }, index) => (
    <NavLink
      key={to}
      to={to}
      end={end}
      onClick={onNavigate}
      ref={mobile && index === 0 ? firstLinkRef : undefined}
      className={({ isActive }) => mobile
        ? [getLinkClass(isActive), "block rounded-xl px-4 py-3 text-base"].join(" ")
        : getLinkClass(isActive)}
    >
      {label}
    </NavLink>
  ))
}

function AppointmentLink({ onClick, mobile = false }) {
  const classes = [
    "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-background shadow-sm transition duration-200",
    "hover:-translate-y-0.5 hover:bg-brand/90 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 motion-reduce:transform-none motion-reduce:transition-none",
    mobile ? "w-full" : "",
  ].join(" ")

  return (
    <Link to="/contact#appointment-form" onClick={onClick} className={classes}>
      Book an appointment
      <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
    </Link>
  )
}

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const firstMobileLinkRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (!isMenuOpen) return undefined

    firstMobileLinkRef.current?.focus()
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-brand/10 bg-background/95 backdrop-blur-xl">
      <a href="#main-content" className="sr-only z-[60] rounded-md bg-brand px-4 py-2 text-background focus:not-sr-only focus:absolute focus:left-4 focus:top-3">
        Skip to content
      </a>
      <div className="mx-auto flex h-[5.25rem] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Brand onClick={closeMenu} />
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          <NavigationLinks />
        </nav>
        <div className="hidden lg:block"><AppointmentLink /></div>
        <Button
          ref={menuButtonRef}
          type="button"
          variant="outline"
          size="icon-lg"
          className="min-h-11 min-w-11 border-brand/15 bg-transparent text-brand hover:bg-sage lg:hidden"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>

      <AnimatePresence initial={false}>
        {isMenuOpen && (
          <motion.div
            id="mobile-navigation"
            key="mobile-navigation"
            initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-brand/10 bg-background lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 py-5 sm:px-8">
              <NavigationLinks mobile firstLinkRef={firstMobileLinkRef} onNavigate={closeMenu} />
              <div className="pt-2"><AppointmentLink mobile onClick={closeMenu} /></div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

