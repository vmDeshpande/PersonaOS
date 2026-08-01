# Types package

## Purpose

The types package centralizes shared TypeScript types used across the monorepo.

## Responsibilities

- Provide common domain and transport types
- Avoid type duplication between the web app, server app, and packages

## Folder structure

```text
src/
  index.ts
```

## Dependencies

This package is consumed by the web and server apps as well as the shared and agent packages.

## How it interacts with the rest of the system

It helps maintain a consistent type contract between the frontend and backend while keeping package boundaries clear.
