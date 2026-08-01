# UI package

## Purpose

The UI package holds shared presentation primitives for the web application.

## Responsibilities

- Provide reusable UI components for the apps workspace
- Keep shared styling and helper utilities consistent across screens

## Folder structure

```text
src/
  button.tsx
  index.ts
  utils.ts
```

## Dependencies

The package is consumed by the web app and is designed to remain independent of server-specific code.

## How it interacts with the rest of the system

The web app imports shared UI components from this package, allowing the frontend to reuse primitives across multiple routes.
