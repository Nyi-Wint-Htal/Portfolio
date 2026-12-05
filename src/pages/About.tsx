import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { ContactPanel } from '../components/home/ContactPanel'
import { Toolbox } from '../components/home/Toolbox'
import { Reveal, RiseText } from '../components/ui/Reveal'
import { site } from '../config/site'
import { journey } from '../content/journey'
import { pad } from '../lib/projects'

export default function About() {
  return (
    <>
      <Seo
        title="About"
        description="Phoenix (Nyi Wint Htal) is a full-stack developer and computer science student in Thailand, building with TypeScript, React, C# and ASP.NET Core."
      />

      {/* Intro */}
      <section className="shell pt-32 md:pt-44">
        <Reveal className="mb-6 flex items-center gap-3">
          <span className="idx">About</span>
          <span className="h-px w-10 bg-line-2" aria-hidden />
          <span className="eyebrow">
            {site.fullName} · {site.location}
          </span>
        </Reveal>
        <RiseText
          as="h1"
          className="display display-xl"
          lines={[
            'Curious',
            <Fragment key="2">
              about <span className="outline-text">the</span>
            </Fragment>,
            <Fragment key="3">
              whole stack<span className="text-accent">.</span>
            </Fragment>,
          ]}
        />

        <div className="mt-16 grid gap-12 border-t border-line-2 pt-12 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="display text-3xl leading-[0.95] md:text-4xl">
              Phoenix is the name I build under. <span className="text-fg-3">Nyi Wint Htal is the name on everything else.</span>
            </p>
          </Reveal>
          <Reveal className="space-y-6 md:col-span-7 md:col-start-6" delay={150}>
            <p className="lede text-fg">
              I’m a computer science student and full-stack developer. I started with small React apps and kept going until I was writing
              transactions, role checks and integration tests — because I wanted to understand what actually happens after someone clicks a
              button.
            </p>
            <p className="prose-body">
              I learn by building the next, slightly harder thing. A calculator taught me keyboard events. A weather app taught me what to do when
              an API or the browser says no. A clinic system taught me why stock deductions belong inside a transaction. An assessment platform
              taught me concurrency, security and how much a good test suite lets you change without fear.
            </p>
            <p className="prose-body">
              Looking back, my larger projects keep landing where mistakes matter — clinics, medical appointments, exams. That’s where careful
              engineering stops being optional, and it’s the kind of work I want more of.
            </p>
            <p className="prose-body">
              Right now I’m looking for <strong>internships</strong> and <strong>freelance projects</strong> where I can ship real features with
              other people, learn how strong teams work, and keep growing on both sides of the stack.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Journey */}
      <section aria-label="Journey" className="shell pt-32 md:pt-44">
        <Reveal className="mb-6 flex items-center gap-3">
          <span className="idx">01</span>
          <span className="h-px w-10 bg-line-2" aria-hidden />
          <span className="eyebrow">Journey</span>
        </Reveal>
        <RiseText as="h2" className="display display-lg" lines={['The logbook']} />

        <ol className="mt-14 border-t border-line-2">
          {journey.map((c, i) => (
            <Reveal as="li" key={c.title} className="group grid gap-5 border-b border-line-2 py-10 md:grid-cols-12 md:gap-8">
              <div className="flex items-baseline gap-4 md:col-span-3 md:flex-col md:gap-2">
                <span className="display text-6xl text-fg-3 transition-colors duration-500 group-hover:text-accent md:text-7xl">{pad(i + 1)}</span>
                <span className="font-mono text-xs uppercase tracking-wider text-fg-3">{c.period}</span>
              </div>
              <div className="md:col-span-5">
                <h3 className="display text-[clamp(2rem,3.6vw,3rem)]">{c.title}</h3>
                <p className="prose-body mt-4">{c.body}</p>
              </div>
              <ul className="flex flex-wrap content-start gap-2 md:col-span-4 md:justify-end">
                {c.items.map((it) => (
                  <li key={it.label}>
                    {it.slug ? (
                      <Link to={`/projects/${it.slug}`} viewTransition className="tag h-8 text-[0.75rem] transition-colors hover:border-fg hover:text-fg">
                        {it.label} ↗
                      </Link>
                    ) : (
                      <span className="tag h-8 border-dashed text-[0.75rem] text-fg-3">{it.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </section>

      <Toolbox index="02" />
      <ContactPanel index="03" />
    </>
  )
}
