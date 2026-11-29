import type {
  FitScoreDocumentResponse,
  Resume,
  SessionDetail,
  SessionPage,
  TailoredResumeDocumentResponse,
  ToolDisplayMetadata,
  UsageResponse,
} from '@quarry/contracts'
import type { CurrentUser } from '@/hooks/use-current-user.types'
import type { DemoTurn } from './demo.types'

export const DEMO_SESSION_ID = 'demo'
export const DEMO_FIT_REPORT_ID = 'fit-1'
export const DEMO_RESUME_ID = 'resume-1'
export const DEMO_EDITED_RESUME_ID = 'resume-2'

// The app's own size inside the frame; the landing page scales it down.
export const DEMO_VIEWPORT = { width: 1440, height: 810 } as const

// How long each beat of the conversation takes, in ms.
export const DEMO_TIMING = { start: 900, key: 45, send: 450, think: 700, tool: 1300, word: 55, pause: 1600, read: 3600 } as const

export const DEMO_SESSION: SessionDetail = {
  id: DEMO_SESSION_ID,
  kind: 'application',
  title: 'Senior Product Engineer',
  company: 'Halden',
  job: { url: 'https://jobs.ashbyhq.com/halden/senior-product-engineer', source: 'ashby', location: 'Remote', hasDescription: true },
  status: 'ready',
  archivedAt: null,
  userMessageCount: 3,
  messageLimit: 40,
  messages: [],
}

const RECENT: Array<[id: string, company: string, score: number, label: SessionPage['items'][number]['fitLabel']]> = [
  [DEMO_SESSION_ID, 'Halden', 86, 'strong-fit'],
  ['northmoor', 'Northmoor', 78, 'good-fit'],
  ['tessel', 'Tessel', 71, 'good-fit'],
  ['cindral', 'Cindral', 54, 'weak-fit'],
]

export const DEMO_SESSION_PAGE: SessionPage = {
  items: RECENT.map(([id, company, fitScore, fitLabel]) => ({
    id,
    kind: 'application',
    title: 'Product Engineer',
    company,
    source: 'ashby',
    fitScore,
    fitLabel,
    status: 'ready',
    archivedAt: null,
    createdAt: '2026-11-20T09:00:00.000Z',
  })),
  nextCursor: null,
}

export const DEMO_USAGE: UsageResponse = {
  sessions: { used: 4, limit: 7, resetsAt: '2026-12-01T00:00:00.000Z' },
  interviews: { used: 1, limit: 7, resetsAt: '2026-12-01T00:00:00.000Z' },
}

export const DEMO_USER: CurrentUser = {
  id: 'demo-user',
  name: 'Ezenwa Ebuka',
  email: 'ebuka@example.com',
  emailVerified: true,
  createdAt: '2026-11-01T09:00:00.000Z',
  updatedAt: '2026-11-01T09:00:00.000Z',
}

export const DEMO_FIT_REPORT: FitScoreDocumentResponse = {
  id: DEMO_FIT_REPORT_ID,
  kind: 'fit-score',
  name: 'Halden, first look',
  role: 'Senior Product Engineer',
  company: 'Halden',
  overall: 86,
  label: 'strong-fit',
  dimensions: {
    requirements: { score: 79, detail: '5 of 7 met, 1 partial' },
    skills: { score: 89, detail: '8 of 9 listed skills' },
    seniority: { score: 85, detail: 'About 4 years, asks 5+' },
    domain: { score: 100, detail: 'AI products, agents' },
  },
  strengths: [
    'Agent tooling shipped to production, with batched tool calls that cut model round-trips and an eval harness for reliability.',
    'TypeScript and React across the stack match the core of the role, and the backend work runs on Node.',
    'Owned cloud infrastructure end to end, from deploys and monitoring to cost control in a small team.',
    'Led engineering at an early-stage company, owning both product decisions and the platform underneath.',
    'Worked on AI agents with tool-calling and multi-step workflows, which is the product Halden is building.',
    'Shipped customer-facing features quickly, from first prototype to production in a matter of weeks.',
  ],
  gaps: [
    'No production Go shown; your resume lists Node and Python for services.',
    'About four years of experience against the 5+ asked, though the scope of your recent roles is senior.',
    'No mention of Postgres performance work, such as query planning or migrations at scale.',
    'Your resume does not show experience with a design system or accessibility work.',
    'Event streaming tools such as Kafka are not listed.',
  ],
  createdAt: '2026-11-27T09:00:00.000Z',
}

const BRIGHTWELL: Resume['experience'][number] = {
  title: 'Lead Engineer',
  company: 'Brightwell',
  location: 'Remote',
  startDate: '2024-03',
  bullets: [
    'Led a team of four building an AI assistant for support teams, from first prototype to 30 paying customers in nine months.',
    'Designed the agent loop and its tools, so the assistant drafts replies, looks up orders and escalates with a person in the loop.',
    'Owned the platform underneath: deploys, monitoring, on-call and model costs, cut by 40% with prompt caching and batching.',
    'Set the product direction with the founders, ran weekly customer calls and shipped every week.',
    'Hired and mentored two engineers, and set up the code review and release process the team still uses.',
  ],
}

const LUMEN: Resume['experience'][number] = {
  title: 'Software Engineer',
  company: 'Lumen Labs',
  location: 'Lagos, Nigeria',
  startDate: '2022-01',
  endDate: '2024-02',
  bullets: [
    'Built agent tooling used in production, batching tool calls to cut model round-trips by half.',
    'Wrote the eval harness that ran on every pull request and caught regressions before each release.',
    'Shipped React and TypeScript features across the web app and its Node services, used by 12,000 people a month.',
    'Moved the API from a single server to containers on AWS, with zero-downtime deploys.',
  ],
}

