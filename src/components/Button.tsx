import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import { cx } from '../lib/cx'

type Variant = 'primary' | 'secondary'
type Size = 'md' | 'lg'

const base =
  'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-medium transition-[background-color,color,transform,box-shadow] duration-200 active:scale-[0.985] [&_svg]:size-4 [&_svg]:shrink-0'

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-[#04140c] shadow-[inset_0_1px_0_rgb(255_255_255/0.5),0_10px_30px_-14px_rgb(61_255_154/0.75)] hover:bg-accent-2',
  secondary:
    'depth relative bg-white/[0.04] text-fg hover:bg-white/[0.08] hover:[--depth-edge:rgb(198_255_224/0.28)]',
}

// Heights: md = 44px, lg = 52px.
const sizes: Record<Size, string> = {
  md: 'h-11 rounded-control px-5 text-[14px]',
  lg: 'h-13 rounded-control-lg px-6 text-[15px]',
}

type ButtonProps = ComponentPropsWithoutRef<'a'> & {
  href: string
  variant?: Variant
  size?: Size
  children: ReactNode
}

// Every action on this site is an outbound link, so the component is an anchor.
export function Button({ href, variant = 'primary', size = 'md', className, children, ...rest }: ButtonProps) {
  return (
    <a href={href} className={cx(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
    </a>
  )
}
