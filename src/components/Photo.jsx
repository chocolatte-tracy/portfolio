import { SHOW_PHOTO_SLOTS } from '../content.js'

// One photo or screenshot.
// - With a src, it shows the image.
// - Without one, it shows a framed empty slot with a note saying what goes there,
//   as long as SHOW_PHOTO_SLOTS in content.js is true. Turn that off before
//   submitting, and any slot still empty disappears.
export default function Photo({ src, alt = '', caption, slot, ratio, position, number, className = '' }) {
  if (src) {
    return (
      <figure className={`photo ${className}`}>
        <img src={src} alt={alt} loading="lazy" style={ratio || position ? { aspectRatio: ratio, objectPosition: position } : undefined} />
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
    )
  }
  if (!SHOW_PHOTO_SLOTS) return null
  return (
    <figure className={`photo photo-slot ${className}`} aria-hidden="true">
      <div className="photo-frame" style={{ aspectRatio: ratio ?? '4 / 3' }}>
        <span className="photo-corner tl" />
        <span className="photo-corner tr" />
        <span className="photo-corner bl" />
        <span className="photo-corner br" />
        {number && <span className="photo-number">{number}</span>}
        <span className="photo-what">{slot}</span>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
