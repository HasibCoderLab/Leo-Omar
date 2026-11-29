import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { frames } from '../data/site'
import { Reveal } from './Reveal'

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)
  const reduceMotion = useReducedMotion()

  const open = (index: number) => {
    previousFocus.current = document.activeElement as HTMLElement
    setActiveIndex(index)
  }

  const close = useCallback(() => {
    setActiveIndex(null)
    previousFocus.current?.focus()
  }, [])

  const step = useCallback((direction: number) => {
    setActiveIndex((current) =>
      current === null ? null : (current + direction + frames.length) % frames.length,
    )
  }, [])

  useEffect(() => {
    if (activeIndex === null) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
      if (event.key !== 'Tab') return
      const dialog = document.querySelector<HTMLElement>('[role="dialog"]')
      if (!dialog) return
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('button, a[href]'))
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeIndex, close, step])

  const active = activeIndex === null ? null : frames[activeIndex]

  return (
    <section id="frames" className="scroll-mt-[var(--header-h)] border-t border-line py-24 lg:py-36">
      <div className="page-shell">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label text-muted">03 / Frames</p>
            <h2 className="mt-6 max-w-3xl font-display text-[clamp(2.8rem,6vw,6rem)] leading-[0.95] tracking-[-0.035em]">
              Things I wanted to <em className="text-accent">keep.</em>
            </h2>
          </div>
          <p className="label max-w-[200px] text-right text-muted">
            A small shelf of moments — {frames.length} photographs
          </p>
        </Reveal>

        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 lg:gap-7">
          {frames.map((frame, index) => (
            <Reveal
              key={frame.id}
              delay={(index % 3) * 0.07}
              className="mb-5 break-inside-avoid lg:mb-7"
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => open(index)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    open(index)
                  }
                }}
                className="group w-full cursor-pointer text-left"
                aria-label={`Open photograph: ${frame.title}`}
              >
                <div className={`relative w-full overflow-hidden bg-paper-deep ${frame.ratio}`}>
                  <img
                    src={frame.src}
                    alt={frame.alt}
                    loading="lazy"
                    decoding="async"
                    className="photo h-full w-full object-cover"
                  />
                  <span className="label absolute left-3 top-3 bg-paper px-2 py-1 text-ink">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-3 border-t border-line pt-2.5">
                  <span className="min-w-0 break-words font-display text-xl leading-tight transition-colors group-hover:text-accent">
                    {frame.title}
                  </span>
                  <span className="label shrink-0 text-right text-muted">{frame.meta}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-ink text-paper"
            role="dialog"
            aria-modal="true"
            aria-label={`Photograph viewer: ${active.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.3 }}
          >
            <div className="page-shell flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-[color:var(--line)]">
              <p className="label text-muted">
                Frame {String(activeIndex! + 1).padStart(2, '0')} / {String(frames.length).padStart(2, '0')}
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                className="inline-flex size-11 items-center justify-center border border-[color:var(--line)] transition-colors hover:border-accent hover:text-accent"
                aria-label="Close photograph viewer"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden p-5 sm:p-10">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.id}
                  src={active.src}
                  alt={active.alt}
                  decoding="async"
                  initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: reduceMotion ? 1 : 1.02 }}
                  transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-contain"
                />
              </AnimatePresence>
            </div>

            <div className="page-shell flex shrink-0 items-center justify-between gap-6 border-t border-[color:var(--line)] py-5">
              <div>
                <p className="font-display text-2xl leading-none sm:text-3xl">{active.title}</p>
                <p className="label mt-2 text-muted">{active.meta}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="inline-flex size-11 items-center justify-center border border-[color:var(--line)] transition-colors hover:border-accent hover:text-accent"
                  aria-label="Previous photograph"
                >
                  <ArrowLeft size={18} strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="inline-flex size-11 items-center justify-center border border-[color:var(--line)] transition-colors hover:border-accent hover:text-accent"
                  aria-label="Next photograph"
                >
                  <ArrowRight size={18} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
