# MrV3N0M_ — link hub

A single-page site for the streamer MrV3N0M_: every platform in one place, the
latest clips, and the story behind the channel.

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

## Deploy with Freebuff Sites

`deploy.json` already points at the build output. After `bun run build`, deploy
it with the `sites_deploy` tool from this directory.

## Data

Profile details (handles, follower counts, video titles) come from the public
Twitch, YouTube, TikTok and Instagram profiles as of December 2026. Update the
numbers in `src/content.ts` when they change.
