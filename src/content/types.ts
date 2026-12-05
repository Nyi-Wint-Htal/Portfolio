/**
 * Types for the project catalogue. See `projects.ts` for how to add or edit a project.
 */

export type ProjectCategory = 'Full-stack' | 'Back end' | 'Front end' | 'AI'

/**
 * Honest status labels. Pick the one the repository actually supports.
 * - 'In development'  – still receiving commits / pull requests
 * - 'Prototype'       – works, but the README describes it as a prototype
 * - 'Published'       – a finished, published version
 * - 'Learning project'– built mainly to practise fundamentals
 */
export type ProjectStatus = 'In development' | 'Prototype' | 'Published' | 'Learning project'

export interface Screenshot {
  /** Path under /public, e.g. '/projects/my-app/home.webp'. */
  src: string
  alt: string
  caption?: string
  width: number
  height: number
  device: 'desktop' | 'mobile'
}

/**
 * Abstract artwork motifs used when a project has no real screenshots.
 * These are clearly labelled on the page as illustrations, never as screenshots.
 */
export type ArtMotif = 'lattice' | 'orbit' | 'ledger' | 'columns' | 'signal' | 'stack' | 'keys' | 'checklist'

export type ProjectCover =
  | { kind: 'screenshot'; image: Screenshot }
  | { kind: 'art'; motif: ArtMotif }

export interface Feature {
  title: string
  body: string
}

export interface Challenge {
  problem: string
  solution: string
}

export interface Project {
  /** URL segment: /projects/<slug>. Lowercase, hyphenated, unique. */
  slug: string
  name: string
  /** Name of the GitHub repository, if different from `name`. */
  repoName?: string
  /** One-line hook used on cards. */
  tagline: string
  /** 1–2 sentences used on cards and meta descriptions. */
  summary: string
  /** Human-readable last-updated label, e.g. 'Dec 2026'. */
  updated: string
  status: ProjectStatus
  /** Shows the project on the homepage. */
  featured: boolean
  /** Lower numbers appear first. */
  order: number
  categories: ProjectCategory[]
  /** Technology tags. These also power the filter on /projects and the skills index. */
  stack: string[]
  links: {
    repo: string
    /** Only add a live URL that has been verified to exist. */
    live?: string
  }
  cover: ProjectCover
  gallery?: Screenshot[]

  /* ---------- Detail page. Every section below is optional and hidden when empty. ---------- */
  overview: string
  problem?: string
  objectives?: string[]
  features?: Feature[]
  architecture?: Feature[]
  challenges?: Challenge[]
  /** Short facts shown in the detail page side rail, e.g. ['Language: C#']. */
  facts?: { label: string; value: string }[]
  /** Anything the reader should know, e.g. an outdated README or a missing demo. */
  note?: string
}
