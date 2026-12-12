import { ArrowUpRight } from 'lucide-react'

import { BrandIcon } from '../components/BrandIcon'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { socials } from '../content'
import { cx } from '../lib/cx'
import { trackClick } from '../lib/clicks'

export function Socials() {
  return (
    <section id="socials" className="relative scroll-mt-20 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={socials.eyebrow} title={socials.title} description={socials.description} />
        </Reveal>

        <div className="mt-12 grid gap-3 md:grid-cols-6">
          {socials.items.map((item, index) => (
            <Reveal
              key={item.key}
              delay={index * 0.06}
              className={item.featured ? 'md:col-span-3' : 'md:col-span-2'}
            >
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackClick(item.key)}
                className={cx(
                  'group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface/60 p-6 backdrop-blur-sm transition-colors duration-300',
                  'hover:border-white/[0.14] hover:bg-surface-2/70',
                )}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-20 -top-24 size-52 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: `radial-gradient(closest-side, ${item.color}40, transparent)` }}
                />

                <div className="relative flex items-start justify-between gap-3">
                  <span
                    className="grid size-11 place-items-center rounded-[13px] border border-line/80 bg-white/[0.03] transition-transform duration-300 group-hover:-translate-y-0.5"
                    style={{ color: item.color }}
                  >
                    <BrandIcon platform={item.key} className="size-5" />
                  </span>
                  <span className="text-[10px] font-medium tabular-nums tracking-[0.22em] text-faint">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="relative mt-8 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <p className="text-[16px] font-semibold text-fg">{item.name}</p>
                    <p className="text-[12px] text-faint">{item.handle}</p>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{item.note}</p>
                </div>

                <div className="relative mt-6 flex items-end justify-between gap-3 border-t border-line/80 pt-4">
                  <p className="text-[17px] font-semibold tracking-[-0.02em] text-fg">{item.stat}</p>
                  <span className="inline-flex items-center gap-1 text-[12px] font-medium text-accent">
                    {item.action}
                    <ArrowUpRight className="size-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