const OKRA: Resume['experience'][number] = {
  title: 'Frontend Engineer',
  company: 'Okra Studio',
  location: 'Lagos, Nigeria',
  startDate: '2020-06',
  endDate: '2021-12',
  bullets: [
    'Built client dashboards in React for fintech and logistics teams, from design handoff to launch.',
    'Set up the component library and accessibility checks the studio still uses on every project.',
    'Cut page load times by a third by splitting bundles and caching API responses.',
  ],
}

const RESUME: Resume = {
  name: DEMO_USER.name,
  contact: {
    email: DEMO_USER.email,
    phone: '+234 801 234 5678',
    location: 'Lagos, Nigeria',
    links: [
      { label: 'GitHub', url: 'https://github.com/ebuka' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ebuka' },
    ],
  },
  summary:
    'Product engineer with six years of experience building web products, the last three focused on AI agents. I have taken an agent from prototype to paying customers, built the tooling and evals that keep it reliable, and run the platform it lives on. Most at home in small teams where I own a problem end to end, from the customer call to the deploy.',
  experience: [LUMEN, BRIGHTWELL, OKRA],
  education: [
    {
      school: 'University of Lagos',
      qualification: 'BSc',
      field: 'Computer Science',
      endDate: '2020',
      details: ['Second Class Upper. Final-year project on search ranking for a campus marketplace.'],
    },
  ],
  skills: ['TypeScript', 'React', 'Node.js', 'Python', 'AI agents', 'Prompt engineering', 'Evals', 'PostgreSQL', 'MongoDB', 'AWS', 'Docker'].map(
    (name) => ({ name }),
  ),
  projects: [
    {
      name: 'Open-source eval runner',
      description: 'A small CLI for running agent evals in CI.',
      bullets: ['Runs scripted conversations against an agent and scores each reply.', 'Used by a handful of teams, with 400 stars on GitHub.'],
    },
    {
      name: 'Tech talks',
      description: 'Speaker at two Lagos developer meetups on shipping AI agents.',
      bullets: [],
    },
  ],
  certifications: [{ name: 'AWS Certified Developer, Associate', issuer: 'Amazon Web Services', date: '2023' }],
}

// The resume Wren tailors, then the edit asked for in chat: Brightwell first, trimmed to one page.
export const DEMO_RESUMES: TailoredResumeDocumentResponse[] = [
  { id: DEMO_RESUME_ID, kind: 'resume', name: 'Agent work first', resume: RESUME, sourceResume: null, createdAt: '2026-11-27T09:02:00.000Z' },
  {
    id: DEMO_EDITED_RESUME_ID,
    kind: 'resume',
    name: 'Brightwell first, one page',
    resume: {
      ...RESUME,
      experience: [BRIGHTWELL, { ...LUMEN, bullets: LUMEN.bullets.slice(0, 3) }, { ...OKRA, bullets: OKRA.bullets.slice(0, 1) }],
      projects: RESUME.projects.slice(0, 1),
      certifications: [],
    },
    sourceResume: DEMO_RESUME_ID,
    createdAt: '2026-11-27T09:04:00.000Z',
  },
]

// The agent's real tool labels, as the server sends them.
const TOOLS = {
  readJob: { icon: 'globe', active: 'Reading the job post', done: 'Read the job post', failed: "Couldn't read the job post" },
  scoreFit: { icon: 'gauge', active: 'Scoring your fit', done: 'Scored your fit', failed: "Couldn't score your fit" },
  tailorResume: { icon: 'file-text', active: 'Tailoring your resume', done: 'Tailored your resume', failed: "Couldn't tailor your resume" },
  editResume: { icon: 'pencil', active: 'Editing your resume', done: 'Edited your resume', failed: "Couldn't edit your resume" },
  coverLetter: { icon: 'envelope', active: 'Writing your cover letter', done: 'Wrote your cover letter', failed: "Couldn't write your cover letter" },
} satisfies Record<string, ToolDisplayMetadata>

export const DEMO_TURNS: DemoTurn[] = [
  {
    ask: 'Score my fit for this job: https://jobs.ashbyhq.com/halden/senior-product-engineer',
    reply: [
      { tool: 'get_job_description', display: TOOLS.readJob, output: { note: 'Ashby' } },
      {
        tool: 'save_fit_score',
        display: TOOLS.scoreFit,
        output: {
          note: '86%',
          document: { kind: 'fit-score', id: DEMO_FIT_REPORT_ID, name: DEMO_FIT_REPORT.name, score: 86, label: 'strong-fit' },
        },
      },
      { text: 'You line up well. Go is the main gap, and you are a year short of the five they ask for. Want me to tailor your resume and write a cover letter?' },
    ],
  },
  {
    ask: 'Yes, do both.',
    reply: [
      {
        tool: 'create_tailored_resume',
        display: TOOLS.tailorResume,
        output: { document: { kind: 'resume', id: DEMO_RESUME_ID, name: DEMO_RESUMES[0].name } },
      },
      {
        tool: 'save_cover_letter',
        display: TOOLS.coverLetter,
        output: { document: { kind: 'cover-letter', id: 'letter-1', name: 'Halden, product focus' } },
      },
      { text: 'I tailored your resume and drafted a cover letter. Both lead with the agent tooling you shipped.' },
    ],
    open: `Open resume: ${DEMO_RESUMES[0].name}`,
  },
  {
    ask: 'Lead with the Brightwell work and keep it to one page.',
    reply: [
      {
        tool: 'edit_tailored_resume',
        display: TOOLS.editResume,
        output: { document: { kind: 'resume', id: DEMO_EDITED_RESUME_ID, name: DEMO_RESUMES[1].name } },
      },
      { text: 'Done. Brightwell leads now, and it fits on one page.' },
    ],
  },
]
