// A strip of words that scrolls sideways forever.
// The list is drawn twice so the loop has no gap; CSS moves it by half its width.
export default function Marquee({ words }) {
  const row = words.map((w, i) => (
    <span key={i} className="marquee-word">
      {w}
      <span className="marquee-dot" aria-hidden="true">✦</span>
    </span>
  ))
  return (
    <div className="marquee" aria-label={words.join(', ')}>
      <div className="marquee-track" aria-hidden="true">
        {row}
        {row}
      </div>
    </div>
  )
}
