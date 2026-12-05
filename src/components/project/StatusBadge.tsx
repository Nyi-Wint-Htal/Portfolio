import type { ProjectStatus } from '../../content/types'

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const live = status === 'In development'
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-wider text-fg-2">
      <span className="relative flex h-2 w-2" aria-hidden>
        {live && <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />}
        <span className={`relative h-2 w-2 rounded-full ${live ? 'bg-accent' : 'border border-fg-3'}`} />
      </span>
      {status}
    </span>
  )
}
