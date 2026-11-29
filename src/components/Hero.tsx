import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { heroFacts, profile } from '../data/site'
import { Typewriter } from './Typewriter'

export function Hero() {
  const reduceMotion = useReducedMotion()

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduceMotion ? 0 : 0.13, delayChildren: 0.1 } },
  }

  const line = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 70 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 1, ease: [0.22, 1, 0.36, 1] as const },
    },
  }

  return (
    <section id="top" className="relative z-10 pt-[var(--header-h)]">
      <div className="page-shell flex min-h-[calc(100svh-var(--header-h))] flex-col justify-between pb-8 pt-10 lg:pt-16">
        <motion.div
          className="flex items-center justify-between gap-4"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.p variants={line} className="label text-muted">
            <span className="mr-3 inline-block size-1.5 bg-accent align-middle" />
            A personal archive — No. 01
          </motion.p>
          <motion.p variants={line} className="label text-muted text-right">
            {profile.location}
          </motion.p>
        </motion.div>

        <motion.div
          className="grid items-end gap-10 py-14 lg:grid-cols-12 lg:gap-6 lg:py-10"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <div className="lg:col-span-8">
            <motion.p variants={line} className="label mb-6 text-ink-soft">
              Student · Science · football · friends · photographs
            </motion.p>
            <motion.h1 variants={line} className="font-display tracking-[-0.045em]">
              <Typewriter
                text={profile.first}
                speed={110}
                startDelay={400}
                className="display-type block text-[clamp(4rem,17vw,15.5rem)] leading-[0.76]"
              />
              <Typewriter
                text={profile.last}
                speed={110}
                startDelay={900}
                trailing={<span className="text-ink">.</span>}
                className="display-type block text-[clamp(4rem,17vw,15.5rem)] italic leading-[0.9] text-accent"
              />
            </motion.h1>
            <motion.p
              variants={line}
              className="mt-8 max-w-lg text-base leading-relaxed text-ink-soft sm:text-lg"
            >
              <Typewriter
                text="An unfinished story from Rajshahi — kept in notes, photographs and the everyday in between."
                startDelay={1550}
              />
            </motion.p>
          </div>

          <motion.figure variants={line} className="lg:col-span-4 lg:pb-3">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-paper-deep sm:max-w-sm lg:ml-auto">
              <img
                 src="/images/portrait-main.jpg"
                 alt="Leo Omar in his school uniform, holding a book"
                 width={1536}
                 height={2048}
                 className="photo h-full w-full object-cover object-[50%_25%]"
                fetchPriority="high"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between border-t border-line pt-3 label text-muted">
              <span>Fig. 01 — Leo Omar</span>
              <span>Uniform &amp; all</span>
            </figcaption>
          </motion.figure>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="border-t border-line pt-5"
        >
          <div className="flex flex-wrap items-end justify-between gap-8">
            <dl className="flex flex-wrap gap-x-10 gap-y-5 sm:gap-x-16">
              {heroFacts.map((fact) => (
                <motion.div key={fact.label} variants={line}>
                  <dt className="label text-muted">{fact.label}</dt>
                  <dd className="mt-1.5 font-display text-xl leading-none">{fact.value}</dd>
                </motion.div>
              ))}
            </dl>
            <motion.div variants={line}>
              <Link
                to="/about"
                className="label inline-flex items-center gap-3 py-3 text-ink-soft transition-colors hover:text-accent"
              >
                Scroll to read
                <ArrowDown size={15} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
