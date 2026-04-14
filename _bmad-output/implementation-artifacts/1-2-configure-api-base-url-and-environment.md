---
story_id: 1.2
story_key: 1-2-configure-api-base-url-and-environment
epic: 1
title: Configure API base URL and environment
author: Kalp
date: 2026-04-14
status: ready-for-dev
source: _bmad-output/planning-artifacts/epics.md
---

# Story 1.2 — Configure API base URL and environment

## User Story

As a frontend developer,
I want a clear `.env` configuration and Vite proxy example,
so that I can run the demo locally without CORS issues and configure the API endpoint easily.

## Acceptance Criteria

- The project includes an `.env.example` showing `VITE_API_URL` and any other relevant env vars.
- The demo README documents how to set `VITE_API_URL` and start the dev server with a Vite proxy to avoid CORS.
- A working `vite.config.js` (or instructions) for proxying `/auth` requests to a backend host is provided in the demo or README.
- Environment values are read using `import.meta.env.VITE_API_URL` in `authClient.js`.

## Story Requirements

- Add `.env.example` to the `examples/demo/` folder with `VITE_API_URL` placeholder.
- Add a `vite.config.js` snippet (or full file) in `examples/demo/` demonstrating a dev proxy configuration mapping `/auth` to `http://localhost:4000` (configurable).
- Update `src/lib/auth/authClient.js` (already uses `import.meta.env.VITE_API_URL`) and add a short note in README about env usage and recommended values for local/staging/production.

## Developer Context & Guardrails

- Use Vite conventions: `import.meta.env.VITE_*` only — do not read from `process.env` in demo code.
- The proxy is for dev only; document that production should use correct backend host or environment-specific configurations.
- Keep examples minimal and copyable; prefer a single `vite.config.js` snippet in `examples/demo/` rather than modifying top-level configs.

## Technical Requirements

- Files to add/update:
  - `examples/demo/.env.example` — contains `VITE_API_URL=` placeholder
  - `examples/demo/vite.config.js` — demo Vite config with `server.proxy` mapping `/auth` to the backend
  - `examples/demo/README.md` — update with `VITE_API_URL` usage and example commands

## Testing Requirements

- Verify the demo when run with `VITE_API_URL=http://localhost:4000` proxies `/auth` requests through Vite dev server and no browser CORS errors occur (manual verification instructions in README).

## Implementation Checklist

- [ ] Add `examples/demo/.env.example` with `VITE_API_URL` placeholder
- [ ] Add `examples/demo/vite.config.js` with proxy config
- [ ] Update `examples/demo/README.md` with env and proxy instructions
- [ ] Verify `authClient.js` reads `import.meta.env.VITE_API_URL` (code already compliant)

## Completion Note

This story prepares the demo environment for local developer use and ensures reproducible instructions for onboarding.
