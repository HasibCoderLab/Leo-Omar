import { interests } from '../data/site'
import { Reveal } from './Reveal'

export function Marquee() {
  const words = ['HSC First Year', 'Science', 'Rajshahi', 'Football', 'Photographs']
  const strip = (
    <div className="flex shrink-0 items-center gap-10 pr-10 sm:gap-16 sm:pr-16">
      {words.map((word) => (
        <span key={word} className="flex items-center gap-10 sm:gap-16">
          {word}
          <span className="text-accent">✳</span>
        </span>
      ))}
    </div>
  )

  return (
    <div
      className="relative z-20 overflow-hidden border-y border-line py-16 sm:py-20"
      aria-hidden="true"
    >
      <div className="diagonal-track">
        <div className="marquee-track flex w-max label text-muted">
          {strip}
          {strip}
        </div>
      </div>
    </div>
  )
}

export function Profile() {
  return (
    <section id="profile" className="scroll-mt-[var(--header-h)] py-24 lg:py-36">
      <div className="page-shell grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-3">
          <Reveal>
            <p className="label text-muted">01 / Profile</p>
            <div className="mt-5 h-px w-16 bg-accent" />
            <div className="mt-8 w-full max-w-[190px] bg-paper-deep p-4">
              <img
                src="/images/college-crest.jpg"
                alt="Crest of Rajshahi Cantonment Public School & College"
                width={474}
                height={484}
                loading="lazy"
                decoding="async"
                className="photo block h-auto w-full object-contain"
              />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-9">
          <Reveal>
            <h2 className="max-w-5xl font-display text-[clamp(2.8rem,6.5vw,6.5rem)] leading-[0.95] tracking-[-0.035em]">
              Somewhere between the syllabus <em className="text-accent">and</em> the sidelines.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-10 md:grid-cols-12">
            <Reveal delay={0.1} className="md:col-span-7">
              <p className="text-lg leading-[1.75] text-ink-soft">
                I'm Leo Omar — an HSC first-year science student at Rajshahi Cantonment Public
                School &amp; College. Most days are textbooks, classwork and the slow work of
                figuring things out.
              </p>
              <p className="mt-6 text-base leading-[1.8] text-muted">
                The hours I remember later are the ones outside the timetable: a game on the
                turf, lunch that runs long, a good photograph, people worth keeping up with.
                This page is a small shelf for those.
              </p>
            </Reveal>

            <Reveal delay={0.2} className="md:col-span-5">
              <p className="label mb-5 text-muted">Things that show up often</p>
              <ul className="border-t border-line">
                {interests.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-center justify-between border-b border-line py-3.5"
                  >
                    <span className="font-display text-xl">{item}</span>
                    <span className="label text-muted">0{index + 1}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
