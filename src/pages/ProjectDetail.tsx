import { ArrowLeft, ArrowRight, ArrowUpRight, Info } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { ProjectCover } from '../components/project/ProjectCover'
import { StatusBadge } from '../components/project/StatusBadge'
import { ButtonLink } from '../components/ui/ButtonLink'
import { GitHubIcon } from '../components/ui/icons'
import { Reveal, RiseText } from '../components/ui/Reveal'
import type { Project, Screenshot } from '../content/types'
import { allProjects, getProject, nextProject, pad } from '../lib/projects'
import NotFound from './NotFound'

interface Section {
  id: string
  title: string
  content: ReactNode
}

function buildSections(p: Project): Section[] {
  const s: Section[] = []
  s.push({
    id: 'overview',
    title: 'Overview',
    content: (
      <>
        <p className="lede text-fg">{p.overview}</p>
        {p.problem && (
          <div className="mt-10 border-l-2 border-accent pl-6">
            <p className="eyebrow mb-3">The problem</p>
            <p className="prose-body">{p.problem}</p>
          </div>
        )}
      </>
    ),
  })
  if (p.objectives?.length)
    s.push({
      id: 'objectives',
      title: 'Objectives',
      content: (
        <ol>
          {p.objectives.map((o, i) => (
            <li key={i} className="flex gap-5 border-b border-line-2 py-5 first:pt-0">
              <span className="idx mt-1 shrink-0">{pad(i + 1)}</span>
              <span className="prose-body">{o}</span>
            </li>
          ))}
        </ol>
      ),
    })
  if (p.features?.length)
    s.push({
      id: 'features',
      title: 'Features',
      content: (
        <ul className="grid gap-4 sm:grid-cols-2">
          {p.features.map((f, i) => (
            <Reveal as="li" key={f.title} delay={(i % 2) * 100} className={`card ticks p-6 ${p.features!.length % 2 === 1 && i === 0 ? 'sm:col-span-2' : ''}`}>
              <h3 className="display text-2xl">{f.title}</h3>
              <p className="mt-3 text-[0.97rem] leading-relaxed text-fg-2">{f.body}</p>
            </Reveal>
          ))}
        </ul>
      ),
    })
  if (p.architecture?.length)
    s.push({
      id: 'architecture',
      title: 'Architecture',
      content: (
        <dl>
          {p.architecture.map((a) => (
            <div key={a.title} className="grid gap-2 border-b border-line-2 py-6 first:pt-0 sm:grid-cols-[10rem_1fr] sm:gap-8">
              <dt className="font-mono text-xs uppercase tracking-wider text-accent-ink">{a.title}</dt>
              <dd className="prose-body">{a.body}</dd>
            </div>
          ))}
        </dl>
      ),
    })
  if (p.challenges?.length)
    s.push({
      id: 'challenges',
      title: 'Challenges',
      content: (
        <div className="space-y-4">
          {p.challenges.map((c, i) => (
            <Reveal key={i} className="card grid md:grid-cols-2">
              <div className="border-b border-line p-6 md:border-b-0 md:border-r">
                <p className="eyebrow mb-3">Challenge</p>
                <p className="text-fg">{c.problem}</p>
              </div>
              <div className="p-6">
                <p className="eyebrow mb-3 !text-accent-ink">Solution</p>
                <p className="text-fg-2">{c.solution}</p>
              </div>
            </Reveal>
          ))}
        </div>
      ),
    })
  if (p.gallery?.length)
    s.push({
      id: 'screens',
      title: 'Screens',
      content: <Gallery shots={p.gallery} />,
    })
  return s
}

