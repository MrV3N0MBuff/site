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

## Deploy with Freebuff Sites

`deploy.json` already points at the build output. After `bun run build`, deploy
it with the `sites_deploy` tool from this directory.

## Data

Profile details (handles, follower counts, video titles) come from the public
Twitch, YouTube, TikTok and Instagram profiles as of December 2026. Update the
numbers in `src/content.ts` when they change.
