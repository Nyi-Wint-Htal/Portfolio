import type { Project } from './types'

/**
 * ──────────────────────────────────────────────────────────────────────────
 *  PROJECT CATALOGUE
 * ──────────────────────────────────────────────────────────────────────────
 *  Every project on the site comes from this array.
 *
 *  Add a project      → copy an object below, give it a unique `slug`, edit the fields.
 *  Remove a project   → delete its object.
 *  Feature a project  → set `featured: true` (the homepage shows featured projects by `order`).
 *  Add screenshots    → put images in /public/projects/<slug>/ and reference them in
 *                       `cover` ({ kind: 'screenshot', image }) and/or `gallery`.
 *  No screenshots?    → use `cover: { kind: 'art', motif: '...' }`. The site labels it
 *                       as an illustration so it is never mistaken for a real screenshot.
 *
 *  Content rule: only describe what the repository actually contains.
 *  All entries below were written from an audit of each repository's README and source.
 * ──────────────────────────────────────────────────────────────────────────
 */

const GH = 'https://github.com/Nyi-Wint-Htal'

const careBridgeShots = {
  landing: {
    src: '/projects/carebridge-ai/01-landing.webp',
    alt: 'CareBridge AI landing page with the Pip mascot.',
    caption: 'Landing page',
    width: 1600,
    height: 1000,
    device: 'desktop',
  },
  dashboard: {
    src: '/projects/carebridge-ai/02-dashboard.webp',
    alt: 'CareBridge AI dashboard: a time-aware greeting, four shortcut prompts and toolkit cards for Appointment Prep, AI Assistant, Medical Explainer and Health Notes.',
    caption: 'Dashboard — light theme',
    width: 1600,
    height: 1000,
    device: 'desktop',
  },
  dashboardDark: {
    src: '/projects/carebridge-ai/03-dashboard-dark.webp',
    alt: 'CareBridge AI dashboard in the dark theme.',
    caption: 'Dashboard — dark theme',
    width: 1600,
    height: 1000,
    device: 'desktop',
  },
  onboarding: {
    src: '/projects/carebridge-ai/04-onboarding-mobile.webp',
    alt: 'CareBridge AI onboarding step on a phone.',
    caption: 'Onboarding — mobile',
    width: 600,
    height: 1298,
    device: 'mobile',
  },
  prep: {
    src: '/projects/carebridge-ai/05-prep-mobile.webp',
    alt: 'Appointment Prep step on a phone.',
    caption: 'Appointment Prep — mobile',
    width: 600,
    height: 1298,
    device: 'mobile',
  },
  assistant: {
    src: '/projects/carebridge-ai/06-assistant-mobile-dark.webp',
    alt: 'AI Assistant chat with Pip on a phone, dark theme.',
    caption: 'AI Assistant — mobile, dark',
    width: 600,
    height: 1298,
    device: 'mobile',
  },
  notes: {
    src: '/projects/carebridge-ai/07-notes.webp',
    alt: 'Health Notes journal grouped by month with search and category filters.',
    caption: 'Health Notes',
    width: 1600,
    height: 1000,
    device: 'desktop',
  },
} as const

