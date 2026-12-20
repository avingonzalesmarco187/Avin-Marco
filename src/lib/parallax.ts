import { animate, onScroll } from 'animejs'

/**
 * Scroll parallax: moves `el` up by `vh` percent of the screen height as the page scrolls
 * from top to bottom, and back down when scrolling up. Bigger numbers feel closer.
 */
export function parallax(el: Element, vh: number) {
  return animate(el, {
    y: ['0vh', `${-vh}vh`],
    ease: 'linear',
    autoplay: onScroll({ target: document.body, enter: 'top top', leave: 'bottom bottom', sync: true }),
  })
}
