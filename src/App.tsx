import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Contact } from './components/Contact'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Nav } from './components/Nav'
import { usePageMeta } from './hooks/usePageMeta'
import { useTheme } from './hooks/useTheme'
import { About } from './pages/About'
import { ContactPage } from './pages/ContactPage'
import { Education } from './pages/Education'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Memories } from './pages/Memories'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    const root = document.documentElement
    const previous = root.style.scrollBehavior
    root.style.scrollBehavior = 'auto'
    window.scrollTo(0, 0)
    root.style.scrollBehavior = previous
  }, [pathname])

  return null
}

export default function App() {
  const { theme, toggle } = useTheme()
  const location = useLocation()
  usePageMeta()

  return (
    <>
      <a
        href="#main"
        className="sr-only fixed left-5 top-5 z-[70] bg-ink px-4 py-3 text-paper focus:not-sr-only"
      >
        Skip to content
      </a>
      <ScrollToTop />
      <Nav theme={theme} onToggleTheme={toggle} />
      <main id="main" tabIndex={-1}>
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/education" element={<Education />} />
            <Route path="/memories" element={<Memories />} />
            <Route path="/projects" element={<Navigate to="/memories" replace />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ErrorBoundary>
      </main>
      {location.pathname !== '/contact' && <Contact />}
    </>
  )
}
