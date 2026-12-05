import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../../content/types'
import { pad } from '../../lib/projects'
import { GitHubIcon } from '../ui/icons'
import { ProjectCover } from './ProjectCover'
import { StatusBadge } from './StatusBadge'

interface ProjectCardProps {
  project: Project
  index: number
  /** 'feature' = large bento tile; 'grid' = gallery card. */
  variant?: 'feature' | 'grid'
  className?: string
  coverClassName?: string
  maxTags?: number
}

/**
 * The whole card links to the case study (stretched link); the GitHub link sits above it
 * so both remain independently focusable and clickable — including on touch devices.
 */
export function ProjectCard({ project, index, variant = 'grid', className = '', coverClassName = 'aspect-[16/10]', maxTags = 4 }: ProjectCardProps) {
  const isFeature = variant === 'feature'
  const extra = project.stack.length - maxTags

  return (
    <article className={`card card-interactive ticks group flex flex-col overflow-hidden ${className}`}>
      <div className={`relative overflow-hidden border-b border-line ${coverClassName}`}>
        <ProjectCover project={project} />
      </div>

      <div className={`flex flex-col ${isFeature ? 'gap-5 p-6 md:p-8' : 'flex-1 gap-4 p-5 md:p-6'}`}>
        <div className="flex items-center justify-between gap-4">
          <span className="idx">{pad(index)}</span>
          <StatusBadge status={project.status} />
        </div>

        <div>
          <h3 className={`display ${isFeature ? 'text-[clamp(2.2rem,4.2vw,3.75rem)]' : 'text-[clamp(1.9rem,3vw,2.5rem)]'}`}>
            <Link
              to={`/projects/${project.slug}`}
              viewTransition
              className="after:absolute after:inset-0 after:z-[1] after:content-[''] focus-visible:outline-none"
            >
              {project.name}
            </Link>
          </h3>
          <p className={`mt-3 text-fg-2 ${isFeature ? 'max-w-xl text-[1.05rem]' : 'text-[0.95rem]'}`}>{project.tagline}</p>
        </div>

        <ul className="mt-auto flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.stack.slice(0, maxTags).map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
          {extra > 0 && <li className="tag text-fg-3">+{extra}</li>}
        </ul>

        <div className="flex items-center justify-between border-t border-line pt-4">
          <span className="flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-wider text-fg">
            Case study
            <ArrowUpRight size={14} aria-hidden className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
          </span>
          <a
            href={project.links.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-[2] -m-2 flex items-center gap-2 p-2 font-mono text-[0.72rem] uppercase tracking-wider text-fg-3 transition-colors hover:text-fg"
          >
            <GitHubIcon size={14} />
            Code
            <span className="sr-only">for {project.name} on GitHub (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  )
}
