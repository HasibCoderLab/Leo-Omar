import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navItems, profile } from '../data/site'
import type { Theme } from '../hooks/useTheme'

type NavProps = {
  theme: Theme
  onToggleTheme: () => void
}

export function Nav({ theme, onToggleTheme }: NavProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const themeButton = (
    <button
      type="button"
      onClick={onToggleTheme}
      className="inline-flex size-10 items-center justify-center border border-line transition-colors hover:border-accent hover:text-accent"
      aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
    >
      {theme === 'light' ? <Moon size={16} strokeWidth={1.5} /> : <Sun size={16} strokeWidth={1.5} />}
    </button>
  )

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper">
        <div className="page-shell flex h-[72px] items-center justify-between gap-6">
          <Link to="/" className="group flex items-baseline gap-3" aria-label="Home">
            <span className="font-display text-2xl leading-none tracking-tight">L.O.</span>
            <span className="label hidden text-muted sm:inline">Personal Archive</span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `label transition-colors hover:text-accent ${
                    isActive ? 'text-accent' : 'text-ink-soft'
                  }`
                }
              >
                <span className="mr-2 text-muted">{item.index}</span>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="label hidden text-muted lg:inline">{profile.location}</span>
            <div className="hidden md:block">{themeButton}</div>
            <div className="flex items-center gap-2">
              <div className="md:hidden">{themeButton}</div>
              <button
                type="button"
                className="inline-flex size-10 items-center justify-center border border-line md:hidden"
                onClick={() => setMenuOpen((open) => !open)}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
              >
                {menuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-paper pt-[72px] md:hidden"
            initial={{ opacity: 0, y: reduceMotion ? 0 : -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -20 }}
            transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="page-shell flex flex-1 flex-col justify-center" aria-label="Mobile navigation">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: reduceMotion ? 0 : 0.08 * index + 0.1,
                    duration: reduceMotion ? 0 : 0.5,
                  }}
                >
                  <Link
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline justify-between border-b border-line py-5 font-display text-5xl leading-none"
                  >
                    {item.label}
                    <span className="label text-muted">{item.index}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="page-shell flex items-center justify-between border-t border-line py-6">
              <span className="label text-muted">Personal Archive — {profile.location}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
