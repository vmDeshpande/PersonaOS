# PersonaOS

PersonaOS is an AI-powered Personal Growth Operating System. It is designed to understand a user's identity, goals, habits, skills, interests, and future aspirations, then recommend the most relevant knowledge, media, experiences, and projects that move the user toward their future self.

This repository is a production-oriented MVP foundation for a hackathon. It intentionally contains architecture, interfaces, placeholder services, configuration, and TODO markers rather than implemented recommendation logic.

## Architecture Overview

PersonaOS is organized as a pnpm and Turborepo monorepo:

```text
apps/
  web/       Next.js 15 application
  server/    Express TypeScript API
packages/
  ai/        AI provider, RAG, memory, embedding, planner abstractions
  agents/    Domain agent scaffolds
  shared/    Constants, helpers, errors, validators, utilities
  database/  Prisma schema, client, repository layer
  prompts/   Prompt modules grouped by capability
  types/     Cross-package TypeScript types
  config/    Shared linting, formatting, TypeScript, Tailwind, env config
  ui/        Shared UI primitives
```

## Tech Stack

- Frontend: Next.js 15, React 19, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, TanStack Query, Zustand, React Hook Form, Zod
- Backend: Node.js, Express, TypeScript
- Database: PostgreSQL, Prisma ORM
- AI: OpenAI SDK, LangGraph, LangChain, Pinecone, MCP-ready package boundaries
- Auth: Better Auth
- Validation: Zod
- Logging: Pino
- Environment: dotenv

## Installation

```bash
pnpm install
cp .env.example .env
docker compose up -d
pnpm db:generate
```

## Development

```bash
pnpm dev
```

The web app runs on port 3000 by default. The API server runs on port 4000 by default.

## Scripts

- `pnpm dev` - run all development targets through Turborepo
- `pnpm build` - build all apps and packages
- `pnpm lint` - run lint checks
- `pnpm typecheck` - run TypeScript checks
- `pnpm format` - format the repository
- `pnpm db:generate` - generate Prisma client
- `pnpm db:migrate` - run Prisma migrations
- `pnpm db:seed` - run the database seed placeholder

## Future Roadmap

- Implement identity graph ingestion and profile enrichment
- Add Better Auth session flows
- Build recommendation and reranking pipelines
- Connect OpenAI, LangGraph, LangChain, Pinecone, and MCP tools
- Add agent orchestration for planning, curation, memory, and reflection
- Add observability, background workers, and scheduled recommendation refreshes
- Expand test coverage across packages and API contracts

## Contributing

Keep changes scoped, typed, and aligned with package boundaries. Business logic should be introduced behind existing services, repositories, agent interfaces, and validators.

## License

MIT
