import { stackUsage } from '../../lib/projects'

/** A slow band of every technology in the project data. Decorative; paused on hover and for reduced motion. */
export function StackMarquee() {
  const items = stackUsage().map((s) => s.name)
  const row = (
    <ul className="flex shrink-0 items-center">
      {items.map((t) => (
        <li key={t} className="flex items-center">
          <span className="display px-6 text-[clamp(1.5rem,3vw,2.5rem)] text-fg-2" style={{ fontStretch: '110%' }}>
            {t}
          </span>
          <span className="text-[0.6rem] text-accent">■</span>
        </li>
      ))}
    </ul>
  )
  return (
    <div className="marquee overflow-hidden border-y border-line py-5" aria-hidden="true">
      <div className="marquee-track flex w-max">
        {row}
        {row}
      </div>
    </div>
  )
}
