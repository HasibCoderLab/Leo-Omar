import { profile } from '../data/site'
import { Reveal } from './Reveal'

const details = [
  { label: 'Institution', value: profile.school },
  { label: 'Section', value: profile.section },
  { label: 'Status', value: profile.status },
  { label: 'Place', value: profile.location },
]

export function School() {
  return (
    <section
      id="school"
      className="scroll-mt-[var(--header-h)] border-y border-line bg-surface py-24 lg:py-36"
    >
      <div className="page-shell">
        <Reveal className="mb-14 flex flex-wrap items-center justify-between gap-4">
          <p className="label text-muted">02 / School</p>
          <p className="label text-muted">The current chapter</p>
        </Reveal>

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.6rem,6.8vw,6.8rem)] leading-[0.92] tracking-[-0.035em]">
              Rajshahi
              <br />
              Cantonment
              <br />
              <span className="italic text-accent">Public School</span>
              <br />&amp; College
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5 lg:pt-3">
            <p className="mb-10 max-w-md text-lg leading-[1.7] text-ink-soft">
              A science stream, a uniform, and a day that rarely sits still. This is where the
              first chapter is being written.
            </p>
            <dl className="border-t border-line">
              {details.map((detail) => (
                <div
                  key={detail.label}
                  className="grid grid-cols-[minmax(0,0.32fr)_minmax(0,1fr)] gap-4 border-b border-line py-4"
                >
                  <dt className="label pt-1 text-muted">{detail.label}</dt>
                  <dd className="font-display text-xl leading-tight sm:text-2xl">{detail.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Quote() {
  return (
    <section className="page-shell py-28 lg:py-40">
      <Reveal>
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:gap-16">
          <span className="label pt-3 text-accent">✳</span>
          <blockquote className="max-w-5xl font-display text-[clamp(2.6rem,7vw,7rem)] italic leading-[0.98] tracking-[-0.03em]">
            “The start of a new journey.”
          </blockquote>
        </div>
        <div className="mt-10 flex items-center gap-4 pl-0 md:pl-12">
          <span className="h-px w-12 bg-accent" />
          <p className="label text-muted">
            Words written over a college group photograph — kept here as they were.
          </p>
        </div>
      </Reveal>
    </section>
  )
}
