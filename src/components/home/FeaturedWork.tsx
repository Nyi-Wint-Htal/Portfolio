import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { allProjects, featuredProjects, pad } from '../../lib/projects'
import { ProjectCard } from '../project/ProjectCard'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

/** Bento layout slots for up to four featured projects; extra featured projects fall back to a regular grid. */
const slots = [
  { card: 'lg:col-span-7 lg:row-span-2', cover: 'aspect-[16/11] lg:aspect-auto lg:min-h-[22rem] lg:flex-1' },
  { card: 'lg:col-span-5', cover: 'aspect-[16/10]' },
  { card: 'lg:col-span-5', cover: 'aspect-[16/9]' },
  { card: 'lg:col-span-8', cover: 'aspect-[16/9] md:aspect-[21/9]' },
]

export function FeaturedWork() {
  const featured = featuredProjects()
  const all = allProjects()
  const total = all.length
  const others = all.filter((p) => !p.featured)

  return (
    <section aria-label="Selected work" className="shell pt-28 md:pt-40">
      <SectionHeader
        index="01"
        label="Selected work"
        title={['Built,', 'not mocked.']}
        aside={
          <p className="prose-body">
            Chosen from an audit of my public repositories — the projects that show the most range, from a tested .NET platform to an AI-assisted
            React app. Every claim links back to the code.
          </p>
        }
      />

      <div className="mt-14 grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-12">
        {featured.map((p, i) => {
          const slot = slots[i] ?? { card: 'lg:col-span-4', cover: 'aspect-[16/10]' }
          return (
            <Reveal key={p.slug} delay={(i % 2) * 120} className={`flex ${slot.card} ${i === 0 ? 'md:col-span-2 lg:col-span-7' : ''}`}>
              <ProjectCard project={p} index={i + 1} variant={i === 0 ? 'feature' : 'grid'} coverClassName={slot.cover} className="w-full" maxTags={i === 0 ? 6 : 4} />
            </Reveal>
          )
        })}

        <Reveal delay={150} className="flex md:col-span-2 lg:col-span-4">
          <Link
            to="/projects"
            viewTransition
            className="group relative flex w-full flex-col justify-between overflow-hidden bg-accent p-6 text-on-accent transition-colors duration-500 hover:bg-fg hover:text-bg md:p-8"
          >
            <span className="font-mono text-[0.72rem] uppercase tracking-wider">Full archive</span>
            <span className="my-10">
              <span className="display block text-[clamp(3.5rem,7vw,6.5rem)] leading-none">{pad(total)}</span>
              {others.length > 0 && (
                <span className="mt-4 block max-w-xs font-mono text-[0.75rem] leading-relaxed">
                  Including {others.map((p) => p.name).join(', ')}.
                </span>
              )}
            </span>
            <span className="flex items-end justify-between gap-4">
              <span className="display text-2xl md:text-3xl">All projects</span>
              <ArrowRight size={28} aria-hidden className="transition-transform duration-500 ease-out-expo group-hover:translate-x-2" />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
