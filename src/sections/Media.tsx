import { ArrowUpRight, Play } from 'lucide-react'

import { BrandIcon } from '../components/BrandIcon'
import { Container } from '../components/Container'
import { LiteYouTube } from '../components/LiteYouTube'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { links, media } from '../content'

export function Media() {
  const featured = media.featured

  return (
    <section id="media" className="relative scroll-mt-20 py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow={media.eyebrow} title={media.title} description={media.description} />
            <a
              href={links.youtubeVideos}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex shrink-0 items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.2em] text-accent transition-colors hover:text-accent-2"
            >
              All videos
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>

        <Reveal className="mt-12">
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="rounded-card border border-line bg-black p-2 lg:col-span-2">
              <LiteYouTube
                id={featured.id}
                title={featured.title}
                className="aspect-[16/10] rounded-[14px] sm:aspect-[21/9] lg:aspect-auto lg:h-full lg:min-h-[400px]"
              >
                <img
                  src={featured.thumb}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 size-full animate-ken object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgb(2_5_3/0.98)_0%,rgb(2_5_3/0.94)_32%,rgb(2_5_3/0.45)_62%,transparent_100%)]"
                />
                <div aria-hidden className="scanlines absolute inset-0 opacity-20" />

                <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center sm:size-16">
                  <span aria-hidden className="absolute inset-0 animate-ring rounded-full border border-accent/50" />
                  <span className="grid size-full place-items-center rounded-full bg-accent/90 text-[#04140c] shadow-[0_0_50px_-6px_rgb(77_255_155/0.8)] transition-transform duration-500 group-hover:scale-105">
                    <Play className="size-4 translate-x-px sm:size-5" fill="currentColor" />
                  </span>
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-accent sm:text-[10.5px]">
                    {featured.kind}
                  </p>
                  <p className="mt-2 max-w-md text-balance text-[19px] font-semibold leading-snug tracking-[-0.02em] sm:text-[26px]">
                    {featured.title}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-[12px] text-muted">
                    <BrandIcon platform="youtube" className="size-3.5" />
                    Click to play here
                  </p>
                </div>
              </LiteYouTube>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {media.items.map((item, index) => (
                <MediaTile key={item.title} item={item} index={index + 2} />
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-4">
          <ul className="grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {media.channels.map((channel) => (
              <li key={channel.label} className="bg-surface/70">
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full flex-col justify-between gap-2 px-5 py-4 transition-colors duration-300 hover:bg-surface-2"
                >
                  <span className="flex items-center justify-between gap-2 text-[12.5px] font-medium text-fg">
                    {channel.label}
                    <ArrowUpRight className="size-3.5 text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </span>
                  <span className="text-[11.5px] leading-snug text-faint">{channel.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  )
}

function MediaTile({ item, index }: { item: (typeof media.items)[number]; index: number }) {
  const { title, kind, href, thumb, id } = item

  const footer = (
    <div className="flex flex-1 flex-col justify-between gap-1.5 p-4">
      <p className="text-[13.5px] font-medium leading-snug text-fg">{title}</p>
      <p className="text-[11px] uppercase tracking-[0.14em] text-faint">{kind}</p>
    </div>
  )

  if (id && thumb) {
    return (
      <div className="group relative flex flex-col overflow-hidden rounded-card border border-line bg-surface/60 transition-colors duration-300 hover:border-white/[0.14] hover:bg-surface-2/70">
        <LiteYouTube
          id={id}
          title={title}
          className="aspect-[16/9] bg-[linear-gradient(150deg,#0a3322,#04120b_60%,#0c2b1d)]"
        >
          <img
            src={thumb}
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(2_5_3/0.85),transparent_65%)]" />
          <span className="absolute left-3 top-3 grid size-8 place-items-center rounded-full bg-accent/90 text-[#04140c] shadow-[0_0_30px_-8px_rgb(77_255_155/0.8)] transition-transform duration-500 group-hover:scale-110">
            <Play className="size-3.5 translate-x-px" fill="currentColor" />
          </span>
          <span className="absolute right-3 top-3 text-[9.5px] font-medium tabular-nums tracking-[0.2em] text-white/40">
            {String(index).padStart(2, '0')}
          </span>
        </LiteYouTube>
        {footer}
      </div>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group relative flex flex-col overflow-hidden rounded-card border border-line bg-surface/60 transition-colors duration-300 hover:border-white/[0.14] hover:bg-surface-2/70"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-[linear-gradient(150deg,#0a3322,#04120b_60%,#0c2b1d)]">
        <div aria-hidden className="grid-lines absolute inset-0 opacity-60" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(2_5_3/0.85),transparent_65%)]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center">
          <span className="grid size-10 place-items-center rounded-full border border-line/80 bg-white/[0.04] text-[#a970ff]">
            <BrandIcon platform="twitch" className="size-4" />
          </span>
          <span className="text-[11px] uppercase tracking-[0.18em] text-muted">Full sessions on Twitch</span>
        </div>
        <span className="absolute right-3 top-3 text-[9.5px] font-medium tabular-nums tracking-[0.2em] text-white/40">
          {String(index).padStart(2, '0')}
        </span>
      </div>
      {footer}
    </a>
  )
}
