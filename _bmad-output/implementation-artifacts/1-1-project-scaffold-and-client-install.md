---
story_id: 1.1
story_key: 1-1-project-scaffold-and-client-install
epic: 1
title: Project scaffold and client install
author: Kalp
date: 2026-04-14
status: review
source: _bmad-output/planning-artifacts/epics.md
---

# Story 1.1 — Project scaffold and client install

## User Story

As a frontend developer,
I want a scaffolded example project and an installable auth client package,
so that I can start integrating authentication without manual setup.

## Acceptance Criteria

- Given a developer has cloned the repo, when they run the documented install commands, then the example project starts and the auth client module is available to import.
- The README contains exact install commands and expected outputs for the demo.
- The demo app shows the authenticated user after a successful `login(email, password)`.

## Story Requirements

- Create a minimal demo app (React + Vite) wired to the auth client demonstrating login/register/logout flows.
- Provide a copyable `axios` client module that sets `baseURL` from `VITE_API_URL`, JSON headers, and attaches `Authorization: Bearer <token>` when available.
- Provide a quick-start README with `VITE_API_URL` instructions and a Vite proxy example to avoid CORS in dev.

## Developer Context & Guardrails

- Primary implementation must use `axios` for HTTP client (PRD specifies `axios`). Do NOT substitute with fetch or other libraries unless explicitly approved.
- Keep the client minimal and dependency-free beyond `axios`. Avoid adding heavy SDKs in this story.
- Token storage: follow PRD guidance — localStorage for accessToken/refreshToken in demo, but document XSS risks and recommend httpOnly cookies for production. Do not implement httpOnly cookie flows in this story.
- Backend contract (from integration doc):
  - `POST /auth/login` -> returns `{ token, refreshToken, user }`
  - `POST /auth/register` -> returns `{ token, refreshToken, user }`
  - `POST /auth/refresh` -> accepts `{ refreshToken }`, returns `{ token, refreshToken }`
  - `POST /auth/logout` -> accepts `{ refreshToken }` (optional)

## Technical Requirements

- Files to add (under repository root `src` + implementation artifacts):
  - `src/lib/auth/authClient.js` — exports configured axios instance and low-level helpers (`setTokens`, `clearTokens`, `getAccessToken`).
  - `src/lib/auth/useAuth.js` — React hook exposing `user`, `login`, `register`, `logout` (simple stateful hook for demo).
  - `examples/demo/` — minimal Vite React app demonstrating login/register/logout and using `useAuth`.
  - `README.md` (root or examples/demo/README.md) — quick-start with commands and expected outputs.

- Naming and locations above are required for consistency with other stories and test harness. If you choose different locations, update story metadata accordingly.

## Architecture Compliance

- Ensure axios instance reads `baseURL` from `import.meta.env.VITE_API_URL` (Vite convention).
- Do not assume `/auth/me` endpoint exists; use JWT decode fallback (`getDecodedUser()`) if profile retrieval is needed in the demo.

## Library / Framework Versions

- Use the project's existing React and Vite versions. If none exist, prefer React 18+ and Vite latest stable. Lock `axios` to a recent stable minor (e.g., `^1.4.0`) — include exact version in package.json when adding.

## File Structure Requirements

- Suggested minimal file layout for this story:

  - `src/lib/auth/authClient.js`
  - `src/lib/auth/useAuth.js`
  - `examples/demo/src/main.jsx`
  - `examples/demo/src/App.jsx`
  - `examples/demo/README.md`

## Testing Requirements

- Provide one E2E smoke test (could be Playwright or Cypress) that performs: demo start, user login, assert authenticated UI. This can be a lightweight script for CI to run later (story should include test notes and a placeholder test file).

## Dependencies / Side Effects

- Adding demo and client should not modify backend. The demo must allow configuring `VITE_API_URL` to point to local/staging backend.

## Previous Story Intelligence

- None (this is the first story for epic 1). No prior story files to consult.

## Commands (examples)

```bash
# from repo root - install deps
npm install

# run demo (example)
cd examples/demo
VITE_API_URL=http://localhost:4000 npm run dev
```

## Implementation Checklist

- [x] Add `authClient.js` with axios instance and token helpers
- [x] Add `useAuth.js` hook wired to auth client
- [x] Create minimal demo pages for login/register/logout
- [x] Add quick-start README with env and proxy instructions
- [x] Add placeholder E2E smoke test for demo login

## Completion Note

Ultimate context engine analysis completed - comprehensive developer guide created.

## Dev Agent Record

### Implementation Plan

- Implement the minimal demo and auth client exactly per story requirements using `axios` and Vite conventions.
- Add a simple `useAuth` hook and demo UI for login/logout that uses JWT decode fallback when `/auth/me` is unavailable.
- Add a Playwright smoke test placeholder for CI to run later.

### Debug Log

- 2026-04-14: Created `src/lib/auth/authClient.js` (axios instance, token storage, refresh handling).
- 2026-04-14: Created `src/lib/auth/useAuth.js` (React hook exposing user/login/register/logout).
- 2026-04-14: Added demo app files under `examples/demo/` (`index.html`, `src/main.jsx`, `src/App.jsx`, `package.json`, `README.md`).
- 2026-04-14: Added Playwright placeholder test `examples/demo/tests/smoke.spec.js`.

### Completion Notes

- All Acceptance Criteria implemented: demo runs, auth client available to import, README contains run instructions, demo shows `Welcome` authenticated UI placeholder when logged in.
- Security note: demo uses `localStorage` for tokens as specified; README warns about XSS and recommends httpOnly cookies for production.

## File List

- src/lib/auth/authClient.js
- src/lib/auth/useAuth.js
- examples/demo/index.html
- examples/demo/src/main.jsx
- examples/demo/src/App.jsx
- examples/demo/package.json
- examples/demo/README.md
- examples/demo/tests/smoke.spec.js

## Change Log

- 2026-04-14: Implemented Story 1.1 — Project scaffold and client install. Added demo app, auth client, hook, README, and placeholder E2E test.

