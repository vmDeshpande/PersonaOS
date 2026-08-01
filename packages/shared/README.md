# Shared package

## Purpose

The shared package holds cross-cutting utilities that are reused across the monorepo.

## Responsibilities

- Provide JSON parsing helpers
- Define shared constants and application-wide error helpers
- Offer common validators and date utilities

## Folder structure

```text
src/
  constants/
  errors/
  helpers/
  json/
  utils/
  validators/
```

## Dependencies

The package uses Zod for validation and is consumed by the server, agents, and web app.

## How it interacts with the rest of the system

The shared package supplies reusable primitives to the web client, server services, and the agents package so they can share one consistent utility layer.
