# Architecture

This document summarizes the architecture that is actually implemented in the repository today.

> Status: the onboarding and roadmap generation flow is active; many downstream profile, goals, habits, recommendations, and reflection endpoints remain scaffolded as work in progress.

## High-level architecture

```mermaid
flowchart LR
    Web[Next.js Web App] -->|HTTPS JSON| API[Express API]
    API --> Auth[Auth Service]
    API --> Identity[Identity Service]
    API --> Roadmap[Roadmap Service]
    Identity --> Agents[Agent Package]
    Roadmap --> Agents
    Agents --> AI[AI Package]
    AI --> OpenAI[OpenAI / Groq]
    AI --> Pinecone[Pinecone]
    API --> DB[(PostgreSQL / Prisma)]
    API --> Mongo[MongoDB User Model]
```

## Monorepo architecture

```mermaid
flowchart TD
    A[apps/web] --> B[packages/ui]
    A --> C[packages/shared]
    A --> D[packages/types]
    E[apps/server] --> C
    E --> D
    E --> F[packages/agents]
    E --> G[packages/ai]
    E --> H[packages/database]
    E --> I[packages/prompts]
    F --> G
    F --> C
    G --> I
```

## Request flow

```mermaid
sequenceDiagram
    participant U as User
    participant W as Web App
    participant A as API
    participant S as IdentityService
    participant AG as Agents
    participant AI as AI Package
    participant DB as Database

    U->>W: Submit onboarding message
    W->>A: POST /api/identity/analyze
    A->>S: analyze(userId, message)
    S->>AG: Identity + Planner + Roadmap + Curator agents
    AG->>AI: Generate structured AI output
    AI-->>AG: Parsed identity / roadmap / resources
    S->>DB: Persist identity, roadmap, resources
    S-->>A: Response with next question and roadmap state
    A-->>W: JSON payload
    W-->>U: Render updated onboarding UI
```

## Authentication flow

```mermaid
sequenceDiagram
    participant U as User
    participant W as Web App
    participant A as API
    participant DB as Database

    U->>W: Register or login
    W->>A: POST /api/auth/register or /login
    A->>DB: Verify or create user
    A-->>W: JWT token + user payload
    W->>W: Store token in localStorage
    W->>A: Subsequent requests with Bearer token
    A->>A: authMiddleware verifies JWT
```

## AI pipeline

```mermaid
flowchart TD
    Input[User onboarding message] --> Planner[QuestionPlannerService]
    Planner --> IdentityAgent[IdentityAgentService]
    IdentityAgent --> Chat[ChatService]
    Chat --> Prompt[Prompt template]
    Prompt --> LLM[LLM provider]
    LLM --> Parse[JSON parsing + schema validation]
    Parse --> Identity[Identity profile]
    Parse --> Roadmap[Roadmap agent]
    Parse --> Curator[Curator agent]
    Roadmap --> Persist[Persist roadmap]
    Curator --> PersistResources[Persist curated resources]
```

## Database architecture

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

## Package dependency graph

```mermaid
flowchart TD
    apps_server[apps/server] --> packages_agents[packages/agents]
    apps_server --> packages_ai[packages/ai]
    apps_server --> packages_database[packages/database]
    apps_server --> packages_shared[packages/shared]
    apps_server --> packages_types[packages/types]

    apps_web[apps/web] --> packages_ui[packages/ui]
    apps_web --> packages_shared[packages/shared]
    apps_web --> packages_types[packages/types]

    packages_agents --> packages_ai
    packages_agents --> packages_shared
    packages_ai --> packages_prompts[packages/prompts]
```
