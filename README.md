# Emiliano Allende — Software Engineering Portfolio

English | [Español](README.es.md)

Full-Stack & AI-Oriented Software Developer building web applications, APIs, and workflow automation systems.

- **GitHub:** [github.com/EmilianoAllende/portfolio](https://github.com/EmilianoAllende/portfolio)
- **LinkedIn:** [linkedin.com/in/emiliano-allende](https://www.linkedin.com/in/emiliano-allende/)
- **Portfolio Landing:** [portfolio-emiliano.netlify.app](https://portfolio-emiliano.netlify.app) ([`./Landing/`](Landing/))
- **Deployment Settings:** [`docs/deployment-guide.md`](docs/deployment-guide.md)

---

## Summary & Scope Note

This public repository is a consolidated, factual showcase of coursework, simplified workflow clones, and the landing page used to present them. To keep this repository strictly transparent for technical reviewers, its contents fall into three distinct categories:

1. **Henry Bootcamp Projects (`projects/henry/`):** Copies of module projects developed during the Henry Full Stack bootcamp, including minor portfolio-wide dark-theme CSS adjustments and a static demo login check in `ProyMod3` to ease review without provisioning a seeded database.
2. **Simplified / Simulated Clones (`projects/ai-clones/`):** Sanitized, frontend-only demonstrations inspired by CRM and chatbot automation work. Backend calls, database reads, and `n8n` workflows are replaced with hardcoded mock responses and simulated latency. No screenshots or screen captures are currently included in this repository.
3. **High-Level Architectural Patterns (Conceptual):** The architecture and tooling trade-offs section below summarizes engineering patterns and design decisions discussed in technical interviews; they are **not** presented as fully implemented production systems inside this repo.

> **Open-Source Note:** This repository contains **no** third-party open-source contributions or external pull requests.

---

## Repository Contents

| Project | Origin / Category | Stack (from repo manifests) | Current State |
| :--- | :--- | :--- | :--- |
| [`Landing/`](Landing/) | Portfolio shell | React 19, Vite 8, `lucide-react`, `oxlint` | Static showcase timeline listing projects and badges |
| [`projects/henry/ProyMod1/`](projects/henry/ProyMod1/) | Henry Bootcamp — Module 1 (copy) | HTML5, CSS3, Vanilla JS, Jasmine, `live-server` | Runnable locally as static site + Jasmine unit specs |
| [`projects/henry/ProyMod2/`](projects/henry/ProyMod2/) | Henry Bootcamp — Module 2 (copy) | Vanilla JS, Webpack 5, Axios, Express 4, MongoDB/Mongoose 8 | Front + Back + `challenge-testing/`; requires MongoDB for live persistence |
| [`projects/henry/ProyMod3/`](projects/henry/ProyMod3/) | Henry Bootcamp — Module 3 (copy) | React 18, Vite 5, Redux Toolkit, Styled Components, Express 5, TypeScript, TypeORM, PostgreSQL | Full-stack appointments app; includes `admin`/`admin` demo login check in backend controller |
| [`projects/henry/ProyMod4/`](projects/henry/ProyMod4/) | Henry Bootcamp — Module 4 (copy) | Next.js 14.2, React 18, TypeScript, Tailwind CSS 3, Express 4, TypeORM, PostgreSQL, JWT, `bcrypt`, Swagger | Full-stack e-commerce app; requires PostgreSQL + `.env` config |
| [`projects/henry/ProyModFinal/`](projects/henry/ProyModFinal/) | Henry Bootcamp — Final Project / `api_nivo` (copy) | NestJS 11, TypeScript, TypeORM 1.1, PostgreSQL, Stripe SDK, Google OAuth2, Socket.IO, Next.js 16.3, React 19, Tailwind CSS 4, Zustand 5, Formik/Yup, ApexCharts | Multi-tenant POS / e-commerce platform (`api_nivo` + Next.js front); requires PostgreSQL and external service env vars |
| [`projects/ai-clones/MailDashCRM/`](projects/ai-clones/MailDashCRM/) | Simplified / Simulated Clone (inspired by CRM automation) | React 19, Create React App (`react-scripts` 5), Tailwind CSS 3, Recharts 3, Axios | Sanitized mocked frontend (`src/api/apiClient.js`, `src/api/adjudicatariosClient.js`); demo login accepts `admin`/`admin`; `n8n` workflows simulated |
| [`projects/ai-clones/SmartbotAI/`](projects/ai-clones/SmartbotAI/) | Simplified / Simulated Clone (inspired by technical chatbot) | Single-page HTML5, CSS3, Vanilla JS | Hardcoded keyword-based mock responses with simulated 1.5s latency; no live LLM or webhook call executed |

_Note on live links:_ [`Landing/src/components/Timeline.jsx`](Landing/src/components/Timeline.jsx) references deployment URLs for each project (`proymod1.netlify.app`, `proymod2.netlify.app`, `proymod3.netlify.app`, `proymod4.vercel.app`, `proyectofinal-sigma-one.vercel.app`, `maildash-crm.netlify.app`, `smartbot-eiel.netlify.app`). After this reorganization, Netlify/Vercel Base Directory settings must be updated as documented in [`docs/deployment-guide.md`](docs/deployment-guide.md). Availability and runtime behavior of full-stack deployments depend on external hosting and environment configuration.

---

## Architecture & Tooling Trade-offs (High-Level)

> The points below reflect high-level engineering design thinking and interview discussion topics rather than code implemented inside the bootcamp copies or mocked clones above.

### Clean Architecture + CQRS (Python / Service Design Mindset)

- **Command / Query Separation:** Splitting state-changing operations (commands) from read-only projections (queries) keeps validation, side effects, and read optimization independent as domains grow.
- **`Protocol` Boundaries:** Defining structural interfaces via Python `typing.Protocol` decouples core use cases from database drivers, HTTP clients, and LLM providers, making unit testing with fakes straightforward.
- **Strict Pydantic Validation:** Validating inbound payloads and outbound structured LLM responses with strict schemas catches contract drift at the system boundary before corrupting domain logic.
- **Explicit `Result` Handling:** Returning explicit success/failure values (rather than relying on untyped exceptions for expected business errors) makes failure paths visible in callers and type checkers.
- **`mypy --strict` Mindset:** Treating static type safety as a design contract reduces runtime surprises, clarifies ownership across layers, and improves AI-assisted refactoring reliability.

### LLM & Orchestration Trade-offs

| Dimension | Selection Criteria / Trade-offs |
| :--- | :--- |
| **LLM Providers (Claude vs. GPT vs. Gemini)** | **Claude:** strong code synthesis, instruction adherence, and careful long-context reasoning. **GPT:** mature structured-output ecosystem, broad tooling integrations, and strong general-purpose reliability. **Gemini:** competitive context capacity, multimodal support, and cost-efficiency options for high-volume tasks. Choice depends on latency budget, eval accuracy on domain prompts, privacy/data terms, and unit cost. |
| **`n8n` vs. `FastAPI` Orchestration** | **`n8n`:** fast visual prototyping, built-in SaaS/webhook connectors, low initial boilerplate — weaker for git code review, automated testing, strict typing, and complex branching state. **`FastAPI`:** typed contracts, deterministic unit/integration tests, clean CI/CD, observability, and clear domain boundaries — higher upfront engineering effort. A pragmatic pattern is prototyping integrations in `n8n` and migrating critical, stateful, or high-volume paths to `FastAPI`. |

---

## Folder Map

```text
portfolio/
├── .gitignore
├── README.md                     # English documentation (default landing page)
├── README.es.md                  # Spanish translation
├── docs/
│   └── deployment-guide.md       # Netlify / Vercel / Render directory mapping
├── Landing/                      # Portfolio timeline UI (React 19 + Vite 8)
└── projects/
    ├── henry/                    # Henry Full Stack Bootcamp project copies
    │   ├── ProyMod1/             # M1 — Static landing + Jasmine specs
    │   ├── ProyMod2/             # M2 — Movies tracker (front / back / challenge-testing)
    │   ├── ProyMod3/             # M3 — Appointments app (front / back)
    │   ├── ProyMod4/             # M4 — E-commerce (front / back)
    │   └── ProyModFinal/         # Final — NIVO multi-tenant POS / E-commerce
    │       ├── front/
    │       │   ├── front/        # Next.js 16 frontend
    │       │   └── api-documentation.md
    │       └── back/             # NestJS 11 backend (api_nivo)
    └── ai-clones/                # Sanitized, simulated clones (no live backends)
        ├── MailDashCRM/          # React 19 CRM dashboard clone + mock apiClient
        │   ├── netlify.toml
        │   └── src/
        └── SmartbotAI/           # Single-page chatbot UI clone (HTML/CSS/JS)
            ├── index.html
            └── gran_canaria.png
```

---

## Verification & Limitations

### What Runs Locally vs. What Is Simulated

| Project | Local Execution | External Requirements / Limitations |
| :--- | :--- | :--- |
| `Landing/` | `npm install && npm run dev` | Fully runnable locally; static data in `Timeline.jsx`. |
| `projects/henry/ProyMod1/` | `npm install && npm start` (`npm test` runs Jasmine) | Fully runnable locally; no backend required. |
| `projects/henry/ProyMod2/` | Front: `npm run build` / `npm start` · Back: `npm start` | Backend requires MongoDB connection string in `back/.env`. |
| `projects/henry/ProyMod3/` | Front: `npm run dev` · Back: `npm start` | Backend requires PostgreSQL in `back/.env`. Includes an intentional `admin`/`admin` demo login shortcut in [`users.controllers.ts`](projects/henry/ProyMod3/back/src/controllers/users.controllers.ts). |
| `projects/henry/ProyMod4/` | Front: `npm run dev` · Back: `npm start` | Requires PostgreSQL and environment variables (see `.env.example` in `back/` and `front/`). |
| `projects/henry/ProyModFinal/` | Back: `npm run start:dev` · Front (`front/front/`): `npm run dev` | Multi-tenant NestJS API requires PostgreSQL, JWT secrets, and optional Stripe / Google OAuth2 / SMTP variables. `auth.service.ts` does **not** include an `admin`/`admin` bypass. |
| `projects/ai-clones/MailDashCRM/` | `npm install && npm start` (or `CI=false npm run build`) | **Simulated:** `apiClient.js` and `adjudicatariosClient.js` return mocked data with artificial delays. Login accepts `admin`/`admin`. Webhook calls use optional env vars with no hardcoded production domain. |
| `projects/ai-clones/SmartbotAI/` | Open `index.html` in a browser or serve statically | **Simulated:** uses hardcoded keyword matching (`sendMessage`) with a 1.5s delay. No external AI API or webhook is called at runtime. |

### Known Limitations

- No screenshots, GIFs, or demo videos are committed in this repository.
- No root-level CI pipeline or automated end-to-end test suite runs across all projects.
- Full-stack bootcamp projects depend on external databases and `.env` configuration not shipped in git.
- `ProyMod3` and `MailDashCRM` contain demo `admin`/`admin` login shortcuts strictly for portfolio exploration; these must **never** be used in production.

---

## Sanitization Note

- Private/internal project folders (such as `backend-notas-can`), raw database exports (`Tablas`), raw workflow JSONs (`Flujos`), real `.env` files, and live API secrets are **not** committed to this repository.
- The current working tree has been sanitized to remove hardcoded internal webhook domains, personal/organization email addresses in mock data, local database passwords in `.env.example`, a stray `bash.exe.stackdump` file, and nested `.git` metadata files previously tracked inside `SmartbotAI/`.
- _Git history note:_ Repository history was rewritten with `git filter-repo` to scrub those legacy endpoints, email addresses, local `.env.example` passwords, `bash.exe.stackdump`, and nested git metadata files across prior commits.
