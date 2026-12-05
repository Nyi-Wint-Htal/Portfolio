/**
 * Skill groups for the "Toolbox" section.
 * Each tool is cross-checked against `projects.ts`: the UI shows how many projects
 * actually use it, so the list can never claim something the work doesn't show.
 * A tool listed here that no project uses is shown without a count.
 */
export interface SkillGroup {
  id: string
  title: string
  blurb: string
  tools: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'interface',
    title: 'Interface',
    blurb: 'Component-driven UIs with typed state, routing and accessible, responsive styling.',
    tools: ['TypeScript', 'React', 'React Router', 'Tailwind CSS', 'CSS', 'Vite', 'Framer Motion'],
  },
  {
    id: 'server',
    title: 'Server',
    blurb: 'Server-rendered .NET applications with roles, services and transactional logic.',
    tools: ['C#', 'ASP.NET Core', 'Razor Pages', 'ASP.NET Identity', 'Serverless', 'REST API', 'Gemini API'],
  },
  {
    id: 'data',
    title: 'Data',
    blurb: 'Relational modelling, from hand-written SQL to EF Core migrations and hosted Postgres.',
    tools: ['PostgreSQL', 'MySQL', 'SQL', 'EF Core', 'Supabase'],
  },
  {
    id: 'delivery',
    title: 'Delivery',
    blurb: 'Tested, containerised and deployed on free infrastructure.',
    tools: ['xUnit', 'GitHub Actions', 'Docker', 'Render', 'Vercel'],
  },
]
