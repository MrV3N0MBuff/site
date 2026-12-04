import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

import { links } from '../content'

type LiveState = { live: boolean; uptime: string | null; startedAt: string | null }

// "2 hours, 14 minutes, 8 seconds" -> "2h 14m" (the fallback source reports prose)
function shortUptime(raw: string) {
  const days = /(\d+)\s*day/i.exec(raw)?.[1]
  const hours = /(\d+)\s*hour/i.exec(raw)?.[1]
  const minutes = /(\d+)\s*minute/i.exec(raw)?.[1]
  return [days && `${days}d`, hours && `${hours}h`, minutes && `${minutes}m`].filter(Boolean).slice(0, 2).join(' ')
}

// Helix gives an exact start timestamp, so the pill reads the true duration.
function durationLabel(state: LiveState) {
  if (state.startedAt) {
    const elapsed = Date.now() - Date.parse(state.startedAt)
    if (Number.isFinite(elapsed) && elapsed > 0) {
      const total = Math.floor(elapsed / 60_000)
      const days = Math.floor(total / 1440)
      const hours = Math.floor((total % 1440) / 60)
      const minutes = total % 60
      if (days > 0) return `${days}d ${hours}h`
      if (hours > 0) return `${hours}h ${minutes}m`
      return `${Math.max(1, minutes)}m`
    }
  }
  return state.uptime ? shortUptime(state.uptime) : ''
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
        if (active) {
          setState({ live: Boolean(data.live), uptime: data.uptime ?? null, startedAt: data.startedAt ?? null })
        }
      } catch {
        if (active) setState({ live: false, uptime: null, startedAt: null })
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

  const duration = durationLabel(state)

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
      {duration && <span className="normal-case tracking-normal text-accent/70">· {duration}</span>}
      <ArrowUpRight className="size-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  )
}
