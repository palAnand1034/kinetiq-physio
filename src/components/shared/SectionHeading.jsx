export function SectionHeading({ eyebrow, title, description, light = false, className = "" }) {
  return (
    <div className={["max-w-3xl", className].join(" ")}>
      {eyebrow && <p className={["text-xs font-bold uppercase tracking-[0.2em]", light ? "text-brand-light" : "text-brand"].join(" ")}>{eyebrow}</p>}
      <h2 className={["mt-4 font-heading text-3xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-4xl lg:text-5xl", light ? "text-background" : "text-foreground"].join(" ")}>{title}</h2>
      {description && <p className={["mt-5 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8", light ? "text-background/70" : "text-foreground/65"].join(" ")}>{description}</p>}
    </div>
  )
}

