import { Link } from 'react-router-dom'
import { getProject } from '../../lib/projects'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

/** Principles — each one tied to where it actually shows up in the code. */
const principles = [
  {
    title: 'The server decides',
    body: 'Hidden buttons aren’t security. In Evalora every permission is checked on the server, and another teacher’s data answers 404 instead of revealing that it exists.',
    evidence: ['evalora'],
  },
  {
    title: 'Fail honestly',
    body: 'When CareBridge can’t reach its AI provider, it says so and offers a retry. It never fills the gap with a confident-sounding fake answer.',
    evidence: ['carebridge-ai'],
  },
  {
    title: 'Let the database keep promises',
    body: 'Stock can’t go negative in CarePoint and an exam can’t be graded twice in Evalora, because the rule lives inside a transaction — not in a hopeful if-statement.',
    evidence: ['carepoint', 'evalora'],
  },
  {
    title: 'Free hosting, no shortcuts',
    body: 'Docker on Render, Postgres on Supabase, front ends on Vercel. A zero budget is no reason to skip health checks, rate limits, CI or secret hygiene.',
    evidence: ['evalora'],
  },
]

export function Approach() {
  return (
    <section aria-label="Approach" className="shell pt-32 md:pt-44">
      <SectionHeader
        index="02"
        label="Approach"
        title={['How I', <span key="w" className="outline-text">work.</span>]}
        aside={<p className="prose-body">Four habits that keep showing up in my projects. Each links to where you can see it in practice.</p>}
      />
      <ol className="mt-14 border-t border-line-2">
        {principles.map((p, i) => (
          <Reveal as="li" key={p.title} className="group grid gap-4 border-b border-line-2 py-8 md:grid-cols-12 md:gap-8 md:py-10">
            <span className="display text-5xl text-fg-3 transition-colors duration-500 group-hover:text-accent md:col-span-2 md:text-6xl" aria-hidden>
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="display text-[clamp(1.9rem,3.6vw,3.25rem)] md:col-span-5">{p.title}</h3>
            <div className="md:col-span-5">
              <p className="prose-body">{p.body}</p>
              <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.7rem] uppercase tracking-wider text-fg-3">
                <span>Seen in →</span>
                {p.evidence.map((slug) => {
                  const proj = getProject(slug)
                  return proj ? (
                    <Link key={slug} to={`/projects/${slug}`} viewTransition className="link-u text-fg">
                      {proj.name}
                    </Link>
                  ) : null
                })}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
