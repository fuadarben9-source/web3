import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'

const MouseModeContext = createContext(null)
const STORAGE_KEY = 'afu-mouse-mode'

function canUseCustomCursor() {
  if (typeof window === 'undefined') return false
  const finePointer = window.matchMedia('(pointer: fine)').matches
  const canHover = window.matchMedia('(hover: hover)').matches
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return finePointer && canHover && !reduced
}

function readPreference() {
  if (typeof window === 'undefined') return true
  const saved = window.localStorage.getItem(STORAGE_KEY)
  return saved !== 'off'
}

export function MouseModeProvider({ children }) {
  const [enabled, setEnabled] = useState(readPreference)
  const [supported, setSupported] = useState(canUseCustomCursor)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)')
    const hover = window.matchMedia('(hover: hover)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setSupported(fine.matches && hover.matches && !reduced.matches)
    update()
    fine.addEventListener('change', update)
    hover.addEventListener('change', update)
    reduced.addEventListener('change', update)
    return () => {
      fine.removeEventListener('change', update)
      hover.removeEventListener('change', update)
      reduced.removeEventListener('change', update)
    }
  }, [])

  useEffect(() => {
    const active = enabled && supported
    document.documentElement.classList.toggle('cursor-custom', active)
    window.localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off')
  }, [enabled, supported])

  const value = useMemo(
    () => ({
      enabled,
      supported,
      active: enabled && supported,
      toggle: () => setEnabled((current) => !current),
      setEnabled,
    }),
    [enabled, supported],
  )

  return <MouseModeContext.Provider value={value}>{children}</MouseModeContext.Provider>
}

export function useMouseMode() {
  const context = useContext(MouseModeContext)
  if (!context) throw new Error('useMouseMode must be used within MouseModeProvider')
  return context
}

/** Kursor kustom: titik presisi + lingkaran yang mengikuti dengan easing halus. */
export function MouseCursor() {
  const { active } = useMouseMode()
  const [ready, setReady] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [pressed, setPressed] = useState(false)
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: 0, seen: false })

  useEffect(() => {
    if (!active) {
      setReady(false)
      setHovering(false)
      setPressed(false)
      pos.current.seen = false
      return undefined
    }

    const place = (element, x, y) => {
      if (element) {
        element.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      }
    }

    const onMove = (event) => {
      pos.current.tx = event.clientX
      pos.current.ty = event.clientY
      if (!pos.current.seen) {
        pos.current.x = event.clientX
        pos.current.y = event.clientY
        pos.current.seen = true
        place(ringRef.current, event.clientX, event.clientY)
      }
      place(dotRef.current, event.clientX, event.clientY)
      setReady(true)
    }

    const onOver = (event) => {
      const target = event.target
      if (!(target instanceof Element)) return
      setHovering(
        Boolean(
          target.closest(
            "a, button, [role='button'], input, textarea, select, label, summary, [data-cursor='hover']",
          ),
        ),
      )
    }

    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)
    const onLeave = () => setReady(false)
    const onEnter = () => setReady(true)

    const animate = () => {
      pos.current.x += (pos.current.tx - pos.current.x) * 0.18
      pos.current.y += (pos.current.ty - pos.current.y) * 0.18
      place(ringRef.current, pos.current.x, pos.current.y)
      pos.current.raf = window.requestAnimationFrame(animate)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    window.addEventListener('blur', onLeave)
    document.documentElement.addEventListener('mouseleave', onLeave)
    document.documentElement.addEventListener('mouseenter', onEnter)
    pos.current.raf = window.requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('blur', onLeave)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.documentElement.removeEventListener('mouseenter', onEnter)
      window.cancelAnimationFrame(pos.current.raf)
    }
  }, [active])

  if (!active) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      <span
        ref={ringRef}
        className={`absolute left-0 top-0 rounded-full border transition-[opacity,width,height,background-color,border-color] duration-150 ${
          ready ? 'opacity-100' : 'opacity-0'
        } ${
          pressed
            ? 'h-7 w-7 border-accent bg-accent/20'
            : hovering
              ? 'h-12 w-12 border-accent bg-accent/10'
              : 'h-9 w-9 border-accent/60 bg-accent/5'
        }`}
        style={{ willChange: 'transform' }}
      />
      <span
        ref={dotRef}
        className={`absolute left-0 top-0 h-2 w-2 rounded-full bg-accent transition-opacity duration-150 ${
          ready && !hovering && !pressed ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ willChange: 'transform' }}
      />
    </div>
  )
}
