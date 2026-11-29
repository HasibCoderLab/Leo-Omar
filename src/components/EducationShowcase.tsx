import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import {
  educationRecords,
  type EducationRecord,
  type EducationStatus,
} from '../data/education'
import { Reveal } from './Reveal'

function StatusBadge({ status, label }: { status: EducationStatus; label: string }) {
  return (
    <span
      className={`label inline-flex items-center gap-2 border px-2.5 py-1.5 ${
        status === 'completed' ? 'border-accent text-accent' : 'border-line text-ink-soft'
      }`}
    >
      {status === 'completed' ? (
        <span className="inline-block size-1.5 bg-accent" />
      ) : (
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70" />
          <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
        </span>
      )}
      {label}
    </span>
  )
}

function FlipCard({ record, index }: { record: EducationRecord; index: number }) {
  const [flipped, setFlipped] = useState(false)
  const reduceMotion = useReducedMotion()
  const completed = record.status === 'completed'
  const number = String(index + 1).padStart(2, '0')

  const toggle = () => setFlipped((current) => !current)

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={toggle}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          toggle()
        }
      }}
      aria-pressed={flipped}
      aria-label={`${record.examination} — ${flipped ? 'show card front' : 'view details'}`}
      className="group w-full cursor-pointer text-left"
    >
      <div className="[perspective:1400px]">
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[34rem] w-full [transform-style:preserve-3d] sm:h-[32rem] lg:h-[30rem]"
        >
          <div
            className={`absolute inset-0 flex flex-col overflow-hidden border p-6 transition-colors duration-500 group-hover:border-accent [backface-visibility:hidden] sm:p-7 ${
              completed ? 'border-line bg-paper-deep' : 'border-line bg-surface'
            }`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 top-8 select-none font-display text-[9rem] leading-none text-ink opacity-[0.05]"
            >
              {number}
            </span>

            <div className="relative flex flex-wrap items-start justify-between gap-3">
              <p className="label text-muted">{number} / Education</p>
              <StatusBadge status={record.status} label={record.statusLabel} />
            </div>

            <div className="relative mt-9">
              <p className="font-display text-[clamp(3.5rem,9vw,5.5rem)] leading-[0.85] tracking-[-0.04em]">
                {record.examination}
              </p>
              <p className="label mt-3 text-accent">
                {completed ? record.academicStage : 'Upcoming milestone'}
              </p>
            </div>

            <div className="relative mt-8 border-t border-line pt-5">
              <p className="label text-muted">Institution</p>
              <p className="mt-2 font-display text-2xl leading-tight sm:text-3xl">
                {record.institution}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{record.level}</p>
            </div>

            {completed ? (
              <div className="relative mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-line pt-4">
                <div>
                  <p className="label text-muted">Board</p>
                  <p className="mt-1 font-display text-lg leading-tight">{record.board}</p>
                </div>
                <p className="label flex items-center gap-2 text-accent">
                  View details
                  <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                </p>
              </div>
            ) : (
              <div className="relative mt-auto">
                <div className="flex items-center gap-3">
                  <span className="size-2 rounded-full bg-accent" />
                  <span className="h-px flex-1 bg-line" />
                  <span className="size-2 rounded-full border border-line" />
                </div>
                <div className="mt-2 flex justify-between label text-muted">
                  <span>Now</span>
                  <span>Next</span>
                </div>
                <p className="label mt-4 flex items-center gap-2 text-accent">
                  View details
                  <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                </p>
              </div>
            )}
          </div>

          <div className="absolute inset-0 flex flex-col overflow-hidden bg-ink p-6 text-paper [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <p className="label text-muted">{record.examination} / Details</p>
              <span className="label text-muted">{number}</span>
            </div>

            <div className="mt-4 flex items-center gap-4 bg-surface p-2">
              <img
                src={record.image}
                alt={record.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-14 w-14 shrink-0 object-contain"
              />
              <span className="label text-ink-soft">{record.level}</span>
            </div>

            <div className="mt-5">
              <p className="label text-muted">{completed ? 'Result' : 'Academic result'}</p>
              <p
                className={`mt-1 font-display text-[clamp(2.2rem,6vw,4rem)] leading-none ${
                  completed ? 'text-accent' : 'text-paper'
                }`}
              >
                {record.result}
              </p>
              <div className="mt-3 h-px w-16 bg-accent" />
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[color:var(--line)] pt-3">
              <div>
                <dt className="label text-muted">Examination</dt>
                <dd className="mt-1 font-display text-base leading-tight">{record.examination}</dd>
              </div>
              <div>
                <dt className="label text-muted">Stage</dt>
                <dd className="mt-1 font-display text-base leading-tight">{record.academicStage}</dd>
              </div>
              <div>
                <dt className="label text-muted">Year</dt>
                <dd className="mt-1 font-display text-base leading-tight">{record.passingYear}</dd>
              </div>
              <div>
                <dt className="label text-muted">Board</dt>
                <dd className="mt-1 font-display text-base leading-tight">{record.board}</dd>
              </div>
              <div className="col-span-2">
                <dt className="label text-muted">Institution</dt>
                <dd className="mt-1 font-display text-base leading-tight">{record.institution}</dd>
              </div>
            </dl>

            <p className="mt-auto pt-3 text-sm leading-[1.55] text-[color:var(--ink-soft)]">
              {record.description}
            </p>
            <p className="label mt-2 text-accent">Click to return</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export function EducationShowcase() {
  return (
    <section className="page-shell py-24 lg:py-32">
      <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="label text-muted">Education / Archive</p>
          <h2 className="mt-6 max-w-3xl font-display text-[clamp(2.8rem,6vw,6rem)] leading-[0.95] tracking-[-0.035em]">
            A journey in two <em className="text-accent">chapters.</em>
          </h2>
        </div>
        <p className="label max-w-[200px] text-right text-muted">
          Click a card to open each chapter
        </p>
      </Reveal>

      <div className="grid gap-6 sm:grid-cols-2">
        {educationRecords.map((record, index) => (
          <Reveal key={record.id} delay={index * 0.08}>
            <FlipCard record={record} index={index} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
