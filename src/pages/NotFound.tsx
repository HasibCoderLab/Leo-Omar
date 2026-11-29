import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'

export function NotFound() {
  return (
    <section className="page-shell flex min-h-[calc(100svh-var(--header-h))] flex-col justify-center py-24">
      <Reveal>
        <p className="label text-muted">Error / 404</p>
        <h1 className="mt-6 font-display text-[clamp(3.8rem,14vw,12rem)] leading-[0.85] tracking-[-0.05em]">
          Off the <em className="text-accent">page.</em>
        </h1>
        <p className="mt-8 max-w-md text-lg leading-relaxed text-ink-soft">
          This address isn't part of the archive. The front door is still open.
        </p>
        <Link
          to="/"
          className="label mt-10 inline-flex items-center gap-3 border-b border-accent py-3 text-accent transition-colors hover:text-ink"
        >
          Back to home
          <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </Reveal>
    </section>
  )
}
