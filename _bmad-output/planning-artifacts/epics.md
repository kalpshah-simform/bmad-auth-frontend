---
stepsCompleted:
  - step-01-validate-prerequisites
  - step-02-design-epics
  - step-03-create-stories
inputDocuments:
  - path: _bmad-output/planning-artifacts/prd.md
    title: Product Requirements Document
  - path: _bmad-output/planning-artifacts/architecture.md
    title: Architecture Decision Document
  - path: FRONTEND-INTEGRATION.md
    title: Frontend integration guide — React + Vite
---

# bmad-auth-frontend - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for bmad-auth-frontend, decomposing the requirements from the PRD, Architecture, and integration guide into implementable stories.

## Requirements Inventory

### Functional Requirements

FR1: Provide a copyable `axios` client configured with a base URL and JSON headers, and a request interceptor that attaches `Authorization: Bearer <token>` when available.

FR2: Expose `login(email, password)` that calls `POST /auth/login`, stores `token` and `refreshToken`, and returns `{ token, refreshToken, user }`.

FR3: Expose `register(email, password, name)` that calls `POST /auth/register`, stores tokens, and returns `{ token, refreshToken, user }`.

FR4: Expose `logout()` that attempts `POST /auth/logout` with `refreshToken` (if available) and clears stored tokens locally.

FR5: Expose `refresh()` and implement a refresh flow that calls `POST /auth/refresh` with `refreshToken` and updates stored tokens.

FR6: Implement automatic token refresh on 401 responses using an interceptor with subscriber queueing to avoid duplicate refresh attempts and to replay original requests.

FR7: Provide `getDecodedUser()` utility that decodes the JWT to extract user claims when `/auth/me` is not available.

FR8: Provide a `useAuth` React hook that exposes `user`, `login`, `register`, and `logout` and keeps UI state in sync with stored tokens.

FR9: Provide developer ergonomics including a Vite dev proxy example to avoid CORS and a `.env` configuration example (`VITE_API_URL`).

FR10: Provide a README quick-start showing an end-to-end integration path (install, configure, run demo) enabling integration within ~30 minutes.

### NonFunctional Requirements

NFR1: Security — Provide guidance and mitigations for secure handling of access and refresh tokens (localStorage risks, recommendation for httpOnly cookies when applicable) and general XSS/CSRF considerations.

NFR2: Reliability — Refresh rotation handling must be robust under concurrent requests and avoid race conditions (subscriber queueing semantics required).

NFR3: Testability — Critical auth flows (login, refresh rotation, logout, 401 handling) must have end-to-end tests runnable in CI.

NFR4: Performance — Interceptor and refresh logic should impose minimal runtime overhead on normal request latency.

NFR5: Compatibility — The solution must work with React + Vite; examples should be easy to adapt to Next.js or other frameworks later.

NFR6: Observability — Provide telemetry hooks or guidance to measure refresh success rate and auth failures in staging/production.

### Additional Requirements (from Architecture)

- Backend dependency: Implementation depends on `/auth` endpoints (`/login`, `/register`, `/refresh`, `/logout`) and their refresh-token semantics. The absence of `/auth/me` is a noted constraint and should be handled by JWT decoding or backend addition.
- Testing infrastructure: A staging backend or test harness capable of exercising refresh rotation and failure scenarios is required for E2E tests.
- CI pipeline: Configure CI jobs to run auth E2E tests and static dependency/security scans before merging.
- Optional: provide an `auth/me` server example and an alternate client path when backend supports server-side profile retrieval.

### UX Design Requirements

No dedicated UX design document was found; UI requirements derive from the integration guide and the `useAuth` example. If a UX spec exists, provide its path to include explicit UI requirements.

### FR Coverage Map

FR1: Epic 1 - Developer Onboarding & Integration — provide client instance and interceptor for Authorization header
FR2: Epic 1 - Developer Onboarding & Integration — login API and token storage behavior
FR3: Epic 1 - Developer Onboarding & Integration — register API and token storage behavior
FR4: Epic 1 - Developer Onboarding & Integration — logout flow and token clearing
FR5: Epic 2 - Session Management & Refresh Reliability — refresh endpoint usage and token rotation
FR6: Epic 2 - Session Management & Refresh Reliability — automatic refresh on 401 with subscriber queueing
FR7: Epic 2 - Session Management & Refresh Reliability — JWT decoding fallback for user info when `/auth/me` missing
FR8: Epic 1 - Developer Onboarding & Integration — `useAuth` hook exposing user/login/register/logout
FR9: Epic 1 - Developer Onboarding & Integration — Vite dev proxy and `.env` example for dev ergonomics
FR10: Epic 1 - Developer Onboarding & Integration — README quick-start and demo enabling fast integration

