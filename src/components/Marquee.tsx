import { cx } from '../lib/cx'

// A slow credits-style ticker. The list is doubled so the loop is seamless.
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  return (
    <div className={cx('relative overflow-hidden border-y border-line py-4', className)}>
      <div className="flex w-max animate-marquee items-center will-change-transform">
        {[...items, ...items].map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center text-[10.5px] font-medium uppercase tracking-[0.34em] text-faint"
          >
            {item}
            <span aria-hidden className="mx-8 size-1 rounded-full bg-accent/50" />
          </span>
        ))}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent" />
    </div>
  )
}
