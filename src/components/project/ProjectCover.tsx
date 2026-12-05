import { useState } from 'react'
import type { Project } from '../../content/types'
import { ProjectArt } from './ProjectArt'

/**
 * Renders a project's cover: a real screenshot when one exists, otherwise labelled artwork.
 * If a screenshot fails to load, it falls back to artwork instead of a broken image.
 */
export function ProjectCover({ project, eager = false, className = '' }: { project: Project; eager?: boolean; className?: string }) {
  const [failed, setFailed] = useState(false)
  const { cover } = project

  if (cover.kind === 'screenshot' && !failed) {
    const img = cover.image
    return (
      <div className={`relative h-full w-full overflow-hidden bg-bg-2 ${className}`}>
        <img
          src={img.src}
          alt={img.alt}
          width={img.width}
          height={img.height}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-3 left-3 bg-bg/85 px-1.5 py-0.5 font-mono text-[0.62rem] uppercase tracking-wider text-fg-2 backdrop-blur">
          Screenshot
        </span>
      </div>
    )
  }
  return <ProjectArt motif={cover.kind === 'art' ? cover.motif : 'stack'} className={className} />
}
