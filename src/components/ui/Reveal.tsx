import { useReveal } from '../../lib/useReveal'
import { type CSSProperties, type ElementType, type ReactNode } from 'react'

interface RevealProps {
  as?: ElementType
  children: ReactNode
  className?: string
  delay?: number
  variant?: 'fade' | 'clip'
  style?: CSSProperties
  id?: string
}

/** Fades/rises content in once as it scrolls into view. Static under reduced motion. */
export function Reveal({ as: Tag = 'div', children, className, delay = 0, variant = 'fade', style, ...rest }: RevealProps) {
  const ref = useReveal<HTMLElement>()
  return (
    <Tag
      ref={ref}
      data-reveal={variant === 'clip' ? 'clip' : ''}
      className={className}
      style={{ ...style, ['--reveal-delay' as string]: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/**
 * Headline whose lines rise out of a mask.
 * Pass each line as an array item; ReactNodes are allowed for styled words.
 */
export function RiseText({
  lines,
  className,
  as: Tag = 'h2',
  delay = 0,
}: {
  lines: ReactNode[]
  className?: string
  as?: ElementType
  delay?: number
}) {
  const ref = useReveal<HTMLElement>()
  return (
    <Tag ref={ref} className={className} style={{ ['--rise-delay' as string]: `${delay}ms` }}>
      {lines.map((line, i) => (
        <span key={i} className="line-mask rise">
          <span style={{ ['--i' as string]: i }}>{line}</span>
        </span>
      ))}
    </Tag>
  )
}
