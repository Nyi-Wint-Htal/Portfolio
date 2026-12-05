import { Fragment } from 'react'
import { ArrowUpRight, Mail } from 'lucide-react'
import { getSocialLinks, site, type SocialKey } from '../../config/site'
import { CopyEmail } from '../ui/CopyEmail'
import { GitHubIcon, LinkedInIcon } from '../ui/icons'
import { Reveal, RiseText } from '../ui/Reveal'

const icons: Record<SocialKey, React.ReactNode> = {
  email: <Mail size={18} aria-hidden />,
  github: <GitHubIcon size={18} />,
  linkedin: <LinkedInIcon size={18} />,
}

/** Contact block used on the homepage and the /contact page. Only configured channels render. */
export function ContactPanel({
  index = '05',
  label = 'Contact',
  headingLevel = 'h2',
}: {
  index?: string
  label?: string
  headingLevel?: 'h1' | 'h2'
}) {
  const links = getSocialLinks()
  const { email } = site.contact

  return (
    <section aria-label="Contact" className="shell pt-32 md:pt-44">
      <Reveal className="mb-6 flex items-center gap-3">
        <span className="idx">{index}</span>
        <span className="h-px w-10 bg-line-2" aria-hidden />
        <span className="eyebrow">{label}</span>
      </Reveal>

      <RiseText
        as={headingLevel}
        className="display display-xl"
        lines={[
          'Let’s build',
          <Fragment key="1">
            <span className="outline-text">the next</span> <span className="text-accent">one.</span>
          </Fragment>,
        ]}
      />

      <div className="mt-14 grid gap-10 border-t border-line-2 pt-10 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <p className="lede">
            Open to <strong className="font-semibold text-fg">freelance projects</strong> and{' '}
            <strong className="font-semibold text-fg">internships</strong>. Tell me what you’re working on — a short email is the fastest way
            to reach me.
          </p>
          {email && (
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${email}`} className="btn btn-primary">
                Write an email <ArrowUpRight size={16} className="up-right" aria-hidden />
              </a>
              <CopyEmail email={email} />
            </div>
          )}
        </Reveal>

        <Reveal as="ul" className="md:col-span-6 md:col-start-7" delay={150}>
          {links.map((l) => (
            <li key={l.key} className="border-b border-line-2 first:border-t">
              <a
                href={l.href}
                className="group flex items-center gap-5 py-5 md:py-6"
                {...(l.key !== 'email' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center border border-line-2 transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                  {icons[l.key]}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="display block text-2xl md:text-3xl">{l.label}</span>
                  <span className="block truncate font-mono text-xs text-fg-3">{l.handle}</span>
                </span>
                <ArrowUpRight size={22} aria-hidden className="shrink-0 text-fg-3 transition-all duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
                {l.key !== 'email' && <span className="sr-only">(opens in a new tab)</span>}
              </a>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
