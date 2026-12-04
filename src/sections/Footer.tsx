import { Container } from '../components/Container'
import { brand, footer, links } from '../content'

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line pt-16">
      <Container>
        <div className="flex flex-col items-center text-center">
          <p className="text-[9.5px] uppercase tracking-[0.42em] text-faint">Fin</p>
          <p
            aria-hidden
            className="mt-6 select-none text-[clamp(46px,11vw,108px)] font-semibold leading-none tracking-[-0.06em] text-white/[0.05]"
          >
            {brand.name}
          </p>

          <nav aria-label="Platforms" className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
            {footer.platforms.map((platform) => (
              <a
                key={platform.label}
                href={platform.href}
                target="_blank"
                rel="noreferrer"
                className="text-[10.5px] font-medium uppercase tracking-[0.24em] text-muted transition-colors hover:text-fg"
              >
                {platform.label}
              </a>
            ))}
          </nav>

          <p className="mt-9 max-w-sm text-[13px] leading-relaxed text-muted">{footer.blurb}</p>
        </div>
      </Container>

      <div className="mt-14 border-t border-line">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-[11px] text-faint sm:flex-row">
          <p>{footer.legal}</p>
          <a href={links.discord} target="_blank" rel="noreferrer" className="transition-colors hover:text-fg">
            discord.gg/m78jatap3h
          </a>
        </Container>
      </div>
    </footer>
  )
}
