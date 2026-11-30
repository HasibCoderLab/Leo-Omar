import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Facebook, MessageCircle, MoveUp } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { navItems, profile } from '../data/site'
import { Reveal } from './Reveal'

export function ContactContent() {
  const reduceMotion = useReducedMotion()
  const contentRef = useRef<HTMLDivElement>(null)
  const [hoveredLink, setHoveredLink] = useState<string | null>(null)

  const { scrollYProgress } = useScroll({
    target: contentRef,
    offset: ['start end', 'end end'],
  })
  const nameOpacity = useTransform(
    scrollYProgress,
    [0, 0.4],
    reduceMotion ? [1, 1] : [0.35, 1],
  )

  return (
    <div ref={contentRef} className="page-shell pb-8 pt-24 lg:pb-10 lg:pt-36">
      <Reveal className="flex flex-wrap items-center justify-between gap-4">
        <p className="label text-muted">04 / Contact</p>
        <p className="label inline-flex items-center gap-3 text-muted">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70" />
            <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
          </span>
          The next page is unwritten
        </p>
      </Reveal>

      <Reveal delay={0.08} className="mt-16 grid gap-12 lg:grid-cols-12">
        <h2 className="font-display text-[clamp(2.8rem,6.5vw,6.5rem)] leading-[0.96] tracking-[-0.035em] lg:col-span-8">
          Still here. <em className="text-accent">Still curious.</em>
        </h2>

        <div className="flex flex-col justify-end gap-8 lg:col-span-4">
          <p className="max-w-sm leading-[1.75] text-[color:var(--ink-soft)]">
            If you'd like to say hello, the door is over there — same as always.
          </p>

          <a
            href={profile.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center gap-4 overflow-hidden border border-[color:var(--line)] px-5 py-5 text-paper transition-colors duration-500 hover:border-accent"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-accent transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-focus-visible:translate-x-0"
            />
            <span className="relative flex size-11 shrink-0 items-center justify-center border border-current transition-colors duration-500 group-hover:border-paper">
              <Facebook size={18} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <span className="relative flex-1">
              <span className="label block opacity-60 transition-opacity duration-500 group-hover:opacity-90">
                Let's connect
              </span>
              <span className="mt-1 block font-display text-xl leading-none">
                Find me on Facebook
              </span>
            </span>
            <ArrowUpRight
              size={18}
              strokeWidth={1.5}
              aria-hidden="true"
              className="relative shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>

          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center gap-4 overflow-hidden border border-[color:var(--line)] px-5 py-5 text-paper transition-colors duration-500 hover:border-accent"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-accent transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-focus-visible:translate-x-0"
            />
            <span className="relative flex size-11 shrink-0 items-center justify-center border border-current transition-colors duration-500 group-hover:border-paper">
              <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <span className="relative flex-1">
              <span className="label block opacity-60 transition-opacity duration-500 group-hover:opacity-90">
                Let's connect
              </span>
              <span className="mt-1 block font-display text-xl leading-none">
                WhatsApp — {profile.whatsappNumber}
              </span>
            </span>
            <ArrowUpRight
              size={18}
              strokeWidth={1.5}
              aria-hidden="true"
              className="relative shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </Reveal>

      <Reveal className="mt-24 border-t border-[color:var(--line)] pt-6 lg:mt-32">
        <p className="label text-muted">Elsewhere in this archive</p>
        <nav className="mt-6 grid grid-cols-2 gap-x-8 sm:grid-cols-4" aria-label="Footer navigation">
          {navItems.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              onMouseEnter={() => setHoveredLink(item.id)}
              onMouseLeave={() => setHoveredLink(null)}
              onFocus={() => setHoveredLink(item.id)}
              onBlur={() => setHoveredLink(null)}
              className="group flex items-baseline justify-between gap-2 border-b border-[color:var(--line)] py-4 transition-colors hover:text-accent"
            >
              <span className="font-display text-xl leading-none sm:text-2xl">{item.label}</span>
              <span className="label text-muted transition-transform duration-500 group-hover:-translate-y-1 group-hover:text-accent">
                {item.index}
              </span>
            </Link>
          ))}
        </nav>

        <div className="relative mt-3 h-px w-full bg-[color:var(--line)]">
          <AnimatePresence>
            {hoveredLink && (
              <motion.span
                key={hoveredLink}
                layoutId="footer-active-link"
                className="absolute inset-y-0 left-0 bg-accent"
                style={{
                  width: `${((navItems.findIndex((item) => item.id === hoveredLink) + 1) / navItems.length) * 100}%`,
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
          </AnimatePresence>
        </div>
      </Reveal>

      <div className="mt-24 overflow-hidden lg:mt-32">
          <motion.p
            aria-hidden="true"
            style={{ opacity: nameOpacity }}
            className="select-none whitespace-nowrap font-display text-[clamp(2.8rem,13vw,17rem)] leading-[0.78] tracking-[-0.055em]"
          >
          {profile.first.toUpperCase()} {profile.last.toUpperCase()}
        </motion.p>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[color:var(--line)] pt-5 label text-muted">
        <span>Personal Archive — {profile.location}</span>
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <Link to="/" className="group inline-flex items-center gap-2 py-3 transition-colors hover:text-accent">
          Back to top
          <MoveUp
            size={14}
            strokeWidth={1.5}
            aria-hidden="true"
            className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1"
          />
        </Link>
      </div>
    </div>
  )
}

export function Contact() {
  return (
    <footer id="contact" className="scroll-mt-[var(--header-h)] bg-ink text-paper">
      <ContactContent />
    </footer>
  )
}
