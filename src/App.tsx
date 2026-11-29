import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Contact } from './components/Contact'
import { Nav } from './components/Nav'
import { useTheme } from './hooks/useTheme'
import { About } from './pages/About'
import { ContactPage } from './pages/ContactPage'
import { Education } from './pages/Education'
import { Home } from './pages/Home'
import { Projects } from './pages/Projects'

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

  return (
    <>
      <a
        href="#main"
        className="sr-only fixed left-5 top-5 z-[70] bg-ink px-4 py-2 text-paper focus:not-sr-only"
      >
        Skip to content
      </a>
      <ScrollToTop />
      <Nav theme={theme} onToggleTheme={toggle} />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/education" element={<Education />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {location.pathname !== '/contact' && <Contact />}
    </>
  )
}
