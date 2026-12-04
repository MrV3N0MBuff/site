// /api/live reports whether MrV3N0M_ is streaming right now.
//
// Primary source: Twitch Helix, using an app access token built from
// TWITCH_CLIENT_ID / TWITCH_CLIENT_SECRET. Until those secrets exist — or if
// Twitch errors — the route falls back to DecAPI's mirror of the same public
// state, so the live pill never hinges on a single third party.

type Env = {
  ASSETS: Fetcher
  TWITCH_CLIENT_ID?: string
  TWITCH_CLIENT_SECRET?: string
}

const CHANNEL = 'mrv3n0m_'
const DECAPI = `https://decapi.me/twitch/uptime/${CHANNEL}`
const HELIX_STREAMS = `https://api.twitch.tv/helix/streams?user_login=${CHANNEL}`
const TOKEN_URL = 'https://id.twitch.tv/oauth2/token'
const TTL_MS = 45_000

export type LiveState = {
  live: boolean
  uptime: string | null
  startedAt: string | null
  source: 'helix' | 'decapi'
  checkedAt: string
}

let memo: { at: number; state: LiveState } | null = null
let token: { value: string; expiresAt: number } | null = null

async function appToken(clientId: string, clientSecret: string) {
  if (token && token.expiresAt > Date.now()) return token.value

  const url = new URL(TOKEN_URL)
  url.searchParams.set('client_id', clientId)
  url.searchParams.set('client_secret', clientSecret)
  url.searchParams.set('grant_type', 'client_credentials')

  const response = await fetch(url.toString(), { method: 'POST', signal: AbortSignal.timeout(6000) })
  if (!response.ok) throw new Error(`twitch token ${response.status}`)

  const data = (await response.json()) as { access_token?: string; expires_in?: number }
  if (!data.access_token) throw new Error('twitch token missing')

  const lifetime = Math.max(60, (data.expires_in ?? 3600) - 300)
  token = { value: data.access_token, expiresAt: Date.now() + lifetime * 1000 }
  return token.value
}

export function mapHelix(payload: unknown, checkedAt = new Date().toISOString()): LiveState {
  const data = (payload as { data?: Array<{ type?: string; started_at?: string }> } | null)?.data
  const stream = Array.isArray(data) ? data.find((item) => item?.started_at) : undefined

  if (!stream?.started_at) {
    return { live: false, uptime: null, startedAt: null, source: 'helix', checkedAt }
  }

  return { live: true, uptime: null, startedAt: stream.started_at, source: 'helix', checkedAt }
}

export async function readHelix(env: Env): Promise<LiveState> {
  const clientId = env.TWITCH_CLIENT_ID?.trim()
  const clientSecret = env.TWITCH_CLIENT_SECRET?.trim()
  if (!clientId || !clientSecret) throw new Error('twitch credentials not configured')

  const access = await appToken(clientId, clientSecret)
  const response = await fetch(HELIX_STREAMS, {
    headers: { 'client-id': clientId, authorization: `Bearer ${access}` },
    signal: AbortSignal.timeout(6000),
  })
  if (!response.ok) throw new Error(`helix ${response.status}`)

  return mapHelix(await response.json())
}

async function readDecapi(): Promise<LiveState> {
  const response = await fetch(DECAPI, {
    headers: { accept: 'text/plain', 'user-agent': 'mrv3n0m-links' },
    signal: AbortSignal.timeout(5000),
  })
  if (!response.ok) throw new Error(`uptime source returned ${response.status}`)

  const text = (await response.text()).trim()
  const live = text.length > 0 && !/offline/i.test(text)

  return {
    live,
    uptime: live ? text : null,
    startedAt: null,
    source: 'decapi',
    checkedAt: new Date().toISOString(),
  }
}

async function readLive(env: Env): Promise<LiveState> {
  if (memo && Date.now() - memo.at < TTL_MS) return memo.state

  let state: LiveState
  try {
    state = await readHelix(env)
  } catch {
    state = await readDecapi()
  }

  memo = { at: Date.now(), state }
  return state
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url)

    if (pathname === '/api/live') {
      try {
        const state = await readLive(env)
        return Response.json(state, {
          headers: { 'cache-control': 'public, max-age=30, s-maxage=30' },
        })
      } catch {
        return Response.json(
          {
            live: false,
            uptime: null,
            startedAt: null,
            source: 'decapi',
            checkedAt: new Date().toISOString(),
          },
          { status: 502, headers: { 'cache-control': 'no-store' } },
        )
      }
    }

    return env.ASSETS.fetch(request)
  },
}
