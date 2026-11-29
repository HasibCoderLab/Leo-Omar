import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { navItems } from '../data/site'

export function NotFound() {
  return (
    <section className="page-shell flex min-h-[calc(100svh-var(--header-h))] flex-col justify-center py-24">
      <Reveal>
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none -ml-2 block select-none font-display text-[clamp(8rem,30vw,26rem)] leading-[0.7] tracking-[-0.08em] text-ink opacity-[0.06]"
          >
            404
          </span>
          <div className="relative -mt-8 sm:-mt-14 lg:-mt-20">
            <p className="label text-muted">Error / 404</p>
            <h1 className="mt-6 font-display text-[clamp(3.8rem,14vw,12rem)] leading-[0.85] tracking-[-0.05em]">
              Off the <em className="text-accent">page.</em>
            </h1>
          </div>
        </div>

        <p className="mt-8 max-w-md text-lg leading-relaxed text-ink-soft">
          This address isn't part of the archive. The front door is still open.
        </p>

        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-3">
          <Link
            to="/"
            className="label inline-flex items-center gap-3 border-b border-accent py-3 text-accent transition-colors hover:text-ink"
          >
            Back to home
            <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
          </Link>
          <Link
            to="/projects"
            className="label inline-flex items-center gap-3 border-b border-line py-3 text-ink-soft transition-colors hover:text-accent"
          >
            Browse the frames
            <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-20 border-t border-line pt-6">
          <p className="label text-muted">Or try another chapter</p>
          <nav className="mt-4 flex flex-wrap gap-x-8 gap-y-2" aria-label="404 page navigation">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className="label py-2 text-ink-soft transition-colors hover:text-accent"
              >
                <span className="mr-2 text-muted">{item.index}</span>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </Reveal>
    </section>
  )
}
