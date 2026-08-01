# AI package

## Purpose

The AI package centralizes LLM, embeddings, RAG, memory, and provider abstractions used by the agents and server services.

## Responsibilities

- Provide a chat service for structured completions
- Wrap OpenAI, Groq, Pinecone, LangChain, and LangGraph-related integrations
- Expose reusable schema and prompt modules for the surrounding packages

## Public API

The package exports:

- ChatService
- embedding and memory services
- planner and RAG helpers
- provider wrappers for OpenAI, Groq, Pinecone, and LangGraph

## Folder structure

```text
src/
  chat/
  embeddings/
  memory/
  planner/
  prompts/
  providers/
  rag/
  schemas/
  utils/
```

## Dependencies

This package depends on LangChain, LangGraph, Pinecone, OpenAI, and Groq SDKs. The agent package consumes it for AI-backed orchestration.

## How it interacts with the rest of the system

The agents package calls into the AI package to get structured completions. The server layer consumes the agents package, so the AI package is effectively the engine behind the onboarding experience.
