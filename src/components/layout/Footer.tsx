import { ArrowUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getSocialLinks, navItems, site } from '../../config/site'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-line-2">
      <div className="shell grid gap-12 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow mb-4">{site.brand} / {site.fullName}</p>
          <p className="max-w-sm text-fg-2">
            {site.role} based in {site.location}. Open to freelance projects and internships.
          </p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className="eyebrow mb-4">Pages</p>
          <ul className="space-y-2">
            {navItems.map((n) => (
              <li key={n.to}>
                <Link to={n.to} viewTransition className="link-u">
                  {n.label === 'Index' ? 'Home' : n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-3">
          <p className="eyebrow mb-4">Elsewhere</p>
          <ul className="space-y-2">
            {getSocialLinks().map((l) => (
              <li key={l.key}>
                <a href={l.href} className="link-u" {...(l.key !== 'email' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex md:col-span-1 md:justify-end">
          <a href="#top" className="grid h-11 w-11 place-items-center border border-line-2 transition-colors hover:border-fg" aria-label="Back to top">
            <ArrowUp size={16} aria-hidden />
          </a>
        </div>
      </div>

      {/* Oversized cropped wordmark */}
      <div aria-hidden className="shell pointer-events-none select-none overflow-hidden [container-type:inline-size]">
        <div className="display outline-text -mb-[0.2em] whitespace-nowrap text-center leading-[0.8]" style={{ fontSize: '19.5cqi', fontStretch: '100%' }}>
          Phoenix
        </div>
      </div>

      <div className="shell flex flex-wrap items-center justify-between gap-3 border-t border-line py-5 font-mono text-[0.7rem] uppercase tracking-wider text-fg-3">
        <span>© {year} {site.fullName}</span>
        <span>React · TypeScript · Tailwind CSS · Vite</span>
      </div>
    </footer>
  )
}
