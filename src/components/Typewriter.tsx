import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

type TypewriterProps = {
  words: readonly string[]
  typeSpeed?: number
  deleteSpeed?: number
  pause?: number
}

/** Types, holds, and deletes each phrase in turn with a blinking caret. */
export function Typewriter({ words, typeSpeed = 65, deleteSpeed = 35, pause = 1900 }: TypewriterProps) {
  const reduceMotion = useReducedMotion()
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduceMotion) {
      const id = window.setInterval(() => setWordIndex((i) => (i + 1) % words.length), 3200)
      return () => window.clearInterval(id)
    }

    const word = words[wordIndex % words.length]
    let delay = deleting ? deleteSpeed : typeSpeed
    let step: () => void

    if (!deleting && text === word) {
      delay = pause
      step = () => setDeleting(true)
    } else if (deleting && text === '') {
      delay = 350
      step = () => {
        setDeleting(false)
        setWordIndex((i) => (i + 1) % words.length)
      }
    } else {
      step = () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
    }

    const id = window.setTimeout(step, delay)
    return () => window.clearTimeout(id)
  }, [text, deleting, wordIndex, words, reduceMotion, typeSpeed, deleteSpeed, pause])

  const shown = reduceMotion ? words[wordIndex % words.length] : text

  return (
    <span className="inline-flex items-center">
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden>{shown}</span>
      <span aria-hidden className="ml-1.5 inline-block h-[1.05em] w-[3px] animate-blink rounded-full bg-cyan" />
    </span>
  )
}
