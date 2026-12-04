import { useState, type ReactNode } from 'react'

// Poster-first YouTube player: the custom thumbnail is shown until the visitor
// clicks, then the real player loads in place. Nothing is fetched from YouTube
// up front, and nobody has to leave the page to watch a clip.
export function LiteYouTube({
  id,
  title,
  className,
  children,
}: {
  id: string
  title: string
  className?: string
  children: ReactNode
}) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className={`relative overflow-hidden ${className ?? ''}`}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${title}`}
          className="group absolute inset-0 size-full cursor-pointer text-left"
        >
          {children}
        </button>
      )}
    </div>
  )
}
