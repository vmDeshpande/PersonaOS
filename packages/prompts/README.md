# Prompts package

## Purpose

The prompts package is intended to centralize reusable prompt templates for the AI-driven pieces of the product.

## Responsibilities

- Group prompts by capability such as identity, planner, curator, reflection, and summary flows
- Provide system and user prompt modules for the AI layer

## Folder structure

```text
curator/
identity/
planner/
reflection/
summaries/
system/
```

## Dependencies

The package is consumed by the AI package and is expected to be used by the agent layer.

## Notes

The prompt modules currently exist as scaffolded entry points and are not yet fully populated with production prompt content.
