import { Menu } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navItems, site } from '../../config/site'
import { pad } from '../../lib/projects'
import { PhoenixMark } from '../ui/icons'
import { MobileMenu } from './MobileMenu'
import { ThemeSwitch } from './ThemeSwitch'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  // Menu is tied to the path it was opened on, so any navigation closes it.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname

  const closeMenu = useCallback(() => setOpenOn(null), [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled ? 'border-b border-line bg-bg/80 backdrop-blur-md' : 'border-b border-transparent'
        }`}
      >
        <div className="shell flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
          <Link to="/" viewTransition className="group flex items-center gap-3" aria-label={`${site.brand} — home`}>
            <PhoenixMark size={26} className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5" />
            <span className="display text-[1.05rem] tracking-[0.02em]" style={{ fontStretch: '125%' }}>
              {site.brand}
            </span>
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item, i) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    viewTransition
                    className={({ isActive }) =>
                      `group relative flex items-baseline gap-1.5 px-3 py-2 font-mono text-[0.78rem] uppercase tracking-[0.06em] transition-colors ${
                        isActive ? 'text-fg' : 'text-fg-3 hover:text-fg'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className={`text-[0.62rem] ${isActive ? 'text-accent-ink' : 'text-fg-3'}`}>{pad(i)}</span>
                        {item.label}
                        <span
                          aria-hidden
                          className={`absolute inset-x-3 -bottom-px h-px origin-left bg-accent transition-transform duration-500 ease-out-expo ${
                            isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                          }`}
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <ThemeSwitch />
            </div>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center border border-line-2 md:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpenOn(pathname)}
            >
              <Menu size={18} aria-hidden />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={closeMenu} />
    </>
  )
}
