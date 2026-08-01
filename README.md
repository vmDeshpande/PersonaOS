# PersonaOS

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![pnpm](https://img.shields.io/badge/Package%20Manager-pnpm-ff69b4)](https://pnpm.io/)

PersonaOS is an AI-powered personal growth operating system. The current implementation focuses on onboarding, identity synthesis, roadmap generation, and curated resource recommendations for a user pursuing a future self.

> This repository is an early-stage monorepo foundation. Some areas are fully wired, while others are intentionally scaffolded or marked as work in progress.

## Table of Contents

- [Vision](#vision)
- [What exists today](#what-exists-today)
- [Architecture](#architecture)
- [Repository structure](#repository-structure)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Running locally](#running-locally)
- [API surface](#api-surface)
- [Agent system](#agent-system)
- [Database](#database)
- [Roadmap](#roadmap)
- [License](#license)

## Vision

PersonaOS aims to help a person move from abstract ambitions to concrete next steps through a guided conversation. The system collects signals about identity, values, interests, aspirations, and goals, then turns them into a structured roadmap and a set of curated learning resources.

## What exists today

### Implemented capabilities

- User registration and login with JWT-based auth
- Onboarding chat experience in the web app
- Server-side identity analysis and next-question generation
- AI-driven roadmap generation
- Curator-driven resource suggestions
- Prisma-backed persistence for core user and learning data
- Monorepo packaging with shared UI, shared types, shared utilities, and AI packages

### Work in progress

- Profile, goals, habits, recommendations, reflections, and resource management APIs are scaffolded and return 501 for unimplemented routes
- Prompt packages are present but mostly empty placeholders
- Some AI integrations remain partially wired and rely on environment configuration

## Architecture

### High-level architecture

```mermaid
flowchart LR
    Web[Web app<br/>Next.js] --> API[API<br/>Express + TypeScript]
    API --> Auth[Auth service]
    API --> Identity[Identity service]
    API --> Roadmap[Roadmap service]
    Identity --> Agents[Agent package]
    Roadmap --> Agents
    Agents --> AI[AI package]
    AI --> LLM[OpenAI / Groq]
    AI --> Vector[Pinecone vector store]
    API --> DB[(PostgreSQL + Prisma)]
```

### Request lifecycle

```mermaid
sequenceDiagram
    participant User
    participant Web
    participant API
    participant Service
    participant Agent
    participant DB

    User->>Web: Submit onboarding insight
    Web->>API: POST /api/identity/analyze
    API->>Service: analyze(userId, message)
    Service->>Agent: Generate next question and identity state
    Agent->>Agent: Use AI completion and schema parsing
    Service->>DB: Save identity, roadmap, resources
    API-->>Web: JSON with nextQuestion, roadmap, curatedResources
    Web-->>User: Render updated experience
```

### Monorepo layout

```mermaid
flowchart TD
    A[apps/web] --> UI[packages/ui]
    A --> SH[packages/shared]
    A --> TY[packages/types]
    B[apps/server] --> AG[packages/agents]
    B --> AI[packages/ai]
    B --> DB[packages/database]
    B --> PR[packages/prompts]
    AG --> AI
    AG --> SH
```

## Repository structure

```text
apps/
  web/      Next.js frontend
  server/   Express backend
packages/
  agents/   AI agent implementations
  ai/       AI service abstractions and providers
  config/   shared tooling and config
  database/ Prisma schema and persistence layer
  prompts/  prompt modules (mostly scaffolded)
  shared/   cross-package helpers and validators
  types/    shared TypeScript types
  ui/       shared UI primitives
```

## Getting started

### Prerequisites

- Node.js 20+
- pnpm 10+
- Docker Desktop (for the Postgres container)

### Installation

```bash
pnpm install
cp .env.example .env
docker compose up -d
pnpm db:generate
```

### Development

```bash
pnpm dev
```

The web app runs on port 3000 and the API server on port 4000 by default.

## Environment variables

The repository expects the following environment variables:

| Variable | Purpose |
| --- | --- |
| NODE_ENV | Runtime environment |
| DATABASE_URL | PostgreSQL connection string |
| SERVER_PORT | API port |
| WEB_URL | Allowed CORS origin for the frontend |
| API_URL | Backend base URL used by the web app |
| BETTER_AUTH_SECRET | Secret for auth-related flows |
| OPENAI_API_KEY | OpenAI provider key |
| PINECONE_API_KEY | Pinecone key |
| PINECONE_INDEX | Pinecone index name |

## Running locally

1. Start PostgreSQL with Docker.
2. Generate the Prisma client.
3. Run the monorepo development tasks.

```bash
docker compose up -d
pnpm db:generate
pnpm dev
```

## API surface

The server mounts the following main routes under /api:

| Route | Method | Status | Notes |
| --- | --- | --- | --- |
| /api/auth/register | POST | Implemented | Creates a user and returns a JWT |
| /api/auth/login | POST | Implemented | Authenticates a user and returns a JWT |
| /api/auth/me | GET | Implemented | Returns the current user for a valid token |
| /api/identity/analyze | POST | Implemented | Runs onboarding analysis and can generate roadmap/resources |
| /api/roadmap/generate | POST | Implemented | Generates a roadmap from identity payload |
| /api/profile | ALL | Work in progress | Returns 501 |
| /api/goals | ALL | Work in progress | Returns 501 |
| /api/habits | ALL | Work in progress | Returns 501 |
| /api/recommendations | ALL | Work in progress | Returns 501 |
| /api/resources | ALL | Work in progress | Returns 501 |
| /api/reflections | ALL | Work in progress | Returns 501 |
| /api/agents | ALL | Work in progress | Returns 501 |

## Agent system

The agent package contains the domain-specific orchestration layer:

- Identity Agent: parses onboarding responses into a structured identity profile
- Question Planner: selects the next relevant onboarding questions
- Roadmap Agent: turns identity into a milestone roadmap
- Curator Agent: turns a roadmap into curated resources

```mermaid
flowchart TD
    Onboarding[Onboarding message] --> Planner[Question Planner]
    Planner --> Identity[Identity Agent]
    Identity --> Roadmap[Roadmap Agent]
    Roadmap --> Curator[Curator Agent]
    Curator --> Resources[Curated resources]
```

## Database

The database layer uses Prisma against PostgreSQL and currently models users, identity profiles, goals, skills, habits, memories, recommendations, resources, learning sessions, and reflections.

```mermaid
erDiagram
    USER ||--o{ GOAL : has
    USER ||--o{ SKILL : has
    USER ||--o{ HABIT : has
    USER ||--o{ MEMORY : has
    USER ||--o{ RECOMMENDATION : has
    USER ||--o{ RESOURCE : has
    USER ||--o{ LEARNING_SESSION : has
    USER ||--o{ REFLECTION : has
    USER ||--|| IDENTITY_PROFILE : has
```

## Roadmap

Planned priorities include:

- Complete the remaining API resource endpoints
- Replace scaffolded prompts with production-grade prompt modules
- Wire full agent orchestration and persistence for all user artifacts
- Add richer UI pages for roadmap, journal, discover, dashboard, and settings

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
