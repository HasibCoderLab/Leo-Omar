import { Marquee, Profile } from '../components/Profile'
import { Quote } from '../components/School'

export function About() {
  return (
    <div className="pt-[var(--header-h)]">
      <Marquee />
      <Profile />
      <Quote />
    </div>
  )
}
