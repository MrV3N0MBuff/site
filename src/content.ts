// Every string, link and number on the page. Data is from MrV3N0M_'s public
// profiles (Twitch, YouTube, TikTok, Instagram, Discord) as of Dec 2026.

export const brand = {
  name: 'MrV3N0M_',
  handle: '@mrv3n0m_',
  community: 'Venom crew',
  location: 'Netherlands',
}

export const links = {
  twitch: 'https://www.twitch.tv/mrv3n0m_',
  twitchClips: 'https://www.twitch.tv/mrv3n0m_/clips',
  twitchVideos: 'https://www.twitch.tv/mrv3n0m_/videos',
  youtube: 'https://www.youtube.com/@MrV3N0M',
  youtubeVideos: 'https://www.youtube.com/@MrV3N0M/videos',
  youtubeShorts: 'https://www.youtube.com/@MrV3N0M/shorts',
  tiktok: 'https://www.tiktok.com/@mrv3n0m_',
  instagram: 'https://www.instagram.com/mrv3n0m_/',
  discord: 'https://discord.gg/m78jatap3h',
}

export const nav = {
  links: [
    { label: 'Socials', href: '#socials' },
    { label: 'Media', href: '#media' },
    { label: 'About', href: '#about' },
  ],
  primary: { label: 'Watch on Twitch', href: links.twitch },
  secondary: { label: 'Discord', href: links.discord },
}

export const hero = {
  badge: 'Venom crew · Netherlands',
  title: 'MrV3N0M',
  highlight: '_',
  subtitle: 'Gaming, ranked chaos, clutch plays, and chill vibes.',
  description:
    'Streaming on Twitch, clipped up for YouTube, TikTok and Instagram, and always one message away in Discord. Pick a platform and stay a while.',
  primary: { label: 'Watch on Twitch', href: links.twitch },
  secondary: { label: 'Join the Discord', href: links.discord },
  // Copy for the channel card beside the hero.
  channel: {
    handle: '@mrv3n0m_',
    activity: 'Rocket League · ranked',
    country: 'NL',
    status: '2.1K+ on Twitch · 63 YouTube videos',
  },
}

// Rounded figures: they stay honest for longer than a precise snapshot.
export const stats = [
  { value: '2.1K+', label: 'Twitch followers' },
  { value: '37K+', label: 'YouTube views' },
  { value: '63', label: 'Videos uploaded' },
  { value: '5', label: 'Platforms' },
]

export const socials = {
  eyebrow: 'All the socials',
  title: 'Find the stream wherever you are',
  description: 'mrv3n0m_ on Twitch, TikTok and Instagram — the same channel everywhere. Follow the one you actually use.',
  items: [
    {
      key: 'twitch',
      name: 'Twitch',
      handle: 'mrv3n0m_',
      href: links.twitch,
      stat: '2.1K+ followers',
      note: 'Live streams, ranked chaos and clutch plays',
      color: '#a970ff',
      featured: true,
      action: 'Watch the stream',
    },
    {
      key: 'youtube',
      name: 'YouTube',
      handle: '@MrV3N0M',
      href: links.youtube,
      stat: '63 videos · 37K+ views',
      note: 'Highlights, intros and Rocket League clips',
      color: '#ff4d4d',
      featured: true,
      action: 'Subscribe',
    },
    {
      key: 'tiktok',
      name: 'TikTok',
      handle: '@mrv3n0m_',
      href: links.tiktok,
      stat: 'Short clips',
      note: 'Short clips and stream moments',
      color: '#25f4ee',
      action: 'See the clips',
    },
    {
      key: 'instagram',
      name: 'Instagram',
      handle: '@mrv3n0m_',
      href: links.instagram,
      stat: 'Reels & edits',
      note: 'Reels, edits and behind the scenes',
      color: '#f472b6',
      action: 'Follow',
    },
    {
      key: 'discord',
      name: 'Discord',
      handle: "MrV3N0M's Community",
      href: links.discord,
      stat: 'Community server',
      note: 'Chat between streams, clips and squad-ups',
      color: '#7c8cff',
      action: 'Join the server',
    },
  ],
}

export const media = {
  eyebrow: 'Latest from the channel',
  title: 'Clips, highlights and clutch plays',
  description:
    'Fresh from the stream. New clips land on YouTube, TikTok and Instagram most weeks.',
  featured: {
    title: 'MrV3N0M_ Intro',
    kind: 'Channel intro · 0:15',
    id: 'eIg7trIRYIk',
    href: 'https://www.youtube.com/watch?v=eIg7trIRYIk',
    thumb: '/media/intro.jpg',
  },
  items: [
    {
      title: 'Beat drop ➜ clean finish ⚽💥',
      kind: 'Rocket League clip · 0:19',
      id: 'E0bUALFZNDc',
      href: 'https://www.youtube.com/watch?v=E0bUALFZNDc',
      thumb: '/media/rocket-league.jpg',
    },
    {
      title: 'More clips, full sessions',
      kind: 'Twitch VODs & highlights',
      id: '',
      href: links.twitchVideos,
      thumb: '',
    },
  ],
  channels: [
    { label: 'Twitch clips', href: links.twitchClips, note: 'Best moments, clipped by chat' },
    { label: 'Twitch videos', href: links.twitchVideos, note: 'Past broadcasts & highlights' },
    { label: 'YouTube videos', href: links.youtubeVideos, note: 'All 63 uploads' },
    { label: 'YouTube Shorts', href: links.youtubeShorts, note: 'Quick hits' },
    { label: 'Instagram Reels', href: links.instagram, note: 'Edits and stream moments' },
  ],
}

export const about = {
  eyebrow: 'About',
  title: 'A venom-green channel, built on ranked chaos',
  paragraphs: [
    'MrV3N0M_ streams gaming — ranked chaos, clutch plays and chill vibes, in his own words. Sessions turn into Rocket League highlights and clips that land on YouTube, TikTok and Instagram shortly after.',
    'Behind the stream is the venom crew: a Discord community that keeps chatting between sessions, shares the best clips and fills the chat when the stream is offline.',
  ],
  facts: [
    { label: 'Streaming on', value: 'Twitch' },
    { label: 'Based in', value: 'Netherlands' },
    { label: 'On YouTube since', value: 'Sep 2020' },
    { label: 'Rocket League', value: 'Ranked chaos' },
    { label: 'Community', value: 'Venom crew' },
    { label: 'Handle everywhere', value: 'mrv3n0m_' },
  ],
  cta: {
    title: 'The chat is better with you in it',
    description: 'Join the venom crew on Discord, or catch the next stream live on Twitch.',
    primary: { label: 'Join the Discord', href: links.discord },
    secondary: { label: 'Follow on Twitch', href: links.twitch },
  },
}

export const footer = {
  blurb: 'Streams, clips and socials for MrV3N0M_ — gaming, ranked chaos and chill vibes.',
  platforms: [
    { label: 'Twitch', href: links.twitch },
    { label: 'YouTube', href: links.youtube },
    { label: 'TikTok', href: links.tiktok },
    { label: 'Instagram', href: links.instagram },
    { label: 'Discord', href: links.discord },
  ],
  legal: `© ${new Date().getFullYear()} MrV3N0M_. All streams, videos and clips belong to their creator.`,
}
