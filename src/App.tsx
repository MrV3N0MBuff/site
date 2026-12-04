import { MotionConfig } from 'motion/react'

import { FilmOverlay } from './components/FilmOverlay'
import { Marquee } from './components/Marquee'
import { About } from './sections/About'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Media } from './sections/Media'
import { Nav } from './sections/Nav'
import { Socials } from './sections/Socials'
import { brand, socials } from './content'

const ticker = [
  ...socials.items.map((social) => social.name),
  brand.community,
  'Ranked chaos',
  'Clutch plays',
  'Chill vibes',
]

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <FilmOverlay />
      <Nav />
      <main>
        <Hero />
        <Marquee items={ticker} />
        <Socials />
        <Media />
        <About />
      </main>
      <Footer />
    </MotionConfig>
  )
}
