# Database package

## Purpose

The database package owns the persistence model for PersonaOS. It defines the Prisma schema and provides the database client used by the backend.

## Responsibilities

- Define the application schema for users, identity profiles, goals, resources, reflections, and related entities
- Generate the Prisma client
- Provide database seed support
- Expose the persistence layer used by the server services

## Folder structure

```text
prisma/
  schema.prisma
  seed.ts
  migrations/
src/
  client.ts
  index.ts
  repositories/
```

## Dependencies

The package depends on Prisma and the Prisma client.

## How it interacts with the rest of the system

The server imports the database package for the Prisma client and repository abstractions. The current onboarding flow persists identity and roadmap data through the user repository layer.

## Notes

The schema is broad and forward-looking, but the implemented runtime flow currently focuses on the core user, identity, roadmap, and resource models.
