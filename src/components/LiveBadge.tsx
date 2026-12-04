import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

import { links } from '../content'

type LiveState = { live: boolean; uptime: string | null }

// "2 hours, 14 minutes, 8 seconds" -> "2h 14m"
function shortUptime(raw: string) {
  const days = /(\d+)\s*day/i.exec(raw)?.[1]
  const hours = /(\d+)\s*hour/i.exec(raw)?.[1]
  const minutes = /(\d+)\s*minute/i.exec(raw)?.[1]
  return [days && `${days}d`, hours && `${hours}h`, minutes && `${minutes}m`].filter(Boolean).slice(0, 2).join(' ')
}

// The pill only exists while the channel is live: loading, offline and failed
// checks all render nothing, so the hero never shifts or shows a dead badge.
export function LiveBadge() {
  const [state, setState] = useState<LiveState | null>(null)

  useEffect(() => {
    let active = true

    const load = async () => {
      try {
        const response = await fetch('/api/live', { headers: { accept: 'application/json' } })
        if (!response.ok) throw new Error(`live check failed: ${response.status}`)
        const data = (await response.json()) as LiveState
        if (active) setState({ live: Boolean(data.live), uptime: data.uptime ?? null })
      } catch {
        if (active) setState({ live: false, uptime: null })
      }
    }

    void load()
    const timer = window.setInterval(load, 60_000)
    const onVisibility = () => {
      if (document.visibilityState === 'visible') void load()
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      active = false
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  if (!state?.live) return null

  const uptime = state.uptime ? shortUptime(state.uptime) : ''

  return (
    <a
      href={links.twitch}
      target="_blank"
      rel="noreferrer"
      className="group -my-1 inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent/[0.08] py-1 pl-2.5 pr-2 text-[10px] font-medium uppercase tracking-[0.18em] text-accent transition-colors duration-300 hover:border-accent/60 hover:bg-accent/[0.14]"
    >
      <span aria-hidden className="relative grid size-2 place-items-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-accent/50" />
        <span className="relative size-1.5 rounded-full bg-accent shadow-[0_0_10px_rgb(77_255_155/0.9)]" />
      </span>
      Live now
      {uptime && <span className="normal-case tracking-normal text-accent/70">· {uptime}</span>}
      <ArrowUpRight className="size-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  )
}
