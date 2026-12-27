# Requirements completion register — ai-legends

| Field | Value |
|---|---|
| Repository | [Souravsuvro/ai-legends](https://github.com/Souravsuvro/ai-legends) |
| Default branch | `main` |
| Visibility | public |
| Primary language | TypeScript |
| Last push seen | 2026-12-27 |
| Audit date | 2026-12-27 |
| Auditor | Requirements pass under the github-ops rules. Tree, README, and open PRs. Not a runtime test. |
| Source of truth | This file for scope. Existing non-boilerplate `AGENTS.md` / `CLAUDE.md` / `PLANNING.md` still win on contributor mechanics. |

## Purpose

Multi-agent platform of legendary AI personas: typed tools, structured outputs, memory hooks, orchestration, observability. v0.2 is a real Next.js app, not a slide deck.

- **Live:** https://ai-legends.vercel.app
- **Host:** Vercel. Next.js 15, AI SDK, TypeScript.
- **Stack evidence:** Next.js App Router, Zod tools, in-memory MemoryStore (Postgres/Redis not wired).

## How a human or an agent must use this file

1. Do not start work that has no requirement ID below.
2. If the task is missing, add a requirement with status `NOT_STARTED` in the same PR, before the code.
3. Do not move a requirement to `DONE` without evidence (path, test command, or URL).
4. Status values: `DONE`, `PARTIAL`, `NOT_STARTED`, `FROZEN`, `OUT_OF_SCOPE`, `OPEN`, `UNVERIFIED`.
5. `OPEN` means an existing branch or pull request already tracks it. Do not start a second solution.
6. Do not merge to the default branch unless the owner explicitly says to merge.
7. Bot branches are not product branches: `dependabot/*`, `imgbot`, `gh-pages`. Never commit product work onto them.

## Branches at audit time

Human or long-lived branches (this register is committed here):

- `main` **(default)**

Bot or publish branches (left untouched on purpose):

- `dependabot/npm_and_yarn/npm_and_yarn-53b0e45385`

## Open pull requests (do not merge from a docs pass)

- #1 Bump the npm_and_yarn group across 1 directory with 2 updates (`dependabot/npm_and_yarn/npm_and_yarn-53b0e45385` → `main`)

## Register

### REQ-AL-001 — v0.2 capability ceiling

- **Status:** `DONE`
- **Priority:** P0
- **Statement:** The shipped slice shall be exactly the v0.2 table: tool calling with Zod, an in-memory MemoryStore, router plus council orchestration, run-event observability, and character creation at `/create` and `POST /api/legends`.
- **Rationale:** The README already marks these done. New subsystems (billing, voice, multi-tenant SaaS) are not in this tree.
- **Acceptance:**
  - [x] `lib/agents`, `lib/tools`, `lib/memory/store.ts`, `lib/observability`, `app/api/chat`, `app/create` are the documented layout
  - [x] README v0.2 table marks those five features done
- **Evidence:** README.md v0.2 Features and Architecture.
- **Stop rule:** Do not add Stripe, voice pipelines, or a tenant model in this repo unless a new requirement is accepted. Listener Pro / Creator Pro belong to a future requirement, not a drive-by.

### REQ-AL-002 — Memory is not production persistence

- **Status:** `PARTIAL`
- **Priority:** P0
- **Statement:** Memory shall keep the `MemoryStore` interface. The current implementation is in-memory. Postgres or Redis is allowed only behind that interface, with a migration and tests.
- **Rationale:** The README says 'Postgres/Redis ready' — that means the interface, not a live database.
- **Acceptance:**
  - [x] Interface plus in-memory implementation documented
  - [ ] No hosted database is referenced in the tree root
- **Evidence:** README architecture: `lib/memory/store.ts`.
- **Stop rule:** Do not claim persistent memory is live. Do not paste a connection string into the repo.

### REQ-AL-003 — Provider keys

- **Status:** `DONE`
- **Priority:** P0
- **Statement:** Model calls shall use server environment variables (`OPENAI_API_KEY` or `ANTHROPIC_API_KEY` per README). Keys never ship to the client or to git.
- **Rationale:** This app spends provider quota.
- **Acceptance:**
  - [x] `.env.example` exists
  - [x] README quick start names those keys
- **Evidence:** README Quick Start; `.env.example`.
- **Stop rule:** Do not hard-code a model vendor into client components. Do not swap the whole stack to a different framework.

### REQ-AL-004 — Dependabot PR is not a feature

- **Status:** `OPEN`
- **Priority:** P2
- **Statement:** PR #1 (npm group bump) shall be reviewed as a dependency update only. It is not permission to refactor agents.
- **Rationale:** github-ops: failing or unreviewed dependency bumps do not merge themselves.
- **Acceptance:**
  - [x] PR #1 is open against `main`
- **Evidence:** https://github.com/Souravsuvro/ai-legends/pull/1
- **Stop rule:** Do not mix product changes into the dependabot branch.

### REQ-AL-005 — Tools stay stubs until specified

- **Status:** `DONE`
- **Priority:** P1
- **Statement:** `knowledgeLookup`, `calculate`, and `eraContext` shall remain the documented tools. RAG is a stub, not a vector database.
- **Rationale:** The README calls RAG a stub. Building pgvector here would be a new product.
- **Acceptance:**
  - [x] README Tools section names the three tools and the RAG stub
- **Evidence:** README.md ## Tools (v0.2).
- **Stop rule:** Do not add a vector store, web crawler, or browser tool without a requirement.

## Toolchain — what is allowed to touch this repository

These tools are connected to the owner. They are not all in scope here.

| Tool | Rule for this repo |
|---|---|
| GitHub (`github-ops`) | Source of truth. Read this register before editing. Do not merge to the default branch, force-push, delete branches, or close issues without an explicit instruction. |
| Python PEP 8 reviewer | Does not apply. Do not reformat this repo with PEP 8 or Black. |
| Vercel | In use (`vercel.json` or a known production URL). Do not add a second host. |
| Netlify | Not evidenced. Do not add Netlify beside an existing host. |
| Figma | Design reference only if a file URL is already in the repo. Do not redesign the UI from a blank file. |
| HyperFrames by HeyGen | Video only if a requirement ID in this register asks for video. |
| Metricool, Canva, Gamma | Marketing side-tools. Do not import their exports as application source, and do not put client tokens in git. |
| Whop | Not a payment rail unless a requirement names Whop. |
| ClickUp, Excalidraw, Google Drive | Notes, diagrams, and assets. They do not override this register. Do not dump Drive folders into the repo. |
| Wix | Only if this register or `wix.config.json` / `wix-blocks/` says this is a Wix app. |

If a tool is not named by a requirement, leave it alone.

## Verification note

This audit did not install dependencies, run test suites, or click through production. `DONE` means the repository already documents or contains the artifact. `PARTIAL` means the contract is written and the behavior was not re-executed. Re-check before telling a client the feature is finished.
