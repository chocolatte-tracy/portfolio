import { useEffect, useRef } from 'react'

// A custom cursor: a small dot plus a ring that trails behind it.
// Both are white with `mix-blend-mode: difference`, which inverts whatever is
// underneath, so the cursor looks dark on the light pages and light on the dark ones.
// Over links and buttons the ring grows. Touch screens keep their normal behavior.
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    // Only for a real mouse or trackpad.
    if (!window.matchMedia('(pointer: fine)').matches) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.documentElement.classList.add('custom-cursor')

    let x = -100
    let y = -100
    let rx = x
    let ry = y
    let frame

    const onMove = (e) => {
      x = e.clientX
      y = e.clientY
      dot.current.style.transform = `translate(${x}px, ${y}px)`
      const hovering = e.target.closest('a, button, [role="button"]')
      ring.current.classList.toggle('hover', Boolean(hovering))
      dot.current.classList.toggle('hover', Boolean(hovering))
    }
    const onLeave = () => ring.current.classList.add('hidden')
    const onEnter = () => ring.current.classList.remove('hidden')
    const onDown = () => ring.current.classList.add('down')
    const onUp = () => ring.current.classList.remove('down')

    // The ring eases toward the pointer each frame, which gives the trailing feel.
    const loop = () => {
      rx += (x - rx) * (still ? 1 : 0.18)
      ry += (y - ry) * (still ? 1 : 0.18)
      ring.current.style.transform = `translate(${rx}px, ${ry}px)`
      frame = requestAnimationFrame(loop)
    }
    loop()

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.documentElement.classList.remove('custom-cursor')
    }
  }, [])

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  )
}
