# AgentScope

An AI quality and observability dashboard for monitoring agent runs, performance, evaluations, traces, datasets, and operational alerts.

> Portfolio project built to explore production-oriented frontend architecture for complex AI workflows.

[![Next.js](https://img.shields.io/badge/Next.js-App_Router-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TanStack Query](https://img.shields.io/badge/TanStack_Query-Server_State-FF4154?logo=reactquery&logoColor=white)](https://tanstack.com/query/latest)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Responsive-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?logo=vercel)](https://agentscope-five.vercel.app/overview)
[![Repository](https://img.shields.io/badge/Source-GitHub-181717?logo=github)](https://github.com/abdulwahabkhn/agentscope)

**Live application:** [agentscope-five.vercel.app](https://agentscope-five.vercel.app/overview)<br />
**Source code:** [github.com/abdulwahabkhn/agentscope](https://github.com/abdulwahabkhn/agentscope)

## Product overview

Modern AI systems can involve many agents, models, runs, tool calls, evaluations, and failure points. AgentScope organizes those signals into one control surface so an engineering team can understand what its agents are doing and where quality or reliability is degrading.

The current version is a frontend-focused portfolio implementation. It uses typed mock data exposed through Next.js Route Handlers, then consumes that data through a reusable API layer and TanStack Query. This preserves a realistic client architecture while keeping the project independently runnable.

## Screenshots

### Operations overview

![AgentScope operations overview](./public/readme/overview-dashboard.png)

The overview provides an immediate health summary across run volume, success rate, average latency, total cost, and overall system status.

### Run observability

![AgentScope runs table with status filters](./public/readme/runs-dashboard.png)

Runs can be searched and filtered by execution status while exposing the model, latency, token usage, and estimated cost of each operation.

### Agent fleet

![AgentScope agents dashboard](./public/readme/agents-dashboard.png)

The Agents workspace combines deployment status with run volume, success rate, average latency, model selection, and recent activity.

### Evaluations

![AgentScope evaluations workspace](./public/readme/evaluations-dashboard.png)

Evaluations connect agents to curated datasets and track quality, safety, and performance outcomes.

<details>
<summary><strong>New evaluation workflow</strong></summary>
<br />

![Create a new AgentScope evaluation](./public/readme/new-evaluation-modal.png)

</details>

### Execution traces

![AgentScope execution traces](./public/readme/traces-dashboard.png)

Trace records expose the relationship between an agent, its run, execution steps, duration, token consumption, and final status.

<details>
<summary><strong>Datasets, alerts, and responsive interface</strong></summary>
<br />

#### Evaluation datasets

![AgentScope datasets workspace](./public/readme/datasets-dashboard.png)

#### Operational alerts

![AgentScope alerts workspace](./public/readme/alerts-dashboard.png)

#### Mobile overview

<img src="./public/readme/mobile-overview.png" alt="AgentScope mobile operations overview" width="352" />

</details>

## Core capabilities

- Operational overview with high-level run, reliability, latency, and cost metrics
- Agent inventory with health and performance information
- Searchable and filterable run monitoring
- Evaluation workflows for reviewing AI quality
- Trace inspection for understanding multi-step agent execution
- Dataset management interfaces for evaluation inputs
- Operational alerts organized by status and severity
- Responsive application shell with shared sidebar and navigation
- Accessible labels, semantic controls, visible states, and keyboard-friendly interactions
- Loading, error, refreshing, success, and empty states for asynchronous interfaces

## Architecture

AgentScope separates transport, server-state management, domain types, and presentation so each layer has one clear responsibility.

```text
Typed mock data
      ↓
Next.js Route Handler
      ↓
Reusable API client
      ↓
Feature API service
      ↓
Custom TanStack Query hook
      ↓
QueryClient cache
      ↓
Typed feature components
      ↓
Dashboard page
```

### Runs pipeline example

```text
data/runs.ts
      ↓
app/api/runs/route.ts
      ↓ GET /api/runs
services/api/api-client.ts
      ↓
services/api/runs-api.ts
      ↓
hooks/queries/use-runs.ts
      ↓
components/runs/runs-dashboard.tsx
      ↓
components/runs/runs-table.tsx
```

This structure lets the visual components receive typed data without knowing whether it came from mock data, an internal service, or a future external provider.

## Technology stack

| Technology | Responsibility |
| --- | --- |
| Next.js App Router | Routing, layouts, rendering, and Route Handlers |
| React | Component-based user interface |
| TypeScript | Domain models, component contracts, and compile-time safety |
| TanStack Query | API request lifecycle, caching, refetching, and server state |
| Tailwind CSS | Responsive styling and visual states |
| Lucide React | Consistent interface icons |
| Vercel Speed Insights | Production performance monitoring |

> Update this table if the final audited project contains additional libraries that materially affect the architecture.

## Project structure

```text
agent-scope/
├── app/
│   ├── (dashboard)/          # Dashboard routes and shared layout
│   ├── api/                  # Next.js Route Handlers
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── layout/               # Sidebar and navbar
│   └── [feature]/            # Feature-specific UI components
├── config/                   # Navigation and application configuration
├── context/                  # Shared client context when required
├── data/                     # Typed mock data
├── hooks/
│   └── queries/              # Feature-level TanStack Query hooks
├── providers/                # Application providers
├── services/
│   └── api/                  # API client and feature request functions
├── types/                    # Shared TypeScript domain types
└── public/                   # Static assets
```

## Engineering decisions

### Server state stays out of general UI context

API responses are managed by TanStack Query. Shared UI or connection selections can live in Context, while feature datasets remain in the query cache. This avoids duplicating API responses across multiple state systems.

### Feature-specific API services

The shared API client handles common HTTP behavior. Feature services define the endpoint and expected response type, while custom query hooks define cache keys and query behavior.

### Route pages remain lightweight

Dashboard route files compose feature components. Filtering, request state, and interactive behavior stay in focused client components rather than accumulating inside `page.tsx`.

### Typed mock API boundary

Mock records are returned through Route Handlers instead of being imported directly by the final interactive UI. The frontend therefore exercises an actual asynchronous request pipeline that can later be connected to a persistent service.

## Getting started

### Requirements

- Node.js compatible with the version declared by the project, if specified
- npm

### Installation

```bash
git clone https://github.com/abdulwahabkhn/agentscope.git
cd agent-scope
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm run start
```

### Code quality

```bash
npm run lint
npx tsc --noEmit
```

> Keep only commands that exist and pass in the final audited repository.

## API example

The Runs screen reads data through the local endpoint:

```http
GET /api/runs
```

The request is executed by a typed service and consumed through a query hook:

```ts
export function getRuns(): Promise<AgentRun[]> {
  return apiClient<AgentRun[]>("/api/runs");
}
```

```ts
export function useRuns() {
  return useQuery({
    queryKey: ["runs"],
    queryFn: getRuns,
  });
}
```

## What I learned

- How to model product domains with TypeScript unions and object types
- How Next.js layouts compose a persistent application shell
- How Server and Client Components divide responsibilities
- How Route Handlers expose JSON endpoints
- How to build a reusable typed HTTP client
- How TanStack Query manages asynchronous server state
- How query keys connect components to a shared cache
- How to represent loading, error, refreshing, success, and empty states
- How to keep large dashboards maintainable through feature-based components
- How accessibility and responsive behavior influence component design

## Roadmap

- [ ] Replace mock Route Handler data with a persistent API
- [ ] Add secure provider connection management
- [ ] Validate external responses at runtime
- [ ] Add live run updates
- [ ] Add detailed latency, cost, and reliability visualizations
- [ ] Add automated component and end-to-end tests
- [ ] Add saved filters and workspace preferences
- [ ] Measure and document accessibility and performance results

Only mark roadmap items complete after they are implemented and verified.

## Security

Do not commit real API keys, access tokens, or `.env` files. Use placeholders in `.env.example` and keep real credentials in deployment environment variables.

The current portfolio version should use mock data and must not require real provider credentials.

## Author

**Abdul Wahab Khan**<br />
Frontend Developer

- GitHub: [@abdulwahabkhn](https://github.com/abdulwahabkhn)

## License

No license has been selected yet. Add a license only after deciding how other people may use, modify, and distribute this project.
