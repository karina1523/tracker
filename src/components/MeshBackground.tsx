import { useEffect, useRef } from 'react'
import { animate } from 'animejs'

export function MeshBackground() {
  const indigoRef = useRef<HTMLDivElement | null>(null)
  const fuchsiaRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const indigo = indigoRef.current
    const fuchsia = fuchsiaRef.current
    if (!indigo || !fuchsia) return

    const makeLoop = (el: HTMLElement, seed: number) => {
      const base = {
        x: seed % 2 === 0 ? -30 : 30,
        y: seed % 3 === 0 ? -20 : 20,
      }

      return animate(el, {
        translateX: [
          base.x,
          base.x * -0.2,
          base.x * 0.6,
          base.x * -0.5,
          base.x,
        ],
        translateY: [
          base.y,
          base.y * 0.8,
          base.y * -0.5,
          base.y * 0.2,
          base.y,
        ],
        scale: [1, 1.06, 1.02, 1.08, 1],
        easing: 'easeInOutSine',
        duration: 22000,
        loop: true,
        direction: 'alternate',
        autoplay: true,
      })
    }

    const a = makeLoop(indigo, 2)
    const b = makeLoop(fuchsia, 3)
    return () => {
      a.pause?.()
      b.pause?.()
    }
  }, [])

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-slate-950" />
      <div
        ref={indigoRef}
        className="absolute -left-24 top-[-6rem] h-[28rem] w-[28rem] rounded-full bg-indigo-500/20 blur-3xl"
      />
      <div
        ref={fuchsiaRef}
        className="absolute -right-24 bottom-[-7rem] h-[30rem] w-[30rem] rounded-full bg-fuchsia-500/20 blur-3xl"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/20 to-slate-950" />
    </div>
  )
}

