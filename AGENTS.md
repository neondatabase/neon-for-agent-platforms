# AGENTS.md

Guidance for AI coding agents working in this repository.

For the Agent Skills specification and general skill-authoring patterns, see [neondatabase/agent-skills](https://github.com/neondatabase/agent-skills) (`AGENTS.md`).

## Repository Overview

Sample code and a companion Agent Skill for the [Neon AI Agent Program](https://neon.com/docs/introduction/agent-plan) — targeting platforms that provision and operate Lakebase Postgres, Object Storage, Functions, Managed Better Auth, and/or AI Gateway access for their users (agent platforms, codegen tools, multi-tenant SaaS).

| Path | Purpose |
| --- | --- |
| `skills/neon-postgres-agent-platforms/` | Companion agent skill (`SKILL.md`, references) |
| `skills/neon-postgres-agent-platforms/scripts/` | Runnable `@neon/sdk` TypeScript samples (separate `package.json`) |

For a single app, start with the [core Neon skills](https://github.com/neondatabase/agent-skills): `neon` for setup and service selection, `neon-postgres` for connections, drivers and ORMs, and the service-specific skills for Auth, Object Storage, Functions, AI Gateway and Realtime.

## Validation

Before opening a PR, run the same checks as CI:

```bash
npm ci --ignore-scripts
npm run validate:ci
```

For changes to the samples, run `npm ci --ignore-scripts` and `npm test` in `skills/neon-postgres-agent-platforms/scripts/`. The test builds the samples and runs without credentials. See [restore verification](skills/neon-postgres-agent-platforms/references/CHECKPOINT_ORCHESTRATION_PATTERN.md#verify-the-samples) for the disposable project workflow.

To validate a single skill directly:

```bash
skills-ref validate skills/neon-postgres-agent-platforms
```

## CI/CD

Neon maintains **three** agent-skill repositories with a shared, hardened CI pipeline. Keep them aligned when you change CI/CD in any of them.

| Repo | GitHub | What CI validates |
| --- | --- | --- |
| **agent-skills** | [neondatabase/agent-skills](https://github.com/neondatabase/agent-skills) | Every skill under `skills/` via `skills-ref`, its reference graph, and external HTTP(S) links, plus plugin manifests and vendored copies |
| **neon-for-agent-platforms** (this repo) | [neondatabase/neon-for-agent-platforms](https://github.com/neondatabase/neon-for-agent-platforms) | Every skill under `skills/` via `skills-ref`, its reference graph, and external HTTP(S) links |
| **postgres-skills** | [neondatabase/postgres-skills](https://github.com/neondatabase/postgres-skills) | Every skill under `skills/` via `skills-ref`, its reference graph, and external HTTP(S) links |

Shared pipeline shape (all three repos):

- Workflows: `.github/workflows/validate.yml` (job name **Validate**) and `.github/workflows/check-links.yml` (job name **Check external links**, daily schedule + PR/main push; zero-dependency `scripts/check-skill-links.mjs`)
- Install: `npm ci --ignore-scripts` from `package-lock.json`
- Entry points: `npm run validate:ci` and `npm run validate:links`
- Supply chain: SHA-pinned GitHub Actions, exact-pinned npm dependencies (`save-exact=true` in `.npmrc`, no ranges and no unpinned `npx`), `package-lock.json` resolving from `registry.npmjs.org`, `harden-runner` egress audit, Dependabot for `github-actions` + `npm`

**Repo-specific:** this repo has no `plugins/`, so `validate:ci` covers skills and references only. The `agent-skills` repo additionally validates Cursor/Claude plugin manifests (`validate:plugins`) and filters on `plugins/**` — that's an intentional difference to preserve, not drift to "fix".

**When you change CI/CD here** — workflow triggers, install hardening, `skills-ref` pinning, Dependabot config, or shared validate/link-check scripts — **apply the same change to [neondatabase/agent-skills](https://github.com/neondatabase/agent-skills) and [neondatabase/postgres-skills](https://github.com/neondatabase/postgres-skills)**, preserving each repo's intentional differences (that repo keeps its plugin validation and `plugins/**` path filter).
