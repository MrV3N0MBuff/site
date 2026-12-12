# MrV3N0M_ — link hub

A single-page site for the streamer MrV3N0M_: every platform in one place, the
latest clips, and the story behind the channel.

- Live site: https://mrv3n0m-streams-clips-and-socials-9ttmy6.freebuff.site
- Source: https://github.com/MrV3N0MBuff/site

- `src/content.ts` holds every link, stat and piece of copy. Start there.
- `src/sections/*` are the page sections; `src/App.tsx` stacks them.
- `src/styles.css` holds the design tokens (venom-green palette, radii, fonts,
  keyframes). Bordered surfaces use the `depth` utility instead of a border.
- `public/media/*` are the clip thumbnails.
- `src/worker/index.ts` is the Cloudflare Worker in front of the static site.

## Run it

```sh
bun install
bun run dev        # http://localhost:5173 (Vite + the Worker in workerd)
bun run build      # dist/client (assets) + dist/mrv3n0m_links/index.js (Worker)
```

## Live status

`/api/live` reports whether the channel is streaming right now. It asks Twitch
Helix when `TWITCH_CLIENT_ID` and `TWITCH_CLIENT_SECRET` are configured, and
falls back to DecAPI's public uptime mirror when they are not — or when Twitch
errors — so the live pill never depends on one source. Add both names as secrets
on the deployed Site to switch to the official API; for local work put them in an
untracked `.dev.vars` (see `.dev.vars.example`). The response shape is stable:
`{ live, uptime, startedAt, source, checkedAt }`.

## Link click counts

`/api/clicks` counts how often each platform card is pressed. The counts live in
the Supabase project `suhphpjkiwekxvbwkhrh` (eu-west-1), table
`public.link_clicks`. Anon may read the table and may add exactly one click
through `record_click(slug)`; it cannot write the table directly.

- `GET /api/clicks` → `{ counts: { twitch: 3, youtube: 1, … } }`
- `POST /api/clicks` with `{"slug":"twitch"}` → `{ slug, clicks }`
- `src/lib/clicks.ts` sends that POST when a card is pressed. A failed send
  never blocks the link.
- Allowed slugs: `twitch`, `youtube`, `tiktok`, `instagram`, `discord`.

Set `SUPABASE_URL` and `SUPABASE_ANON_KEY` in an untracked `.dev.vars` for local
work, and as secrets on the deployed Site. The anon key is meant to be public;
Row Level Security keeps it read-only. Without both names, the route answers
`503 clicks_not_configured` and the site still works.

The whole stack is free: Supabase Free (500 MB, 2 active projects), Cloudflare
Workers Free (100,000 requests a day), Freebuff Sites for hosting.

## Deploy with Freebuff Sites

`deploy.json` already points at the build output. After `bun run build`, deploy
it with the `sites_deploy` tool from this directory.

## Data

Profile details (handles, follower counts, video titles) come from the public
Twitch, YouTube, TikTok and Instagram profiles as of December 2026. Update the
numbers in `src/content.ts` when they change.
