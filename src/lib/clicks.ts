// Fires one click count when a platform card is pressed. Best effort: the link
// must open even if the request fails, so errors are ignored on purpose.

const SLUGS = ['twitch', 'youtube', 'tiktok', 'instagram', 'discord'] as const

export type ClickSlug = (typeof SLUGS)[number]

export function trackClick(slug: string) {
  if (!SLUGS.includes(slug as ClickSlug)) return

  void fetch('/api/clicks', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ slug }),
    keepalive: true,
  }).catch(() => {})
}

export type ClickCounts = Partial<Record<ClickSlug, number>>
