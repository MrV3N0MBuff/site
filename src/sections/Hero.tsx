import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

import { Aurora } from '../components/Aurora'
import { BrandIcon } from '../components/BrandIcon'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { LiveBadge } from '../components/LiveBadge'
import { brand, hero, links, socials, stats } from '../content'

const ease = [0.22, 1, 0.36, 1] as const

// Staggered title-sequence entrance: each line rises out of a soft blur.
const rise = {
  hidden: { opacity: 0, y: 26, filter: 'blur(10px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

export function Hero() {
  const section = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] })
  const screenY = useTransform(scrollYProgress, [0, 1], [0, -56])
  const beamY = useTransform(scrollYProgress, [0, 1], [0, 120])

  return (
    <section
      ref={section}
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-24 pt-28 sm:pt-32"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Aurora intensity={0.9} />
        <motion.div
          style={reduce ? undefined : { y: beamY }}
          className="absolute left-1/2 top-[-18%] h-[60%] w-[120%] -translate-x-1/2 animate-sweep bg-[radial-gradient(closest-side,rgb(77_255_155/0.14),transparent)] blur-3xl"
        />
        <div className="grid-lines absolute inset-0 opacity-70" />
        <div className="noise absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <Container className="relative">
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.1, delayChildren: 0.05 }}
          className="grid items-center gap-16 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14"
        >
          <div>
            <motion.div
              variants={rise}
              transition={{ duration: 0.9, ease }}
              className="flex flex-wrap items-center gap-x-3 gap-y-2"
            >
              <p className="flex items-center gap-3 text-[10.5px] font-medium uppercase tracking-[0.3em] text-muted">
                <span aria-hidden className="h-px w-10 bg-gradient-to-r from-accent/80 to-transparent" />
                {hero.badge}
              </p>
              <LiveBadge />
            </motion.div>

            <motion.h1
              variants={rise}
              transition={{ duration: 1.05, ease }}
              aria-label={`${hero.title}${hero.highlight}`}
              className="mt-6 whitespace-nowrap text-[clamp(54px,8.6vw,98px)] font-semibold leading-[0.86] tracking-[-0.055em] [text-shadow:0_0_90px_rgb(77_255_155/0.28)]"
            >
              {hero.title}
              <span
                aria-hidden
                className="ml-[0.02em] inline-block h-[0.09em] w-[0.4em] rounded-[2px] bg-accent align-baseline shadow-[0_0_30px_rgb(77_255_155/0.8)]"
              />
            </motion.h1>

            <motion.p
              variants={rise}
              transition={{ duration: 1, ease }}
              className="mt-6 max-w-lg text-balance text-[20px] leading-snug text-fg/85 sm:text-[24px]"
            >
              {hero.subtitle}
            </motion.p>

            <motion.p
              variants={rise}
              transition={{ duration: 1, ease }}
              className="mt-4 max-w-md text-pretty text-[15px] leading-relaxed text-muted"
            >
              {hero.description}
            </motion.p>

            <motion.div
              variants={rise}
              transition={{ duration: 1, ease }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <Button size="lg" href={hero.primary.href} target="_blank" rel="noreferrer">
                {hero.primary.label}
                <ArrowUpRight />
              </Button>
              <Button size="lg" variant="secondary" href={hero.secondary.href} target="_blank" rel="noreferrer">
                {hero.secondary.label}
              </Button>
            </motion.div>

            <motion.div
              variants={rise}
              transition={{ duration: 1, ease }}
              className="mt-12 grid max-w-lg grid-cols-2 gap-x-5 gap-y-6 border-t border-line pt-6 sm:grid-cols-4"
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-[24px] font-semibold tracking-[-0.03em] text-fg">{stat.value}</p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-faint">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 32, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.25, ease }}
            style={reduce ? undefined : { y: screenY }}
          >
            <ScreenCard />
          </motion.div>
        </motion.div>
      </Container>

      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
        <span className="text-[9px] uppercase tracking-[0.42em] text-faint">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-white/10">
          <span className="absolute inset-x-0 top-0 h-5 animate-cue bg-accent/80" />
        </span>
      </div>
    </section>
  )
}

function ScreenCard() {
  const { channel } = hero
  return (
    <div className="relative mx-auto w-full max-w-[470px]">
      <div aria-hidden className="venom-glow absolute -inset-14 -z-10 blur-3xl" />
      <div className="depth relative overflow-hidden rounded-[24px] bg-[#050806] p-2.5 shadow-screen">
        <div className="relative overflow-hidden rounded-[16px] bg-black">
          <div className="relative aspect-[2.39/1] overflow-hidden">
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(150deg,#0a3322,#04120b_55%,#0c2b1d)]" />
            <div aria-hidden className="grid-lines absolute inset-0 opacity-50" />
            <div aria-hidden className="absolute inset-0 animate-ken bg-[radial-gradient(60%_80%_at_50%_30%,rgb(77_255_155/0.3),transparent_70%)]" />
            <div aria-hidden className="scanlines absolute inset-0 opacity-25" />
            <div className="absolute inset-0 grid place-items-center">
              <img
                src="/mark.svg"
                alt=""
                width={64}
                height={64}
                className="size-16 animate-flicker drop-shadow-[0_0_50px_rgb(77_255_155/0.55)] sm:size-20"
              />
            </div>
            <div className="absolute left-3 top-2 flex items-center gap-1.5 text-[8.5px] uppercase tracking-[0.24em] text-accent/80">
              <span className="size-1 animate-pulse rounded-full bg-accent" />
              Screening
            </div>
            <div className="absolute inset-x-3 bottom-2 flex items-center justify-between text-[8.5px] uppercase tracking-[0.22em] text-muted/80">
              <span>{channel.activity}</span>
              <span className="text-faint">
                {channel.country} · 2026
              </span>
            </div>
          </div>
        </div>

        <div className="mt-2.5 flex items-center gap-3 px-1.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-[10px] border border-line/80 bg-[linear-gradient(145deg,#0d241a,#070f0b)]">
            <img src="/mark.svg" alt="" className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13.5px] font-semibold">{brand.name}</p>
            <p className="truncate text-[11.5px] text-muted">{channel.handle}</p>
          </div>
          <span className="shrink-0 rounded-full border border-accent/25 bg-accent/[0.07] px-2.5 py-1 text-[9.5px] font-medium uppercase tracking-[0.14em] text-accent">
            {brand.community}
          </span>
        </div>

        <div className="mt-3 flex items-center gap-1 rounded-[14px] border border-line/70 bg-white/[0.02] px-1.5 py-1.5">
          {socials.items.map((social) => (
            <a
              key={social.key}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.name}
              className="grid size-9 flex-1 place-items-center rounded-[11px] text-muted transition-colors hover:bg-white/[0.05] hover:text-fg"
              style={{ color: social.color }}
            >
              <BrandIcon platform={social.key} className="size-4" />
            </a>
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between gap-3 px-1.5 pb-1">
          <p className="text-[10px] uppercase tracking-[0.16em] text-faint">{channel.status}</p>
          <a
            href={links.twitch}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-medium text-accent transition-colors hover:text-accent-2"
          >
            Watch
            <ArrowUpRight className="size-3" />
          </a>
        </div>
      </div>
    </div>
  )
}
