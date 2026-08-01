# Server app

## Purpose

The server application is the API layer for PersonaOS. It receives requests from the web app, authenticates users, orchestrates AI-powered onboarding flows, and persists user-related state.

## Responsibilities

- Expose HTTP routes for auth, identity analysis, roadmap generation, and placeholder domain modules
- Ensure JWT-based request authentication
- Invoke the agent package for identity, roadmap, and curation tasks
- Persist user and learning state through repository and database abstractions

## Folder structure

```text
src/
  api/          route definitions, controllers, validators
  config/       environment and runtime configuration
  database/     database connection bootstrap
  middleware/   auth and error handling middleware
  models/       Mongoose models for the current persistence layer
  repositories/ data access helpers for user operations
  services/     orchestration services for auth and onboarding
  types/        shared request/response schemas
  utils/        JWT and storage helpers
```

## Routing

The API mounts routes under /api:

- /auth for register, login, and current-user lookup
- /identity for onboarding analysis
- /roadmap for roadmap generation
- /profile, /goals, /habits, /recommendations, /resources, /reflections, and /agents as scaffolded work-in-progress endpoints

## API communication

The main implemented flow is:

1. The web app posts onboarding user input to /api/identity/analyze.
2. The identity service invokes the agent stack.
3. The server returns the next question, completed state, roadmap, and curated resources.

## Authentication

The server uses a simple JWT middleware that reads the Authorization header and validates the token before allowing protected routes to proceed.

## Database access

The server currently uses a Mongoose-style user model plus Prisma-backed database package integration. The active identity and roadmap persistence flow is reflected in the user repository layer.

## Notes

The backend is a functional MVP foundation rather than a fully implemented domain API. Several routes are intentionally stubbed returning 501.
