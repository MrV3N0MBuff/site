import { useEffect, useState } from 'react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Logo } from '../components/Logo'
import { nav } from '../content'
import { cx } from '../lib/cx'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cx(
          'border-b transition-colors duration-500',
          scrolled ? 'border-line bg-bg/75 backdrop-blur-xl' : 'border-transparent bg-transparent',
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-4">
          <Logo />
          <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
            {nav.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="inline-flex h-9 items-center rounded-[12px] px-3 text-[13.5px] text-muted transition-colors hover:bg-white/[0.05] hover:text-fg"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={nav.secondary.href}
              target="_blank"
              rel="noreferrer"
              className="hidden h-9 items-center rounded-[12px] px-3 text-[13.5px] text-muted transition-colors hover:bg-white/[0.05] hover:text-fg sm:inline-flex"
            >
              {nav.secondary.label}
            </a>
            <Button href={nav.primary.href} target="_blank" rel="noreferrer" className="h-9 rounded-[12px] px-4 text-[13.5px]">
              {nav.primary.label}
            </Button>
          </div>
        </Container>
      </div>
    </header>
  )
}
