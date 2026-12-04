import { ArrowUpRight } from 'lucide-react'

import { Aurora } from '../components/Aurora'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { about, brand } from '../content'

export function About() {
  return (
    <section id="about" className="relative scroll-mt-20 py-20 sm:py-28">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16">
          <Reveal>
            <SectionHeading eyebrow={about.eyebrow} title={about.title} />

            <div className="mt-6 flex flex-col gap-4">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="max-w-xl text-pretty text-[15.5px] leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-10 grid gap-x-16 sm:grid-cols-2">
              {about.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-baseline justify-between gap-4 border-b border-line/80 py-3"
                >
                  <dt className="text-[10px] uppercase tracking-[0.22em] text-faint">{fact.label}</dt>
                  <dd className="text-[13px] font-medium text-fg">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="depth relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-line bg-surface/70 p-7 shadow-glow backdrop-blur-sm sm:p-9">
              <Aurora intensity={0.65} />
              <div aria-hidden className="grid-lines absolute inset-0" />
              <div aria-hidden className="noise absolute inset-0" />

              <div className="relative">
                <p className="text-[10px] uppercase tracking-[0.3em] text-accent">The crew</p>
                <h3 className="mt-5 text-balance text-[26px] font-semibold leading-[1.1] tracking-[-0.035em] sm:text-[32px]">
                  {about.cta.title}
                </h3>
                <p className="mt-4 max-w-sm text-[14.5px] leading-relaxed text-muted">{about.cta.description}</p>
              </div>

              <div className="relative mt-10">
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <Button href={about.cta.primary.href} target="_blank" rel="noreferrer">
                    {about.cta.primary.label}
                    <ArrowUpRight />
                  </Button>
                  <Button variant="secondary" href={about.cta.secondary.href} target="_blank" rel="noreferrer">
                    {about.cta.secondary.label}
                  </Button>
                </div>
                <p className="mt-7 border-t border-line pt-4 text-[10px] uppercase tracking-[0.22em] text-faint">
                  {brand.community} · {brand.location} · {brand.handle}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
