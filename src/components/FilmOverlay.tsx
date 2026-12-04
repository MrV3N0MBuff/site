// Fixed, non-interactive layers that sit over the page like a lens: darkened
// edges and animated 35mm grain.
export function FilmOverlay() {
  return (
    <>
      <div aria-hidden className="film-vignette pointer-events-none fixed inset-0 z-40" />
      <div aria-hidden className="film-grain pointer-events-none fixed inset-0 z-[60]" />
    </>
  )
}
