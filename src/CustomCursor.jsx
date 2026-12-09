import { useEffect, useRef, useState } from 'react'
import './CustomCursor.css'

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input[type="button"], input[type="submit"]'

function getSurfaceTone(element) {
  for (let current = element; current; current = current.parentElement) {
    const color = window.getComputedStyle(current).backgroundColor
    const channels = color.match(/[\d.]+/g)
    if (!channels || channels.length < 3) continue
    if (channels.length > 3 && Number(channels[3]) < 0.05) continue

    const [red, green, blue] = channels.map(Number)
    const luminance = (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255
    return luminance < 0.4 ? 'light' : 'dark'
  }

  return 'dark'
}

function CursorImage({ className }) {
  return (
    <img
      className={className}
      src="/images/files/cursor.jpg"
      alt=""
      aria-hidden="true"
      draggable="false"
    />
  )
}

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const cursorRef = useRef(null)
  const trailRef = useRef(null)
  const leafRef = useRef(null)

  useEffect(() => {
    const pointerPreference = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 681px)',
    )
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')

    const updateAvailability = () => {
      const shouldEnable = pointerPreference.matches && !motionPreference.matches
      document.documentElement.classList.toggle('has-leaf-cursor', shouldEnable)
      setEnabled(shouldEnable)
    }

    updateAvailability()
    pointerPreference.addEventListener('change', updateAvailability)
    motionPreference.addEventListener('change', updateAvailability)
    window.addEventListener('resize', updateAvailability, { passive: true })

    return () => {
      pointerPreference.removeEventListener('change', updateAvailability)
      motionPreference.removeEventListener('change', updateAvailability)
      window.removeEventListener('resize', updateAvailability)
      document.documentElement.classList.remove('has-leaf-cursor')
    }
  }, [])

  useEffect(() => {
    if (!enabled) return undefined

    const cursor = cursorRef.current
    const trail = trailRef.current
    const leaf = leafRef.current
    if (!cursor || !trail || !leaf) return undefined

    let frame = 0
    let previousPosition = null
    let pendingPosition = null

    const updatePosition = () => {
      frame = 0
      if (!pendingPosition) return

      const { x, y, angle } = pendingPosition
      trail.style.setProperty('--cursor-x', `${x - 38}px`)
      trail.style.setProperty('--cursor-y', `${y - 11}px`)
      trail.style.setProperty('--cursor-angle', `${angle * 0.65}deg`)
      leaf.style.setProperty('--cursor-x', `${x - 42}px`)
      leaf.style.setProperty('--cursor-y', `${y - 13}px`)
      leaf.style.setProperty('--cursor-angle', `${angle}deg`)
      cursor.classList.add('is-visible')
    }

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return

      const x = event.clientX
      const y = event.clientY
      const deltaX = previousPosition ? x - previousPosition.x : 0
      const deltaY = previousPosition ? y - previousPosition.y : 0
      const angle = Math.max(-9, Math.min(9, deltaX * 0.22 - deltaY * 0.06))

      previousPosition = { x, y }
      pendingPosition = { x, y, angle }
      if (!frame) frame = requestAnimationFrame(updatePosition)
    }

    const handlePointerOver = (event) => {
      const target = event.target instanceof Element ? event.target : null
      const interactive = target?.closest(INTERACTIVE_SELECTOR)
      const galleryItem = target?.closest('.gallery-item')

      cursor.classList.toggle('is-interactive', Boolean(interactive))
      cursor.classList.toggle('is-gallery', Boolean(galleryItem))

      if (interactive) cursor.dataset.tone = getSurfaceTone(interactive)
      else cursor.removeAttribute('data-tone')
    }

    const hideCursor = () => {
      cursor.classList.remove('is-visible', 'is-interactive', 'is-gallery')
      cursor.removeAttribute('data-tone')
      previousPosition = null
    }

    const handlePointerOut = (event) => {
      if (!event.relatedTarget) hideCursor()
    }

    document.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerover', handlePointerOver, true)
    window.addEventListener('pointerout', handlePointerOut)
    window.addEventListener('blur', hideCursor)

    return () => {
      document.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerover', handlePointerOver, true)
      window.removeEventListener('pointerout', handlePointerOut)
      window.removeEventListener('blur', hideCursor)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div ref={cursorRef} className="leaf-cursor" aria-hidden="true">
      <div ref={trailRef} className="leaf-cursor__trail">
        <CursorImage className="leaf-cursor__image" />
      </div>
      <div ref={leafRef} className="leaf-cursor__leaf">
        <CursorImage className="leaf-cursor__image" />
      </div>
    </div>
  )
}
