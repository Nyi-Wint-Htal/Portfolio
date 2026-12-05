import { Fragment } from 'react'
import { ArrowDownRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '../../config/site'
import { now } from '../../content/now'
import { getProject } from '../../lib/projects'
import { useLocalTime } from '../../lib/useLocalTime'
import { ButtonLink } from '../ui/ButtonLink'
import { RiseText, Reveal } from '../ui/Reveal'
import { PhoenixWordmark } from './PhoenixWordmark'

const year = new Date().getFullYear()

export function Hero() {
  const time = useLocalTime('Asia/Bangkok')
  const current = getProject(now.projectSlug)

  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-20 md:pt-24">
      {/* Background: hairline grid + pointer-following ember light */}
      <div aria-hidden className="bg-grid mask-fade-b absolute inset-0 -z-10" />
      <div aria-hidden className="hero-light absolute inset-0 -z-10" />

      <div className="shell flex flex-1 flex-col">
        {/* Meta strip */}
        <Reveal className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line pb-4 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-fg-3">
          <span>
            <span className="text-accent-ink">■</span> Portfolio / {year}
          </span>
          <span className="hidden sm:inline">{site.role}</span>
          <span>
            Thailand <span className="text-fg-2 tabular-nums">{time}</span> ICT
          </span>
        </Reveal>

        {/* Wordmark */}
        <h1 id="hero-title" className="relative my-auto py-10 md:py-6">
          <span className="sr-only">Phoenix — {site.role}</span>
          <PhoenixWordmark />
        </h1>

        {/* Lower composition */}
        <div className="grid gap-10 border-t border-line pb-10 pt-8 md:grid-cols-2 md:gap-8 md:pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <RiseText
              as="p"
              delay={500}
              className="display text-[clamp(2.4rem,5vw,4.6rem)]"
              lines={[
                'Schema',
                <Fragment key="1">
                  to screen<span className="text-accent">.</span>
                </Fragment>,
              ]}
            />
          </div>

          <Reveal className="flex flex-col gap-7 lg:col-span-4" delay={650}>
            <p className="lede">
              I’m {site.fullName} — <strong className="font-semibold text-fg">Phoenix</strong> online. A full-stack developer and computer
              science student building web products in TypeScript, React, C# and ASP.NET Core, from the database transaction to the button that
              triggers it.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink to="/projects">Explore work</ButtonLink>
              <ButtonLink to="/contact" variant="ghost">
                Get in touch
              </ButtonLink>
            </div>
          </Reveal>

          {current && (
            <Reveal className="md:col-span-2 lg:col-span-3" delay={800}>
              <Link
                to={`/projects/${current.slug}`}
                viewTransition
                className="card card-interactive ticks group block p-5"
                aria-label={`Now building: ${current.name}. ${now.detail}`}
              >
                <div className="flex items-center justify-between">
                  <span className="eyebrow">Now building</span>
                  <span className="relative flex h-2 w-2" aria-hidden>
                    <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                    <span className="relative h-2 w-2 rounded-full bg-accent" />
                  </span>
                </div>
                <p className="display mt-4 text-3xl">{current.name}</p>
                <p className="mt-2 text-sm text-fg-2">{now.detail}</p>
                <div className="mt-4 flex items-center justify-between border-t border-line pt-3 font-mono text-[0.68rem] uppercase tracking-wider text-fg-3">
                  <span>{now.updated}</span>
                  <ArrowDownRight size={14} aria-hidden className="-rotate-90 transition-transform duration-500 group-hover:text-accent" />
                </div>
              </Link>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
