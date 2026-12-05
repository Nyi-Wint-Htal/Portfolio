import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface ButtonLinkProps {
  to: string
  children: ReactNode
  variant?: 'primary' | 'ghost'
  className?: string
  /** External links open in a new tab with an up-right arrow. */
  external?: boolean
  icon?: ReactNode | false
}

export function ButtonLink({ to, children, variant = 'primary', className = '', external, icon }: ButtonLinkProps) {
  const cls = `btn btn-${variant} ${className}`
  const isExternal = external ?? /^(https?:|mailto:)/.test(to)
  const arrow =
    icon === false ? null : (icon ?? (isExternal ? <ArrowUpRight size={16} className="up-right" aria-hidden /> : <ArrowRight size={16} aria-hidden />))

  if (isExternal) {
    const newTab = to.startsWith('http')
    return (
      <a href={to} className={cls} {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
        {arrow}
        {newTab && <span className="sr-only">(opens in a new tab)</span>}
      </a>
    )
  }
  return (
    <Link to={to} viewTransition className={cls}>
      {children}
      {arrow}
    </Link>
  )
}
