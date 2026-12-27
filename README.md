# AI Legends

**Production-ready multi-agent platform of legendary AI personas.**  
Built for 2026–2030 standards: typed agents, tool calling, structured outputs, persistent memory hooks, orchestration, and observability.

[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org)
[![Vercel AI SDK](https://img.shields.io/badge/AI_SDK-4.x-blue)](https://sdk.vercel.ai)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue)](https://www.typescriptlang.org)

## v0.2 Features

| Feature | Status | Notes |
|---------|--------|-------|
| Tool calling + structured outputs | ✅ | Zod tools, `maxSteps`, per-legend active tools |
| Persistent memory | ✅ | `MemoryStore` interface + in-memory impl; Postgres/Redis ready |
| Multi-agent orchestration | ✅ | Router + council mode heuristics |
| Observability hooks | ✅ | Structured run events, duration, token meta |
| Character creation UI | ✅ | `/create` form + `/api/legends` |

## Quick Start

```bash
git clone https://github.com/Souravsuvro/ai-legends.git
cd ai-legends
npm install
cp .env.example .env.local
# Add OPENAI_API_KEY or ANTHROPIC_API_KEY
npm run dev
```

- Chat: http://localhost:3000  
- Create legend: http://localhost:3000/create  

## Architecture (v0.2)

```
lib/
  agents/legends.ts      # Persona registry
  agents/orchestrator.ts # Route / council planning
  tools/index.ts         # Shared Zod tools
  memory/store.ts        # MemoryStore interface + in-memory
  observability/logger.ts
  ai/provider.ts
app/
  api/chat/route.ts      # Streaming + tools + memory hooks
  api/memory/route.ts
  api/legends/route.ts
  create/page.tsx        # Character creation UI
```

## Tools (v0.2)

- `knowledgeLookup` — grounding / RAG stub  
- `calculate` — pure helper stub  
- `eraContext` — historical context stub  

Replace stubs with real RAG, mathjs, and timeline services before production traffic.

## Memory

```ts
interface MemoryStore {
  getThread(id): Promise<Thread | null>
  createThread(legendId, title?): Promise<Thread>
  appendMessage(threadId, message): Promise<MessageRecord>
  listThreads(limit?): Promise<Thread[]>
  deleteThread(id): Promise<void>
}
```

Default: in-memory. Production: implement with Neon/Postgres + Drizzle/Prisma or Redis.

## Orchestration

- `single` — one legend (default)  
- `route` — keyword / classifier handoff  
- `council` — primary + secondary legends (synthesis path next)

## Observability

`logEvent({ type, legendId, threadId, durationMs, meta })`  
Buffer + console in dev. Set `AI_LEGENDS_OTEL=1` for future OpenTelemetry export.

## Roadmap

- [ ] Real RAG + vector memory  
- [ ] Postgres checkpointer / durable threads  
- [ ] Human-in-the-loop tool approval  
- [ ] Council synthesizer agent  
- [ ] LangSmith / Vercel AI Gateway tracing  
- [ ] Custom legend selector in chat UI  
- [ ] Voice + image generation for legends  

## License

MIT

**Maintainer**: Sourav Sarker Suvra  
**Repo**: https://github.com/Souravsuvro/ai-legends