export const projects: Project[] = [
  /* ───────────────────────────── EVALORA ───────────────────────────── */
  {
    slug: 'evalora',
    name: 'Evalora',
    tagline: 'An assessment platform for schools — question bank to graded results.',
    summary:
      'A multi-role ASP.NET Core application where staff build question banks, publish versioned assessments and review results, while students sit timed tests through a shared link.',
    updated: 'Dec 2026',
    status: 'In development',
    featured: true,
    order: 1,
    categories: ['Full-stack', 'Back end'],
    stack: ['C#', 'ASP.NET Core', 'Razor Pages', 'EF Core', 'PostgreSQL', 'ASP.NET Identity', 'xUnit', 'Docker', 'GitHub Actions', 'Render', 'Supabase'],
    links: { repo: `${GH}/Evalora` },
    cover: { kind: 'art', motif: 'lattice' },
    overview:
      'Evalora covers the full loop of a school assessment: administrators organise subjects, levels and a question bank; teachers share one link per assessment; students take the test without an account; and staff review, regrade and export the results. It also grew a teaching timetable with daily attendance and reports.',
    problem:
      'Running tests for several classes means juggling question banks, timing, late or interrupted attempts and fair grading — and the people involved (admins, teachers, students) need very different views of the same data.',
    objectives: [
      'Keep students’ work safe: autosave, resume on another device, and no lost answers when the timer runs out.',
      'Make grading trustworthy: published assessments are versioned, so an attempt never changes underneath a student.',
      'Enforce every permission on the server, not by hiding buttons.',
      'Deploy on free infrastructure without cutting corners on security.',
    ],
    features: [
      {
        title: 'Six question formats',
        body: 'Multiple choice, true/false, fill in the blank, multiple select, matching (with optional distractor answers) and sentence ordering — graded automatically, with reading passages that group questions.',
      },
      {
        title: 'Versioned, timed assessments',
        body: 'An optional time limit stores a fixed UTC deadline on each attempt, so refreshing never restarts the clock. The browser auto-submits at expiry; the server checks the stored deadline with a 120-second grace period.',
      },
      {
        title: 'Three roles, one codebase',
        body: 'Super Admin, Admin and Teacher areas built on ASP.NET Identity. Teachers see only submissions from their own assessment links — anything else answers 404 so its existence isn’t revealed.',
      },
      {
        title: 'Manual review',
        body: 'Reviewers can override any automatic grade; overridden answers show a Manual override badge with who changed it and when, can be restored, and the attempt score is recalculated.',
      },
      {
        title: 'Classes, timetable and attendance',
        body: 'Teachers create classes with their school’s existing class codes. Weekly lessons flow into an admin timetable, daily attendance and attendance reports, with CSV export of results.',
      },
      {
        title: 'Guided onboarding',
        body: 'Role-specific product tours that highlight real page elements, trap focus inside the card, respect reduced motion, and record completion per user and tour version.',
      },
    ],
    architecture: [
      {
        title: 'Server',
        body: 'ASP.NET Core (.NET 10) Razor Pages split into Admin, Teacher and Identity areas, with domain logic in focused services (grading, submission, attempt access, class results, attendance).',
      },
      {
        title: 'Data',
        body: 'Entity Framework Core on PostgreSQL (Supabase), all tables in a dedicated schema outside the API-exposed one, with row-level security limited to the app’s own role.',
      },
      {
        title: 'Front end',
        body: 'Plain HTML and CSS with a token-based design system and progressive-enhancement JavaScript for the exam page, question editor and tours — no CSS framework or CDN on the main screens.',
      },
      {
        title: 'Delivery',
        body: 'A multi-stage Dockerfile on a chiseled .NET runtime image, deployed to Render. GitHub Actions builds and runs the integration tests against a PostgreSQL service on every push.',
      },
    ],
    challenges: [
      {
        problem: 'Autosave, manual submit and timer expiry can hit the same attempt at the same moment.',
        solution:
          'Each runs inside a transaction holding a SELECT … FOR UPDATE lock on the attempt row, with PostgreSQL’s xmin column as an optimistic-concurrency backstop. Submission is idempotent, so a second submit never regrades.',
      },
      {
        problem: 'Anyone with an attempt URL could open someone else’s test.',
        solution:
          'Attempts use a random public GUID in URLs and are bound to the starting browser through an encrypted HttpOnly cookie; only a SHA-256 hash of the token is stored. Moving devices requires email plus an 8-character resume code, also stored only as a hash.',
      },
      {
        problem: 'Free hosting restarts containers and sits behind a TLS proxy.',
        solution:
          'Data Protection keys live in the database so logins survive redeploys; forwarded headers, secure cookies, per-IP rate limits on login and test start, health checks and security headers are configured in Program.cs.',
      },
    ],
    facts: [
      { label: 'Language', value: 'C#' },
      { label: 'Runtime', value: '.NET 10' },
      { label: 'Tests', value: 'xUnit integration suite (~200 test methods) against PostgreSQL' },
      { label: 'CI', value: 'GitHub Actions' },
    ],
    note: 'No public demo is listed in the repository. The project’s own deployment runbook describes the setup as a pilot for one institution, not a production-ready release.',
  },

  /* ─────────────────────────── CAREBRIDGE AI ─────────────────────────── */
  {
    slug: 'carebridge-ai',
    name: 'CareBridge AI',
    repoName: 'CareBridgeAI',
    tagline: 'A calm companion for preparing healthcare appointments.',
    summary:
      'A React + TypeScript app with a single serverless endpoint to Google Gemini that helps people organise questions before a visit, decode medical wording and keep private notes.',
    updated: 'Dec 2026',
    status: 'Prototype',
    featured: true,
    order: 2,
    categories: ['Full-stack', 'AI', 'Front end'],
    stack: ['React', 'TypeScript', 'Vite', 'Gemini API', 'Serverless', 'Vercel', 'CSS'],
    links: { repo: `${GH}/CareBridgeAI` },
    cover: { kind: 'screenshot', image: careBridgeShots.dashboard },
    gallery: [careBridgeShots.landing, careBridgeShots.onboarding, careBridgeShots.prep, careBridgeShots.assistant, careBridgeShots.dashboardDark, careBridgeShots.notes],
    overview:
      'CareBridge AI is an educational prototype that helps people walk into a medical appointment better prepared. A small mascot, Pip, guides users through an appointment-prep flow, an AI assistant for general health education, a plain-language explainer and a local health journal. There are no accounts and no database.',
    problem:
      'Appointments are short, and it’s easy to forget a symptom, a question, or what a term on a prescription meant. Generic chatbots also tend to sound more certain than they should about health.',
    objectives: [
      'Turn scattered worries into an organised brief a person can bring to their appointment.',
      'Keep the AI strictly educational — never diagnosing, prescribing or changing doses.',
      'Keep personal notes on the device: nothing goes to the AI unless the user asks.',
    ],
    features: [
      { title: 'Appointment Prep', body: 'A four-step flow (concern → details → questions → review) that produces an AI-organised summary to copy, print to PDF, save in the browser or add to notes.' },
      { title: 'Medical Explainer', body: 'Explains a term or instruction at three reading levels; the response is split into cards, one per heading the AI returns.' },
      { title: 'AI Assistant', body: 'Chat with suggested prompts and a friendly error-and-retry state. Only the last few turns are sent as context.' },
      { title: 'Health Notes', body: 'A local journal with create, edit, search, category filter, month grouping and delete-with-undo.' },
      { title: 'Settings that matter', body: 'Light, dark or device theme, AI reply language, reduce motion, optional sounds (off by default), and download or delete all data.' },
    ],
    architecture: [
      { title: 'Client', body: 'React 18 + TypeScript on Vite, with two stores: AppStore for persisted preferences and notes, SessionStore for in-memory AI work that clears when the tab closes.' },
      { title: 'AI endpoint', body: 'One Vercel serverless function, /api/assistant, takes { taskType, input, language } and returns { text } or { error }. A local Node server mirrors it for development.' },
      { title: 'Styling', body: 'Hand-written CSS with design tokens for both themes, one stylesheet per page, and self-hosted fonts — the app makes no external font or image requests.' },
    ],
    challenges: [
      {
        problem: 'Keeping an LLM inside safe boundaries for health topics.',
        solution: 'Each task type has its own instruction block with fixed output headings, plus a shared safety block forbidding diagnosis, prescriptions and dose changes and escalating possible emergencies to urgent care.',
      },
      {
        problem: 'Protecting the API key while keeping the app a static SPA.',
        solution: 'The key lives only in the serverless function’s environment. Without it the endpoint returns a 503 and the UI shows a clear error — it never fakes an answer.',
      },
    ],
    facts: [
      { label: 'Model', value: 'Google Gemini (set in the API handler)' },
      { label: 'Storage', value: 'Browser localStorage only' },
      { label: 'Hosting target', value: 'Vercel (vercel.json included)' },
    ],
    note: 'The README describes CareBridge as an educational prototype, not a medical device. No public demo URL is listed in the repository. Screenshots on this page come from the repository’s docs folder.',
  },

  /* ───────────────────────────── CAREPOINT ───────────────────────────── */
  {
    slug: 'carepoint',
    name: 'CarePoint',
    repoName: 'CarePoint-Clinic-Management-System',
    tagline: 'Clinic management on hand-written, parameterised SQL.',
    summary:
      'An ASP.NET Core Razor Pages system for a small clinic: patients, doctors, appointments, medical history, medicines and prescriptions, backed by MySQL.',
    updated: 'Oct 2026',
    status: 'Published',
    featured: true,
    order: 3,
    categories: ['Full-stack', 'Back end'],
    stack: ['C#', 'ASP.NET Core', 'Razor Pages', 'MySQL', 'SQL'],
    links: { repo: `${GH}/CarePoint-Clinic-Management-System` },
    cover: { kind: 'art', motif: 'ledger' },
    overview:
      'CarePoint manages the day-to-day records of a clinic across six modules. Instead of an ORM, it talks to MySQL through a single data service with explicit, parameterised SQL — a deliberate exercise in understanding exactly what the database is doing.',
    problem: 'Clinic records are relational by nature: an appointment links a patient and a doctor, a prescription draws down medicine stock, and history hangs off appointments. Getting that consistent matters more than any single screen.',
    features: [
      { title: 'Patients & doctors', body: 'Create, edit and delete records with inline edit forms on each page.' },
      { title: 'Appointments', body: 'Schedule visits and move them through statuses — complete or cancel — with edit and delete.' },
      { title: 'Medical history', body: 'Notes recorded against an appointment, created inside a transaction.' },
      { title: 'Medicines & prescriptions', body: 'Track stock, restock medicines and add items to prescriptions, which deducts stock.' },
    ],
    architecture: [
      { title: 'Pages', body: 'One Razor Page per module with named handlers (OnPostEdit, OnPostComplete, OnPostRestock…) instead of separate controllers.' },
      { title: 'Data access', body: 'A DatabaseService using MySqlConnector with async calls, raw SQL string literals and parameters for every value.' },
    ],
    challenges: [
      {
        problem: 'Prescribing more units than the clinic has in stock.',
        solution: 'Stock is decremented with UPDATE … WHERE Stock_Quantity >= @Quantity inside a transaction; if no row is affected the whole operation is rolled back with a clear message. Duplicate medicines on one prescription are also rejected.',
      },
    ],
    facts: [
      { label: 'Language', value: 'C#' },
      { label: 'Runtime', value: '.NET 10' },
      { label: 'Database', value: 'MySQL via MySqlConnector' },
    ],
    note: 'The repository has no README or screenshots yet, so the artwork on this page is an illustration, not the product.',
  },

  /* ───────────────────────────── SPENDWISE ───────────────────────────── */
  {
    slug: 'spendwise',
    name: 'SpendWise',
    repoName: 'Expense-Tracker',
    tagline: 'Expense tracking with accounts, per-user data and a hand-built chart.',
    summary:
      'A React + TypeScript expense tracker with Supabase email/password authentication, per-user expense rows, search and category filters, and an SVG donut chart.',
    updated: 'Jun 2026',
    status: 'Published',
    featured: true,
    order: 4,
    categories: ['Full-stack', 'Front end'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Supabase', 'React Context'],
    links: { repo: `${GH}/Expense-Tracker` },
    cover: { kind: 'art', motif: 'orbit' },
    overview:
      'SpendWise started as a local-storage expense tracker and moved to a real back end: users sign up and sign in through Supabase Auth, and expenses are stored in a Supabase table scoped by user ID.',
    features: [
      { title: 'Auth', body: 'Sign up and sign in with email and password; the session is restored on load and kept in sync with an auth-state listener.' },
      { title: 'Expense CRUD', body: 'Add, edit and delete expenses; every query is filtered by the signed-in user’s ID.' },
      { title: 'Search + filter', body: 'Search by title and filter by category (Food, Transportation, Entertainment, Shopping, Other) at the same time.' },
      { title: 'Spending chart', body: 'A category donut chart drawn with SVG stroke-dasharray maths — no chart library — with the total in the centre.' },
      { title: 'Dark mode', body: 'Theme preference persisted in localStorage.' },
    ],
    facts: [
      { label: 'Language', value: 'TypeScript' },
      { label: 'Back end', value: 'Supabase (Auth + Postgres)' },
    ],
    note: 'The README still lists authentication and a cloud database as future work, but both are implemented in the latest commit. No live demo is listed.',
  },

  /* ───────────────────────────── INSIGHTHUB ───────────────────────────── */
  {
    slug: 'insighthub',
    name: 'InsightHub',
    repoName: 'BlogWeb',
    tagline: 'A routed blog front end on a public REST API.',
    summary:
      'A responsive blog built with React Router that fetches articles from DummyJSON, with search, tag filters, load-more pagination and a working contact form.',
    updated: 'Jun 2026',
    status: 'Published',
    featured: false,
    order: 5,
    categories: ['Front end'],
    stack: ['React', 'TypeScript', 'React Router', 'Tailwind CSS', 'Vite', 'REST API'],
    links: { repo: `${GH}/BlogWeb`, live: 'https://blog-web-three-sigma.vercel.app/' },
    cover: { kind: 'art', motif: 'columns' },
    overview:
      'InsightHub is a multi-page blog: a featured article, article cards with tags, authors, dates and read time, dynamic article pages, an About page and a contact page that submits through Web3Forms.',
    features: [
      { title: 'Data fetching', body: 'Articles and single posts come from the DummyJSON posts API through small service modules.' },
      { title: 'Discovery', body: 'Search by title, filter by tag and load more articles in pages.' },
      { title: 'Routing details', body: 'Dynamic article routes and a scroll-to-top effect whenever the route changes.' },
      { title: 'Small state', body: 'Follow/unfollow author state persisted in localStorage.' },
    ],
  },

  /* ───────────────────────────── WEATHER ───────────────────────────── */
  {
    slug: 'weather-app',
    name: 'Weather App',
    repoName: 'WeatherApp',
    tagline: 'Current weather and forecast, by search or by location.',
    summary:
      'Search any city with suggestions or use the browser’s location to see current conditions and a forecast from the OpenWeatherMap API.',
    updated: 'Jun 2026',
    status: 'Learning project',
    featured: false,
    order: 6,
    categories: ['Front end'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'REST API'],
    links: { repo: `${GH}/WeatherApp`, live: 'https://weather-app-kappa-beige-9fpppt471h.vercel.app/' },
    cover: { kind: 'art', motif: 'signal' },
    overview:
      'My third project: a weather app with city search suggestions, current conditions (temperature, humidity, wind) and a forecast. It can use the Geolocation API and remembers the last location in localStorage.',
    features: [
      { title: 'API layer', body: 'Separate service functions for current weather, forecast, coordinates and search suggestions.' },
      { title: 'Location', body: 'Uses navigator.geolocation with a fallback when it is unavailable.' },
    ],
  },

  /* ───────────────────────────── TO-DO ───────────────────────────── */
  {
    slug: 'todo-list',
    name: 'To-Do List',
    repoName: 'To-DoList',
    tagline: 'Tasks with priorities, due dates and progress.',
    summary: 'A responsive task manager with priorities, due dates, filters, progress tracking and animated transitions.',
    updated: 'Jun 2026',
    status: 'Learning project',
    featured: false,
    order: 7,
    categories: ['Front end'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'React Router', 'Framer Motion'],
    links: { repo: `${GH}/To-DoList`, live: 'https://to-do-list-rho-taupe-53.vercel.app/' },
    cover: { kind: 'art', motif: 'checklist' },
    overview:
      'My second project. Create, complete and delete tasks, set priorities and due dates, filter the list and track progress. Tasks persist in localStorage and screens animate with Framer Motion.',
  },

  /* ───────────────────────────── CALCULATOR ───────────────────────────── */
  {
    slug: 'horizon-calc',
    name: 'Horizon Calc',
    repoName: 'Calculator',
    tagline: 'A calculator that takes the keyboard seriously.',
    summary: 'A calculator with full keyboard support and input validation that blocks malformed expressions.',
    updated: 'Jun 2026',
    status: 'Learning project',
    featured: false,
    order: 8,
    categories: ['Front end'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    links: { repo: `${GH}/Calculator`, live: 'https://calculator-ashy-gamma.vercel.app/' },
    cover: { kind: 'art', motif: 'keys' },
    overview:
      'My fourth project, built to revise React state and keyboard events. It supports digits, operators, Enter, Backspace and Escape, prevents repeated operators and double decimals, and handles invalid expressions gracefully.',
  },
]
