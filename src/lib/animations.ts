import { animate, remove, stagger } from 'animejs'

export function mountStagger(container: HTMLElement) {
  const cards = Array.from(container.querySelectorAll<HTMLElement>('[data-animate="card"]'))
  if (!cards.length) return

  remove(cards)
  animate(cards, {
    opacity: [0, 1],
    translateY: [14, 0],
    delay: stagger(70, { start: 80 }),
    duration: 720,
    easing: 'easeOutExpo',
  })
}

export function pulse(el: HTMLElement) {
  remove(el)
  animate(el, {
    scale: [1, 1.03, 1],
    duration: 520,
    easing: 'easeOutQuad',
  })
}

export function animateNumber(
  from: number,
  to: number,
  onUpdate: (current: number) => void,
  options?: { duration?: number; easing?: string },
) {
  const state = { value: from }
  remove(state)
  animate(state, {
    value: to,
    duration: options?.duration ?? 780,
    easing: options?.easing ?? 'easeOutExpo',
    update: () => onUpdate(state.value),
  })
}

export function animateStrokeDashoffset(
  el: SVGCircleElement,
  from: number,
  to: number,
  options?: { duration?: number; easing?: string; delay?: number },
) {
  remove(el)
  animate(el, {
    strokeDashoffset: [from, to],
    duration: options?.duration ?? 900,
    delay: options?.delay ?? 0,
    easing: options?.easing ?? 'easeOutExpo',
  })
}

