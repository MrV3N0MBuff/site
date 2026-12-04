import { cx } from '../lib/cx'
import { brand } from '../content'

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" className={cx('inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-fg', className)}>
      <span
        aria-hidden
        className="depth relative grid size-8 shrink-0 place-items-center rounded-[11px] bg-gradient-to-br from-surface-2 to-raised"
      >
        <img src="/mark.svg" alt="" className="size-[18px]" />
      </span>
      {brand.name}
    </a>
  )
}
