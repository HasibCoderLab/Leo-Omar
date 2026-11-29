import { Marquee, Profile } from '../components/Profile'
import { Quote } from '../components/School'

export function About() {
  return (
    <div className="pt-[72px]">
      <Marquee />
      <Profile />
      <Quote />
    </div>
  )
}
