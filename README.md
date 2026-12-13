# Quarry

**Apply with an agent in your corner.** Quarry gives job seekers Wren, an AI
agent that reads a job post, scores how well they fit it, tailors their resume
and cover letter to it, and then runs mock interviews for the role.

**[Try it at quarry.chukwuemelie.com](https://quarry.chukwuemelie.com)** (private
beta: join the waitlist on the page, or sign in with an invite).

![Quarry's landing page, with an application open: Wren has scored the fit for a Senior Product Engineer role at 86%](docs/images/landing.jpg)

## What Wren does

You upload your resume once. Quarry parses it into a profile, and every
application starts from it.

- **Reads the job for you.** Paste a link from Greenhouse, Lever, Ashby,
  Workable or Workday, or paste the description itself.
- **Scores your fit.** A fit report weighs requirements, skills and experience
  against the role, and says where you fall short.
- **Tailors your documents.** Wren writes a resume and cover letter for this
  job, edits them as you talk it through, and exports them to PDF or Word.
- **Interviews you.** A mock interview for the role asks one question at a
  time, follows up on thin answers, and ends with written feedback: what went
  well, what to improve, and stronger answers to the questions you found hard.

![A finished mock interview: the transcript on the left, Wren's feedback on the right](docs/images/mock-interview-feedback.jpg)

## How it is built

Quarry is mostly an exercise in building an agent that is safe to point at
the open web and at other people's data.

### The agent

- **Tool use, not prompt stuffing.** Wren works through 11 typed tools (zod
  schemas shared by the web app and the server): fetch or save the job
  description, save a fit score, create and edit a tailored resume, save a
  cover letter, and set up, ask, end, list and read mock interviews. Each
  session kind only sees the tools it needs.
- **The model never chooses whose data it touches.** User, application and
  interview ids are captured from the signed-in request when the tools are
  built, never read from the model's input. A tool only calls a service
  method, and a refused call returns a plain reason the model can act on.
- **Long conversations stay in budget.** History is compacted into a summary
  once a session passes 100k tokens, and the stable part of the prompt is
  cached.
- **One turn at a time.** A per-session turn lock stops two tabs from running
  turns side by side, and is cleared on restart so nothing stays stuck.
- **Honest failure.** A turn the model declines is withdrawn from history and
  its text goes back to the composer. Every turn logs its finish reason.
- **Caps, not rate limits, on usage.** Each user gets a monthly allowance of
  applications and interviews, and a cap on messages per application.

### Security

- **SSRF-safe link fetching.** Every job link goes through one guarded fetch.
  It resolves the host itself and refuses private, loopback, link-local and
  reserved addresses, pins the connection to the address it checked, follows
  redirects one hop at a time (checking each), and caps time, size and
  redirects. Known job boards are read from their public APIs instead of
  their pages, with path segments validated before they go into a URL.
- **Rate limiting where it stops abuse.** Sign-up, verification email and
  password reset requests are limited per client IP, read from a trusted
  proxy header. Resume uploads and parses are limited per user, since each is
  a storage write or a paid AI call.
- **Strict accounts.** Sign-up is invite only, nobody gets a session before
  verifying their email, and names are checked so a sign-up cannot smuggle a
  link into an email greeting.

### Testing

- **Integration tests on a real database.** Server tests boot the whole Nest
  app against an in-memory MongoDB replica set with the real migrations
  applied. Only external services (Anthropic, Resend, job boards) are faked,
  at the network layer.
- **Web tests on the real route tree,** in jsdom, with the API served by MSW.
- **Custom lint rules** in `packages/lint-rules` keep conventions enforced
  rather than remembered.

## Stack

| Workspace | What it is |
| --- | --- |
| `apps/server` | NestJS API on MongoDB (Mongoose), Better Auth for email and password sign-in, Claude through the Vercel AI SDK, Cloudflare R2 for uploads, Resend for email |
| `apps/web` | React 19 + Vite single-page app, styled with Tailwind v4 and shadcn components |
| `packages/contracts` | Types, constants and schemas shared by the web app and the server (`@quarry/contracts`) |
| `packages/lint-rules` | Custom lint rules both apps load through oxlint |

It is a pnpm + Turborepo monorepo. The web app is on Cloudflare Pages and the
API on Render, deployed by GitHub Actions once CI passes.

## Running locally

1. Start a MongoDB replica set (Better Auth writes inside transactions, which
   need one).
2. Copy `apps/server/.env.example` to `apps/server/.env` and
   `apps/web/.env.example` to `apps/web/.env`. Resume uploads need the R2
   variables; see [docs/r2-setup.md](docs/r2-setup.md).
3. `pnpm install`, then `pnpm --filter server migrate:up` and
   `pnpm --filter server seed`.
4. `pnpm dev` applies any pending migrations, then starts the API on
   `http://localhost:3000` and the web app on `http://localhost:5173`.

In a Claude cloud session, `pnpm dev:claude:cloud` does all of this for you.
See [AGENTS.md](AGENTS.md).

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Pending migrations, then server and web app in watch mode |
| `pnpm build` | Build every workspace |
| `pnpm lint` | oxlint in every workspace |
| `pnpm test` | Unit tests in every workspace |
| `pnpm test:integration` | Integration tests in every workspace |

Each also runs per app, for example `pnpm --filter server test:integration`.

## Testing

Unit and integration tests run separately with Vitest, so `test` stays fast
and never needs a database.

Integration tests live in an `__integration__/` folder inside the module they
cover, next to that module's fixtures.

| App | File name | Runs against |
| --- | --- | --- |
| `apps/server` | `__integration__/*.integration.spec.ts` | The full Nest app on an in-memory MongoDB replica set, with the real migrations applied |
| `apps/web` | `__integration__/*.integration.test.tsx` | jsdom and the real route tree, with the API mocked by MSW |

The shared harness:

- `apps/server/test/integration/`: `global-setup.mts` starts MongoDB once per
  run and applies the migrations, `setup.ts` empties the database after every
  test (so seed in `beforeEach`), and `createTestApp()` boots the app. Assert
  on stored data with `getTestDatabase()`.
- `apps/web/src/test/integration/`: the MSW server and its baseline handlers.
  Override one for a single test with `server.use(...)`. A request with no
  handler fails the test. `renderRoute(path)` renders the app at a path and
  `signInAs()` serves a session.

`apps/server/src/test-utils/mock-of-type.ts` builds typed partial mocks
(`mockOfType<T>(...)`) in place of `as any`.

## Database indexes

Indexes are created in migrations (`apps/server/migrations`, run with
`migrate-mongo`), never in schema decorators.

## Lint rules

Both apps lint with oxlint. The custom rules in `packages/lint-rules` load
through oxlint's JS plugin support and are addressed as `local/<rule-name>`.
See that package's README for which app runs which rule.

## Design system

The web app's tokens live in `apps/web/src/index.css` and every primitive is
shown on the `/design-system` page of the dev server. See
[apps/web/AGENTS.md](apps/web/AGENTS.md) for how to build UI with them.

## License

Copyright (C) 2026 Chukwuemelie Ezenwa.

Quarry is free software, licensed under the
[GNU Affero General Public License v3.0](LICENSE) (`AGPL-3.0-only`). If you run
a modified version as a network service, you must offer its users the source
of your version under the same license.

The bundled fonts in `apps/web/src/assets/fonts` keep their own SIL Open Font
License (see the OFL files beside them).
