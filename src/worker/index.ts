// /api/live reports whether MrV3N0M_ is streaming right now.
//
// Primary source: Twitch Helix, using an app access token built from
// TWITCH_CLIENT_ID / TWITCH_CLIENT_SECRET. Until those secrets exist — or if
// Twitch errors — the route falls back to DecAPI's mirror of the same public
// state, so the live pill never hinges on a single third party.
//
// /api/clicks counts presses on the platform cards, in Supabase. Anon may read
// the counts and may add one click through record_click(); it cannot write the
// table directly.

type Env = {
  ASSETS: Fetcher
  TWITCH_CLIENT_ID?: string
  TWITCH_CLIENT_SECRET?: string
  SUPABASE_URL?: string
  SUPABASE_ANON_KEY?: string
}

const CHANNEL = 'mrv3n0m_'
const DECAPI = `https://decapi.me/twitch/uptime/${CHANNEL}`
const HELIX_STREAMS = `https://api.twitch.tv/helix/streams?user_login=${CHANNEL}`
const TOKEN_URL = 'https://id.twitch.tv/oauth2/token'
const TTL_MS = 45_000

const CLICK_SLUGS = new Set(['twitch', 'youtube', 'tiktok', 'instagram', 'discord'])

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

function supabase(env: Env) {
  const url = env.SUPABASE_URL?.trim().replace(/\/+$/, '')
  const key = env.SUPABASE_ANON_KEY?.trim()
  if (!url || !key) throw new Error('supabase not configured')
  return { url, key }
}

async function readClicks(env: Env): Promise<Record<string, number>> {
  const { url, key } = supabase(env)

  const response = await fetch(`${url}/rest/v1/link_clicks?select=slug,clicks`, {
    headers: { apikey: key, authorization: `Bearer ${key}`, accept: 'application/json' },
    signal: AbortSignal.timeout(5000),
  })
  if (!response.ok) throw new Error(`supabase ${response.status}`)

  const rows = (await response.json()) as Array<{ slug?: string; clicks?: number }>
  const counts: Record<string, number> = {}
  for (const row of rows) {
    if (row.slug) counts[row.slug] = Number(row.clicks ?? 0)
  }
  return counts
}

async function addClick(env: Env, slug: string): Promise<number> {
  const { url, key } = supabase(env)

  const response = await fetch(`${url}/rest/v1/rpc/record_click`, {
    method: 'POST',
    headers: {
      apikey: key,
      authorization: `Bearer ${key}`,
      'content-type': 'application/json',
      accept: 'application/json',
    },
    body: JSON.stringify({ p_slug: slug }),
    signal: AbortSignal.timeout(5000),
  })
  if (!response.ok) throw new Error(`supabase ${response.status}`)

  return Number(await response.json())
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

    if (pathname === '/api/clicks') {
      if (request.method === 'POST') {
        let slug = ''
        try {
          const body = (await request.json()) as { slug?: unknown }
          slug = typeof body.slug === 'string' ? body.slug : ''
        } catch {
          return Response.json({ error: 'bad_body' }, { status: 400 })
        }

        if (!CLICK_SLUGS.has(slug)) return Response.json({ error: 'bad_slug' }, { status: 400 })

        try {
          const clicks = await addClick(env, slug)
          return Response.json({ slug, clicks }, { headers: { 'cache-control': 'no-store' } })
        } catch (error) {
          const reason = error instanceof Error ? error.message : 'unknown'
          const missing = reason.includes('not configured')
          return Response.json(
            { error: missing ? 'clicks_not_configured' : 'clicks_failed' },
            { status: missing ? 503 : 502, headers: { 'cache-control': 'no-store' } },
          )
        }
      }

      if (request.method === 'GET') {
        try {
          const counts = await readClicks(env)
          return Response.json({ counts }, { headers: { 'cache-control': 'public, max-age=15, s-maxage=15' } })
        } catch (error) {
          const reason = error instanceof Error ? error.message : 'unknown'
          const missing = reason.includes('not configured')
          return Response.json(
            { error: missing ? 'clicks_not_configured' : 'clicks_failed' },
            { status: missing ? 503 : 502, headers: { 'cache-control': 'no-store' } },
          )
        }
      }

      return Response.json({ error: 'method_not_allowed' }, { status: 405, headers: { allow: 'GET, POST' } })
    }

    return env.ASSETS.fetch(request)
  },
}
