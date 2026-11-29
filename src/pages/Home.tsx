import { Gallery } from '../components/Gallery'
import { Hero } from '../components/Hero'
import { Marquee, Profile } from '../components/Profile'
import { Quote, School } from '../components/School'

export function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Profile />
      <School />
      <Quote />
      <Gallery />
    </>
  )
}
