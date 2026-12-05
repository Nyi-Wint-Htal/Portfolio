import { Search, X } from 'lucide-react'
import { useDeferredValue, useEffect, useMemo, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { ProjectCard } from '../components/project/ProjectCard'
import { Reveal, RiseText } from '../components/ui/Reveal'
import type { ProjectCategory } from '../content/types'
import { allCategories, allProjects, pad, stackUsage } from '../lib/projects'

export default function Projects() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const cat = params.get('cat') ?? ''
  const stack = params.get('stack') ?? ''
  const deferredQ = useDeferredValue(q)

  const projects = allProjects()
  const categories = allCategories()
  const stacks = stackUsage()

  // React Router's setSearchParams doesn't queue updates like setState, so two changes in the
  // same frame (e.g. "Clear" then typing) would lose the first. Track the latest write in a ref.
  const pending = useRef<URLSearchParams | null>(null)
  useEffect(() => {
    pending.current = null
  }, [params])
  const write = (next: URLSearchParams) => {
    pending.current = next
    setParams(next, { replace: true, preventScrollReset: true })
  }
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(pending.current ?? params)
    if (value) next.set(key, value)
    else next.delete(key)
    write(next)
  }
  const reset = () => write(new URLSearchParams())

  const results = useMemo(() => {
    const needle = deferredQ.trim().toLowerCase()
    return projects.filter((p) => {
      if (cat && !p.categories.includes(cat as ProjectCategory)) return false
      if (stack && !p.stack.includes(stack)) return false
      if (!needle) return true
      return [p.name, p.tagline, p.summary, ...p.stack, ...p.categories].join(' ').toLowerCase().includes(needle)
    })
  }, [projects, cat, stack, deferredQ])

  const filtered = Boolean(q || cat || stack)

  return (
    <>
      <Seo title="Work" description="Selected projects by Phoenix: full-stack .NET platforms, React apps and AI-assisted tools, each written up from the source code." />

      <section className="shell pt-32 md:pt-44">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Reveal className="mb-6 flex items-center gap-3">
              <span className="idx">Archive</span>
              <span className="h-px w-10 bg-line-2" aria-hidden />
              <span className="eyebrow">{pad(projects.length)} projects</span>
            </Reveal>
            <RiseText as="h1" className="display display-xl" lines={['Work', <span key="i" className="outline-text">index</span>]} />
          </div>
          <Reveal className="md:col-span-4 md:pb-4" delay={150}>
            <p className="prose-body">
              Selected from my public GitHub after reading each repository’s code and README. Small experiments and my earlier portfolio were left
              out on purpose.
            </p>
          </Reveal>
        </div>

        {/* Filters */}
        <Reveal delay={200} className="mt-14 border-y border-line-2 py-5">
          <form role="search" onSubmit={(e) => e.preventDefault()} className="grid gap-5 lg:grid-cols-12 lg:items-center">
            <label className="relative lg:col-span-4">
              <span className="sr-only">Search projects</span>
              <Search size={16} aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fg-3" />
              <input
                type="search"
                value={q}
                onChange={(e) => update('q', e.target.value)}
                placeholder="Search name, tech, idea…"
                className="h-11 w-full border border-line-2 bg-transparent pl-9 pr-3 font-mono text-sm text-fg placeholder:text-fg-3 focus:border-fg focus:outline-none"
              />
            </label>

            <fieldset className="flex flex-wrap gap-1.5 lg:col-span-5">
              <legend className="sr-only">Category</legend>
              {['', ...categories].map((c) => {
                const active = cat === c
                return (
                  <button
                    key={c || 'all'}
                    type="button"
                    aria-pressed={active}
                    onClick={() => update('cat', c)}
                    className={`h-9 border px-3 font-mono text-[0.72rem] uppercase tracking-wider transition-colors duration-300 ${
                      active ? 'border-fg bg-fg text-bg' : 'border-line-2 text-fg-2 hover:border-fg hover:text-fg'
                    }`}
                  >
                    {c || 'All'}
                  </button>
                )
              })}
            </fieldset>

            <label className="flex items-center gap-3 lg:col-span-3">
              <span className="eyebrow shrink-0">Tech</span>
              <select
                value={stack}
                onChange={(e) => update('stack', e.target.value)}
                className="h-11 w-full cursor-pointer border border-line-2 bg-bg px-3 font-mono text-sm text-fg focus:border-fg focus:outline-none"
              >
                <option value="">Any technology</option>
                {stacks.map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.name} ({s.count})
                  </option>
                ))}
              </select>
            </label>
          </form>
        </Reveal>

        <div className="mt-6 flex min-h-8 items-center justify-between gap-4">
          <p role="status" aria-live="polite" className="font-mono text-xs uppercase tracking-wider text-fg-3">
            {results.length === projects.length ? 'Showing all' : `${results.length} of ${projects.length}`} projects
          </p>
          {filtered && (
            <button
              type="button"
              onClick={reset}
              className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-fg-2 hover:text-accent"
            >
              <X size={13} aria-hidden /> Clear filters
            </button>
          )}
        </div>

        {results.length > 0 ? (
          <ul className="mt-6 grid gap-4 md:grid-cols-2 md:gap-5 xl:grid-cols-3">
            {results.map((p) => (
              <li key={p.slug} className="flex">
                <ProjectCard project={p} index={projects.indexOf(p) + 1} className="w-full" />
              </li>
            ))}
          </ul>
        ) : (
          <div className="card mt-6 grid place-items-center gap-4 px-6 py-24 text-center">
            <p className="display text-4xl">Nothing here.</p>
            <p className="text-fg-2">No project matches those filters.</p>
            <button type="button" className="btn btn-ghost" onClick={reset}>
              Reset filters
            </button>
          </div>
        )}
      </section>
    </>
  )
}
