/**
 * Site-wide configuration.
 * Everything personal or deployment-specific lives here, so the
 * presentation components never hard-code contact details or URLs.
 */
export const site = {
  /** Brand name shown across the site. */
  brand: 'Phoenix',
  /** Legal / GitHub display name. */
  fullName: 'Nyi Wint Htal',
  role: 'Full-Stack Developer',
  /** Shown in the footer and About page. From the public GitHub profile. */
  location: 'Pathum Thani, Thailand',

  /**
   * Public URL of the deployed site, without a trailing slash.
   * Used for canonical links and Open Graph URLs.
   * Leave empty ('') until the site is deployed; canonical tags are then omitted.
   */
  url: 'https://portfolio-xi-plum-85.vercel.app',

  description:
    'Phoenix is a full-stack developer building web products with TypeScript, React, C# and ASP.NET Core — from tested back ends to careful interfaces.',

  contact: {
    /** Set to '' to hide the email action everywhere. */
    email: 'nyiwinthtalnn@gmail.com',
    github: 'https://github.com/Nyi-Wint-Htal',
    /** Set to '' to hide the LinkedIn link everywhere. */
    linkedin: 'https://www.linkedin.com/in/nyi-wint-htal-a05a05196/',
  },
} as const

export type SocialKey = 'email' | 'github' | 'linkedin'

export interface SocialLink {
  key: SocialKey
  label: string
  href: string
  handle: string
}

/** Only returns links that are configured — never a placeholder destination. */
export function getSocialLinks(): SocialLink[] {
  const { email, github, linkedin } = site.contact
  const links: SocialLink[] = []
  if (email) links.push({ key: 'email', label: 'Email', href: `mailto:${email}`, handle: email })
  if (github)
    links.push({ key: 'github', label: 'GitHub', href: github, handle: '@' + github.split('/').filter(Boolean).pop() })
  if (linkedin) links.push({ key: 'linkedin', label: 'LinkedIn', href: linkedin, handle: 'in/' + linkedin.split('/in/')[1]?.replace(/\/$/, '') })
  return links
}

export const navItems = [
  { to: '/', label: 'Index', end: true },
  { to: '/projects', label: 'Work', end: false },
  { to: '/about', label: 'About', end: false },
  { to: '/contact', label: 'Contact', end: false },
] as const
