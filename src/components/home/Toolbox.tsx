import { Link } from 'react-router-dom'
import { skillGroups } from '../../content/skills'
import { stackUsage } from '../../lib/projects'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7']

/** Skills as evidence: every tool shows how many of the listed projects use it and links to them. */
export function Toolbox({ index = '03' }: { index?: string }) {
  const usage = new Map(stackUsage().map((u) => [u.name, u.count]))

  return (
    <section aria-label="Toolbox" className="shell pt-32 md:pt-44">
      <SectionHeader
        index={index}
        label="Toolbox"
        title={['Tools,', 'with receipts.']}
        aside={
          <p className="prose-body">
            No skill bars or percentages. The number next to each tool is how many projects on this site use it — select one to see them.
          </p>
        }
      />
      <div className="mt-14 grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-12">
        {skillGroups.map((g, i) => (
          <Reveal key={g.id} delay={(i % 2) * 120} className={`card ticks flex flex-col gap-6 p-6 md:p-8 ${spans[i] ?? 'lg:col-span-6'}`}>
            <div className="flex items-start justify-between gap-6">
              <h3 className="display text-[clamp(2rem,3.5vw,3rem)]">{g.title}</h3>
              <span className="idx mt-2">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <p className="max-w-md text-fg-2">{g.blurb}</p>
            <ul className="mt-auto flex flex-wrap gap-2">
              {g.tools.map((tool) => {
                const count = usage.get(tool) ?? 0
                const label = `${tool}${count ? ` — used in ${count} project${count > 1 ? 's' : ''}` : ''}`
                const inner = (
                  <>
                    {tool}
                    {count > 0 && <sup className="ml-1 font-mono text-[0.62rem] text-accent-ink">{count}</sup>}
                  </>
                )
                return (
                  <li key={tool}>
                    {count > 0 ? (
                      <Link
                        to={`/projects?stack=${encodeURIComponent(tool)}`}
                        viewTransition
                        aria-label={label}
                        className="inline-flex h-9 items-center border border-line-2 px-3 text-[0.92rem] transition-colors duration-300 hover:border-fg hover:bg-fg hover:text-bg"
                      >
                        {inner}
                      </Link>
                    ) : (
                      <span className="inline-flex h-9 items-center border border-dashed border-line-2 px-3 text-[0.92rem] text-fg-2">{inner}</span>
                    )}
                  </li>
                )
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
