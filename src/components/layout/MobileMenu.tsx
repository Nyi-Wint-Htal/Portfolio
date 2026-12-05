import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { getSocialLinks, navItems } from '../../config/site'
import { pad } from '../../lib/projects'
import { ThemeSwitch } from './ThemeSwitch'

/** Full-screen typographic menu for small screens. Traps focus and closes on Escape. */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const prevFocus = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab' || !ref.current) return
      const focusables = ref.current.querySelectorAll<HTMLElement>('a, button:not([tabindex="-1"])')
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      prevFocus?.focus()
    }
  }, [open, onClose])

  return (
    <div
      id="mobile-menu"
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      hidden={!open}
      className="fixed inset-0 z-50 flex flex-col bg-bg md:hidden"
    >
      <div className="shell flex h-16 items-center justify-between">
        <span className="eyebrow">Menu</span>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close menu" className="grid h-10 w-10 place-items-center border border-line-2">
          <X size={18} aria-hidden />
        </button>
      </div>
      <nav aria-label="Mobile" className="shell flex-1 overflow-y-auto pt-6">
        <ul className="border-t border-line-2">
          {navItems.map((item, i) => (
            <li key={item.to} className="border-b border-line-2" style={{ animation: `vt-in .6s var(--ease-out-expo) ${i * 60}ms both` }}>
              <NavLink
                to={item.to}
                end={item.end}
                viewTransition
                className={({ isActive }) => `flex items-baseline justify-between py-4 ${isActive ? 'text-accent-ink' : 'text-fg'}`}
              >
                <span className="display text-[clamp(2.75rem,14vw,5rem)]">{item.label}</span>
                <span className="font-mono text-xs text-fg-3">{pad(i)}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="shell flex flex-wrap items-center justify-between gap-4 border-t border-line py-5">
        <ul className="flex gap-5">
          {getSocialLinks().map((l) => (
            <li key={l.key}>
              <a href={l.href} className="font-mono text-xs uppercase tracking-wider text-fg-2" {...(l.key !== 'email' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <ThemeSwitch />
      </div>
    </div>
  )
}
