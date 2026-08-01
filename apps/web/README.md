# Web app

## Purpose

The web application is the user-facing Next.js client for PersonaOS. It provides authentication, onboarding, and the presentation layer for roadmap and resource output.

## Responsibilities

- Render the login, registration, onboarding, dashboard, roadmap, discover, journal, and settings experiences
- Manage authentication state and token storage for the API
- Call the backend identity and roadmap endpoints
- Present curated resources and the evolving onboarding state in a polished UI

## Folder structure

```text
src/
  app/            Next.js app router pages and layouts
  components/     UI components and auth providers
  hooks/          client-side hooks
  lib/            API helpers and auth utilities
  services/       client-side service abstractions
  store/          Zustand state store
  styles/         global styling and Tailwind configuration
```

## Routing

The app router currently includes:

- /login
- /register
- /onboarding
- /dashboard
- /roadmap
- /discover
- /journal
- /settings

## API communication

The frontend uses fetch-based helpers in the lib layer:

- auth helpers for register, login, me, and logout
- identity analysis helper for POST /api/identity/analyze

## Authentication

Authentication is handled client-side through a context provider that stores a JWT in localStorage and redirects users to onboarding after sign-in or registration.

## UI architecture

The app is a React 19 + Next.js 15 application using Tailwind CSS and shared UI primitives from the workspace package. The current onboarding experience is the most developed flow and exercises the server-side agent pipeline.

## Notes

The app is active and interactive, but several screens remain under-developed compared to the initial product vision.