## Epic List

### Epic 1: Developer Onboarding & Integration
Enable frontend teams to integrate authentication quickly and reliably into React+Vite apps.
**User outcome:** Developers can install the client, configure `VITE_API_URL`, and have a working authenticated request within 30 minutes.
**FRs covered:** FR1, FR2, FR3, FR4, FR8, FR9, FR10
**Implementation notes:** Copyable `axios` client, `useAuth` hook, quick-start README, Vite proxy example, minimal demo app.

### Epic 2: Session Management & Refresh Reliability
Deliver a correct, race-free token lifecycle implementation that safely handles concurrent requests and refresh rotation.
**User outcome:** Applications handle token expiry and refresh without duplicating refresh calls or losing requests.
**FRs covered:** FR5, FR6, FR7
**Implementation notes:** Subscriber queueing pattern, deterministic token store updates, tests for race/failure scenarios.

### Epic 3: Security & Developer Guidance
Provide clear security guidance and patterns so teams adopt safe token storage and mitigate XSS/CSRF risks.
**User outcome:** Teams understand tradeoffs and have recommended configurations for production (httpOnly cookies where appropriate), and clear mitigations for localStorage use.
**FRs/NFRs covered:** NFR1, NFR6, additional requirement: absence of `/auth/me` handling
**Implementation notes:** Security section in README, optional server-side example, documented mitigations and telemetry hooks.

### Epic 4: Testing, CI & Observability
Ensure auth flows are tested, verifiable in CI, and observable in staging/production.
**User outcome:** Teams can validate auth correctness via CI E2E tests and monitor refresh success rates and auth failures.
**FRs/NFRs covered:** NFR3, NFR4 (performance), testing infra and CI pipeline additional requirements
**Implementation notes:** E2E test suite, staging harness capable of exercising refresh rotations, CI jobs to run tests and dependency scans, telemetry guidance.

---

### Epic 1: Developer Onboarding & Integration - Stories

#### Story 1.1: Project scaffold and client install
As a frontend developer,
I want a scaffolded example project and an installable auth client package,
So that I can start integrating authentication without manual setup.

**Acceptance Criteria:**

**Given** a developer has cloned the repo,
**When** they run the documented install commands,
**Then** the example project starts and the auth client module is available to import.

**And** the README contains exact install commands and expected outputs.

#### Story 1.2: Configure API base URL and environment
As a frontend developer,
I want a clear `.env` configuration and Vite proxy example,
So that I can run the demo locally without CORS issues.

**Acceptance Criteria:**

**Given** a developer follows the README quick-start,
**When** they set `VITE_API_URL` and start the dev server,
**Then** demo requests to `/auth` proxy to the backend without CORS errors.

#### Story 1.3: Implement login flow and demo UI
As a developer integrating the client,
I want a working login UI wired to `login(email,password)` and the demo app,
So that I can verify authentication end-to-end.

**Acceptance Criteria:**

**Given** the backend is reachable,
**When** a valid user submits login credentials in the demo UI,
**Then** the client stores `token` and `refreshToken`, and the demo shows the authenticated user.

#### Story 1.4: Implement register and logout flows
As a developer,
I want register and logout example flows in the demo app,
So that I can validate account creation and proper token clearing.

**Acceptance Criteria:**

**Given** a developer uses the demo register form,
**When** they register with valid details,
**Then** the client stores tokens and shows the authenticated user.

**Given** an authenticated demo session,
**When** the user triggers logout,
**Then** the client clears stored tokens and demo returns to unauthenticated state.

#### Story 1.5: Documentation quick-start and examples
As a developer,
I want a concise quick-start README and code examples,
So that I can complete integration within 30 minutes.

**Acceptance Criteria:**

**Given** the README quick-start,
**When** a developer follows its steps,
**Then** they reach a working authenticated demo within 30 minutes (procedural checklist present).


### Epic 2: Session Management & Refresh Reliability - Stories

#### Story 2.1: Refresh token flow implementation
As a developer,
I want the client to call `POST /auth/refresh` and update stored tokens,
So that access tokens are rotated and sessions remain valid.

