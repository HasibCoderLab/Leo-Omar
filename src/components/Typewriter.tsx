import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { useReducedMotion } from 'framer-motion'

type TypewriterProps = {
  text: string
  speed?: number
  startDelay?: number
  className?: string
  trailing?: ReactNode
}

export function Typewriter({
  text,
  speed = 42,
  startDelay = 950,
  className,
  trailing,
}: TypewriterProps) {
  const reduceMotion = useReducedMotion()
  const [characters, setCharacters] = useState(reduceMotion ? text.length : 0)

  useEffect(() => {
    if (reduceMotion) {
      setCharacters(text.length)
      return
    }

    let index = 0
    let timer: number | undefined
    const type = () => {
      index += 1
      setCharacters(index)
      if (index >= text.length) return
      const pause = /[.,—]/.test(text[index - 1]) ? speed * 4 : speed
      timer = window.setTimeout(type, pause + Math.random() * 10)
    }
    const timeout = window.setTimeout(type, startDelay)

    return () => {
      window.clearTimeout(timeout)
      window.clearTimeout(timer)
    }
  }, [text, speed, startDelay, reduceMotion])

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-grid">
        <span className="col-start-1 row-start-1 select-none whitespace-pre-wrap text-transparent">
          {text}
          {trailing}
        </span>
        <span className="col-start-1 row-start-1 whitespace-pre-wrap">
          {text.slice(0, characters)}
          {characters >= text.length && trailing}
        </span>
      </span>
    </span>
  )
}
