# Agents package

## Purpose

The agents package contains the domain-specific agent services used by the server to turn a user’s onboarding responses into structured identity data, next questions, roadmaps, and resource recommendations.

## Responsibilities

- Parse and merge identity signals
- Select the next onboarding question based on the current identity state
- Generate roadmap milestones from identity data
- Curate relevant learning resources from a roadmap

## Public API

The package exports the following services:

- IdentityAgentService
- QuestionPlannerService
- RoadmapAgentService
- CuratorAgentService
- supporting prompt and schema exports

## Folder structure

```text
src/
  identity-agent/
  question-planner/
  planner-agent/
  curator-agent/
  roadmap-agent/
  reflection-agent/
  memory-agent/
  experience-agent/
  notification-agent/
```

## How it interacts with the rest of the system

The server’s identity service imports these agents directly and composes them into the onboarding pipeline. The AI package provides the underlying chat completion layer that the agents call.

## Notes

The agent package is a core part of the product’s current implementation, but the broader orchestration and multi-agent workflow are still evolving.