**Acceptance Criteria:**

**Given** a valid `refreshToken` is stored,
**When** the refresh endpoint is called,
**Then** the client updates `token` and `refreshToken` atomically and persists them.

#### Story 2.2: Interceptor queueing and 401 retry behavior
As a developer,
I want the axios interceptor to queue requests during a token refresh and replay them after success,
So that concurrent 401s do not trigger multiple refresh requests and no requests fail silently.

**Acceptance Criteria:**

**Given** multiple concurrent requests receive 401,
**When** a refresh is underway,
**Then** only one refresh request is made and other requests wait and replay with the new token.

**And** if refresh fails, queued requests receive a consistent failure and tokens are cleared.

#### Story 2.3: JWT decoding fallback and user extraction
As a developer,
I want `getDecodedUser()` to decode JWTs safely and return user claims,
So that the client can show user info when `/auth/me` is not available.

**Acceptance Criteria:**

**Given** a valid JWT access token is stored,
**When** `getDecodedUser()` is called,
**Then** it returns the decoded payload or `null` on invalid tokens without throwing.

#### Story 2.4: E2E tests for refresh race and failure scenarios
As a QA engineer,
I want E2E tests that exercise concurrent 401 and refresh flows,
So that we validate refresh reliability under race conditions.

**Acceptance Criteria:**

**Given** the staging harness can simulate concurrent requests,
**When** tests run the refresh race scenarios,
**Then** they assert a single refresh call occurred and subsequent requests succeeded or failed deterministically per scenario.


### Epic 3: Security & Developer Guidance - Stories

#### Story 3.1: Security guidance and storage strategy docs
As a security-conscious developer,
I want clear documentation on token storage tradeoffs and recommended patterns,
So that teams can choose secure deployment patterns (e.g., httpOnly cookies) for production.

**Acceptance Criteria:**

**Given** the security section in README,
**When** a developer reads it,
**Then** they can identify recommended storage options, XSS mitigations, and when to use httpOnly cookies.

#### Story 3.2: Client-side mitigations and CSP recommendations
As a frontend engineer,
I want the client to include recommended mitigations (sanitization guidance, CSP snippets),
So that integrating teams have actionable steps to reduce XSS risk.

**Acceptance Criteria:**

**Given** the documentation and sample CSP,
**When** a team applies the recommendations,
**Then** basic XSS vectors are mitigated and recommendations are clear to implement.

#### Story 3.3: Optional `auth/me` server example
As an integrator,
I want a minimal `auth/me` server example and client path,
So that teams can use server-side profile retrieval when available.

**Acceptance Criteria:**

**Given** the optional server example in the repo,
**When** run locally,
**Then** it returns the current user from validated JWT and client demonstrates switching to `/auth/me` usage.


### Epic 4: Testing, CI & Observability - Stories

#### Story 4.1: E2E test harness and staging setup
As an SRE/QA,
I want a staging harness and test scripts to run auth scenarios,
So that CI can run realistic tests against refresh rotation and error cases.

**Acceptance Criteria:**

**Given** a staging harness configuration,
**When** CI executes E2E tests,
**Then** tests can simulate token expiry, refresh rotation, and assert expected outcomes.

#### Story 4.2: CI jobs for E2E and dependency scans
As a release engineer,
I want CI jobs that run auth E2E tests and vulnerability/dependency scans,
So that merges are gated on passing auth flows and healthy dependencies.

**Acceptance Criteria:**

**Given** the CI pipeline configured,
**When** a PR is opened,
**Then** the pipeline runs E2E tests and dependency scans and reports results to the PR.

#### Story 4.3: Telemetry hooks for refresh success metrics
As a product owner,
I want telemetry hooks or guidance to measure refresh success rate,
So that we can monitor reliability and catch regressions early.

**Acceptance Criteria:**

**Given** telemetry hooks are present in the client,
**When** staging traffic runs,
**Then** metrics show refresh success rate and failures and can be exported to a monitoring system.

---

Extracted Requirements Summary:

- Functional Requirements found: 10
- Non-Functional Requirements found: 6
- Additional Architecture requirements found: 4
- UX Design requirements: 0 (none provided)

Please review the extracted requirements above. Do these accurately represent what needs to be built? If yes, reply `C` to confirm and continue to epic design. If you want edits or additions, reply with the changes or file paths to include.