function Gallery({ shots }: { shots: Screenshot[] }) {
  const desktop = shots.filter((s) => s.device === 'desktop')
  const mobile = shots.filter((s) => s.device === 'mobile')
  const Fig = ({ s }: { s: Screenshot }) => (
    <figure>
      <a href={s.src} target="_blank" rel="noopener noreferrer" className="card card-interactive block overflow-hidden" aria-label={`Open full-size screenshot: ${s.caption ?? s.alt} (new tab)`}>
        <img src={s.src} alt={s.alt} width={s.width} height={s.height} loading="lazy" decoding="async" className="h-auto w-full" />
      </a>
      <figcaption className="mt-3 font-mono text-[0.7rem] uppercase tracking-wider text-fg-3">Screenshot · {s.caption}</figcaption>
    </figure>
  )
  return (
    <div className="space-y-10">
      {mobile.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {mobile.map((s) => (
            <Fig key={s.src} s={s} />
          ))}
        </div>
      )}
      {desktop.map((s) => (
        <Fig key={s.src} s={s} />
      ))}
    </div>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)
  if (!project) return <NotFound />

  const index = allProjects().indexOf(project) + 1
  const next = nextProject(project.slug)
  const sections = buildSections(project)
  const ogImage = project.cover.kind === 'screenshot' ? project.cover.image.src : undefined

  return (
    <article>
      <Seo title={project.name} description={project.summary} image={ogImage} type="article" />

      {/* Header */}
      <header className="shell pt-28 md:pt-36">
        <Reveal>
          <Link to="/projects" viewTransition className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-fg-3 hover:text-fg">
            <ArrowLeft size={14} aria-hidden className="transition-transform group-hover:-translate-x-1" /> All work
          </Link>
        </Reveal>

        <Reveal className="mb-6 mt-12 flex flex-wrap items-center gap-3" delay={80}>
          <span className="idx">{pad(index)}</span>
          <span className="h-px w-10 bg-line-2" aria-hidden />
          <span className="eyebrow">{project.categories.join(' / ')}</span>
        </Reveal>

        <RiseText as="h1" className="display display-xl break-words" lines={[project.name]} delay={100} />

        <div className="mt-10 grid gap-10 border-t border-line-2 pt-8 md:grid-cols-12">
          <Reveal className="md:col-span-6" delay={250}>
            <p className="lede">{project.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to={project.links.repo} icon={<GitHubIcon size={16} />}>
                View code
              </ButtonLink>
              {project.links.live && (
                <ButtonLink to={project.links.live} variant="ghost">
                  Live demo
                </ButtonLink>
              )}
            </div>
          </Reveal>

          <Reveal as="dl" className="grid grid-cols-2 gap-x-6 gap-y-6 text-sm md:col-span-5 md:col-start-8" delay={350}>
            <div>
              <dt className="eyebrow mb-2">Status</dt>
              <dd>
                <StatusBadge status={project.status} />
              </dd>
            </div>
            <div>
              <dt className="eyebrow mb-2">Last updated</dt>
              <dd className="font-mono text-[0.8rem] text-fg-2">{project.updated}</dd>
            </div>
            <div className="col-span-2">
              <dt className="eyebrow mb-2">Stack</dt>
              <dd>
                <ul className="flex flex-wrap gap-1.5">
                  {project.stack.map((t) => (
                    <li key={t}>
                      <Link to={`/projects?stack=${encodeURIComponent(t)}`} viewTransition className="tag transition-colors hover:border-fg hover:text-fg">
                        {t}
                      </Link>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            {project.facts?.map((f) => (
              <div key={f.label} className="col-span-2 border-t border-line pt-4 sm:col-span-1">
                <dt className="eyebrow mb-1.5">{f.label}</dt>
                <dd className="text-fg-2">{f.value}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </header>

      {/* Cover */}
      <Reveal variant="clip" className="shell mt-16 md:mt-20">
        <div className="card overflow-hidden">
          <div className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/10]">
            <ProjectCover project={project} eager />
          </div>
        </div>
      </Reveal>

      {/* Body */}
      <div className="shell mt-20 grid gap-12 md:mt-28 lg:grid-cols-12">
        <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
          <ol className="sticky top-28 space-y-1 border-l border-line-2">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="-ml-px flex gap-3 border-l border-transparent py-1.5 pl-4 font-mono text-xs uppercase tracking-wider text-fg-3 transition-colors hover:border-accent hover:text-fg">
                  <span>{pad(i + 1)}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-24 lg:col-span-9 md:space-y-32">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-28">
              <Reveal className="mb-8 flex items-baseline gap-4 border-b border-line-2 pb-4">
                <span className="idx">{pad(i + 1)}</span>
                <h2 id={`${s.id}-h`} className="display text-[clamp(2rem,4vw,3.25rem)]">
                  {s.title}
                </h2>
              </Reveal>
              <Reveal delay={100}>{s.content}</Reveal>
            </section>
          ))}

          {project.note && (
            <Reveal as="aside" className="flex gap-4 border border-dashed border-line-2 p-6" aria-label="Good to know">
              <Info size={18} aria-hidden className="mt-0.5 shrink-0 text-accent-ink" />
              <div>
                <p className="eyebrow mb-2">Good to know</p>
                <p className="text-fg-2">{project.note}</p>
              </div>
            </Reveal>
          )}
        </div>
      </div>

      {/* Next */}
      {next.slug !== project.slug && (
        <nav aria-label="Next project" className="shell mt-32">
          <Link to={`/projects/${next.slug}`} viewTransition className="group block border-t border-line-2 pt-8">
            <span className="eyebrow flex items-center gap-2">
              Next project <ArrowRight size={13} aria-hidden />
            </span>
            <span className="mt-4 flex items-end justify-between gap-6">
              <span className="display display-lg transition-colors duration-500 group-hover:text-accent">{next.name}</span>
              <ArrowUpRight
                aria-hidden
                className="mb-2 h-10 w-10 shrink-0 text-fg-3 transition-transform duration-700 ease-out-expo group-hover:-translate-y-2 group-hover:translate-x-2 group-hover:text-accent md:h-16 md:w-16"
              />
            </span>
          </Link>
        </nav>
      )}
    </article>
  )
}
