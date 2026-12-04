// The site is static apart from one route: /api/live reports whether MrV3N0M_
// is streaming right now. Twitch's Helix API needs an app secret, so this asks
// DecAPI, which mirrors the same public state. Adding TWITCH_CLIENT_ID and
// TWITCH_CLIENT_SECRET as Site secrets and swapping the fetch below for Helix
// keeps the response shape identical.

type Env = { ASSETS: Fetcher }

const CHANNEL = 'mrv3n0m_'
const UPSTREAM = `https://decapi.me/twitch/uptime/${CHANNEL}`
const TTL_MS = 45_000

type LiveState = { live: boolean; uptime: string | null; checkedAt: string }

let memo: { at: number; state: LiveState } | null = null

async function readLive(): Promise<LiveState> {
  if (memo && Date.now() - memo.at < TTL_MS) return memo.state

  const response = await fetch(UPSTREAM, {
    headers: { accept: 'text/plain', 'user-agent': 'mrv3n0m-links' },
    signal: AbortSignal.timeout(5000),
  })
  if (!response.ok) throw new Error(`uptime source returned ${response.status}`)

  const text = (await response.text()).trim()
  const live = text.length > 0 && !/offline/i.test(text)
  const state: LiveState = { live, uptime: live ? text : null, checkedAt: new Date().toISOString() }

  memo = { at: Date.now(), state }
  return state
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url)

    if (pathname === '/api/live') {
      try {
        const state = await readLive()
        return Response.json(state, {
          headers: { 'cache-control': 'public, max-age=30, s-maxage=30' },
        })
      } catch {
        return Response.json(
          { live: false, uptime: null, checkedAt: new Date().toISOString() },
          { status: 502, headers: { 'cache-control': 'no-store' } },
        )
      }
    }

    return env.ASSETS.fetch(request)
  },
}
