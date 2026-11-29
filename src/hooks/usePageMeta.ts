import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

type PageMeta = {
  title: string
  description: string
}

const pages: Record<string, PageMeta> = {
  '/': {
    title: 'Leo Omar — Personal Archive',
    description:
      'The personal archive of Leo Omar — notes, frames, and the small things worth keeping.',
  },
  '/about': {
    title: 'About — Leo Omar',
    description:
      'A little about Leo Omar, an HSC first-year science student from Rajshahi, Bangladesh.',
  },
  '/education': {
    title: 'Education — Leo Omar',
    description:
      'The academic journey of Leo Omar: completed SSC at Charmohonpur High School and ongoing HSC in Rajshahi.',
  },
  '/memories': {
    title: 'Memories — Leo Omar',
    description: 'A small shelf of photographs and memories kept by Leo Omar.',
  },
  '/contact': {
    title: 'Contact — Leo Omar',
    description: 'Get in touch with Leo Omar through Facebook.',
  },
  '/404': {
    title: 'Page not found — Leo Omar',
    description: 'The page you were looking for is not part of this archive.',
  },
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.content = content
}

export function usePageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = pages[pathname] ?? pages['/404']
    const origin = (import.meta.env.VITE_SITE_URL || window.location.origin).replace(/\/$/, '')
    const url = `${origin}${pathname === '/' ? '' : pathname}`

    document.title = page.title
    upsertMeta('name', 'description', page.description)
    upsertMeta('property', 'og:title', page.title)
    upsertMeta('property', 'og:description', page.description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('name', 'twitter:title', page.title)
    upsertMeta('name', 'twitter:description', page.description)

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url
  }, [pathname])
}
