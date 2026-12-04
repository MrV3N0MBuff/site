import { cx } from '../lib/cx'

// Slow colour fields that read as projector light. Pure CSS; each blob is a
// blurred radial gradient on its own animation.
export function Aurora({ className, intensity = 1 }: { className?: string; intensity?: number }) {
  return (
    <div
      aria-hidden
      className={cx('pointer-events-none absolute inset-0 overflow-hidden', className)}
      style={{ opacity: intensity }}
    >
      <div className="round absolute left-1/2 top-[-28%] h-[72%] w-[95%] -translate-x-1/2 animate-aurora-a rounded-full bg-[radial-gradient(closest-side,rgb(77_255_155/0.20),transparent)] blur-3xl" />
      <div className="round absolute left-[6%] top-[2%] h-[58%] w-[52%] animate-aurora-b rounded-full bg-[radial-gradient(closest-side,rgb(16_150_110/0.22),transparent)] blur-3xl" />
      <div className="round absolute right-[2%] top-[10%] h-[52%] w-[48%] animate-aurora-c rounded-full bg-[radial-gradient(closest-side,rgb(216_255_134/0.10),transparent)] blur-3xl" />
    </div>
  )
}
