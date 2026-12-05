import { projects } from '../content/projects'
import type { Project } from '../content/types'

const sorted = [...projects].sort((a, b) => a.order - b.order)

export const allProjects = (): Project[] => sorted
export const featuredProjects = (): Project[] => sorted.filter((p) => p.featured)
export const getProject = (slug: string | undefined): Project | undefined => sorted.find((p) => p.slug === slug)

/** The next project in order (wraps around) — used for "next case" navigation. */
export function nextProject(slug: string): Project {
  const i = sorted.findIndex((p) => p.slug === slug)
  return sorted[(i + 1) % sorted.length]
}

/** Every technology used, with how many projects use it, most used first. */
export function stackUsage(): { name: string; count: number; projects: Project[] }[] {
  const map = new Map<string, Project[]>()
  for (const p of sorted) for (const t of p.stack) map.set(t, [...(map.get(t) ?? []), p])
  return [...map.entries()]
    .map(([name, ps]) => ({ name, count: ps.length, projects: ps }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
}

export const allCategories = () => [...new Set(sorted.flatMap((p) => p.categories))]

/** Two-digit index used throughout the design: 01, 02 … */
export const pad = (n: number) => String(n).padStart(2, '0')
