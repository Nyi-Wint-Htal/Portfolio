import type { ReactNode } from 'react'
import { RiseText, Reveal } from './Reveal'

interface SectionHeaderProps {
  index: string
  label: string
  title: ReactNode[]
  aside?: ReactNode
}

/** Numbered section opener: [02] — LABEL, followed by an oversized title. */
export function SectionHeader({ index, label, title, aside }: SectionHeaderProps) {
  return (
    <header className="grid gap-8 md:grid-cols-12 md:items-end">
      <div className="md:col-span-8">
        <Reveal className="mb-6 flex items-center gap-3">
          <span className="idx">{index}</span>
          <span className="h-px w-10 bg-line-2" aria-hidden />
          <span className="eyebrow">{label}</span>
        </Reveal>
        <RiseText as="h2" lines={title} className="display display-lg" />
      </div>
      {aside && <Reveal className="md:col-span-4 md:pb-3" delay={150}>{aside}</Reveal>}
    </header>
  )
}
