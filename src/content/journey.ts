/**
 * The development journey on /about, reconstructed from the public repositories.
 * Order follows the repos' own READMEs ("my second project", "my third project"…)
 * and their last-updated dates on GitHub.
 */
export interface Chapter {
  title: string
  period: string
  body: string
  /** Project slugs from projects.ts, or plain names for repos not in the catalogue. */
  items: { label: string; slug?: string }[]
}

export const journey: Chapter[] = [
  {
    title: 'Foundations',
    period: 'Up to Jun 2026',
    body: 'Small apps built end to end to learn React, TypeScript and Tailwind properly: state, effects, keyboard events, responsive layout and calling a real API.',
    items: [
      { label: 'First portfolio' },
      { label: 'To-Do List', slug: 'todo-list' },
      { label: 'Weather App', slug: 'weather-app' },
      { label: 'Horizon Calc', slug: 'horizon-calc' },
    ],
  },
  {
    title: 'Routing, data, accounts',
    period: 'Jun 2026',
    body: 'Multi-page apps with React Router, paginated data from a REST API, and then a real back end: Supabase authentication and per-user rows.',
    items: [
      { label: 'InsightHub', slug: 'insighthub' },
      { label: 'SpendWise', slug: 'spendwise' },
    ],
  },
  {
    title: 'Into the server',
    period: 'Oct 2026',
    body: 'A switch to C# and ASP.NET Core. Writing SQL by hand to understand relations, parameters and transactions before leaning on an ORM.',
    items: [{ label: 'CarePoint', slug: 'carepoint' }],
  },
  {
    title: 'Whole systems',
    period: 'Nov – Dec 2026',
    body: 'A multi-role platform with EF Core, PostgreSQL, Docker, CI and an integration test suite — and an AI app where the hardest part was deciding what the model must never say.',
    items: [
      { label: 'Evalora', slug: 'evalora' },
      { label: 'CareBridge AI', slug: 'carebridge-ai' },
    ],
  },
]
