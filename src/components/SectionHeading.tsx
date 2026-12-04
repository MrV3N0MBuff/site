// Shared section heading: a rule and eyebrow, a tight display line, then copy.
export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="max-w-2xl">
      <p className="flex items-center gap-3 text-[10.5px] font-medium uppercase tracking-[0.3em] text-accent">
        <span aria-hidden className="h-px w-8 bg-accent/60" />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-balance text-[33px] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-[46px]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-xl text-pretty text-[15.5px] leading-relaxed text-muted">{description}</p>
      )}
    </div>
  )
}
