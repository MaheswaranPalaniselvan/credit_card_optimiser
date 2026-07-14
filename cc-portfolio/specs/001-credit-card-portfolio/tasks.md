# Tasks: Credit Card Portfolio Manager

**Input**: Design documents from `specs/001-credit-card-portfolio/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/ui-contract.md

**Tests**: Pure client-side browser testing and manual scenario validation defined in `quickstart.md`.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create project base directory structure and files `index.html`, `styles.css`, and `app.js`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core layout skeleton and styling variables

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T002 Configure base HTML document and CSS variables in `index.html` and `styles.css`
- [ ] T003 Implement helper utility functions for DOM query selectors and event handlers in `app.js`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Portfolio Management Dashboard (Priority: P1) 🎯 MVP

**Goal**: Dashboard UI and basic card list with add/delete logic

**Independent Test**: Verify card additions and deletions dynamically in the browser, showing correct limit sums.

### Implementation for User Story 1

- [ ] T004 [US1] Build card form markup (name, limit, network, theme select controls) in `index.html`
- [ ] T005 [US1] Implement card addition validation logic and card state array modifications in `app.js`
- [ ] T006 [US1] Create dynamic DOM insertion function to render card items inside `#portfolio-list` in `app.js`
- [ ] T007 [US1] Implement total limit summation and update display container `#total-limit-display` in `app.js`
- [ ] T008 [US1] Add click handlers and state filter logic to remove card elements when delete button is pressed in `app.js`

**Checkpoint**: User Story 1 is functional as a basic non-persisted dashboard.

---

## Phase 4: User Story 2 - Local Persistence (Priority: P2)

**Goal**: Load and save card state across browser page refreshes

**Independent Test**: Add credit cards, refresh the browser page, and verify the cards load from localStorage.

### Implementation for User Story 2

- [ ] T009 [US2] Implement state serialization and saving function to update `cc_portfolio_cards` JSON string in `app.js`
- [ ] T010 [US2] Create deserialization load method to read from `localStorage` on page initialize event in `app.js`

**Checkpoint**: User Stories 1 and 2 are fully integrated and persistent.

---

## Phase 5: User Story 3 - Visual Portfolio Representation (Priority: P3)

**Goal**: Premium credit card styling and fluid transition animations

**Independent Test**: Render realistic card shapes, gradients, and subtle click/hover animations in browser.

### Implementation for User Story 3

- [ ] T011 [P] [US3] Define theme gradient rules and CSS variables for sapphire, gold, emerald, ruby, charcoal in `styles.css`
- [ ] T012 [P] [US3] Style the credit card layouts (header, chip, name, limit label) and delete buttons in `styles.css`
- [ ] T013 [US3] Add 3D-effect hover styles and card adding/deleting slide/fade transitions in `styles.css`

**Checkpoint**: Portfolio is styled to premium standards.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Responsive layouts and quickstart verification

- [ ] T014 Perform final audit against UX responsiveness (mobile/desktop scaling) in `styles.css`
- [ ] T015 Run full manual validation scenarios defined in `specs/001-credit-card-portfolio/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Can start immediately.
- **Foundational (Phase 2)**: Depends on Setup (Phase 1).
- **User Story 1 (Phase 3)**: Depends on Foundation (Phase 2).
- **User Story 2 (Phase 4)**: Depends on User Story 1 (Phase 3).
- **User Story 3 (Phase 5)**: Depends on Foundation (Phase 2).
- **Polish (Phase 6)**: Depends on completion of all stories.

### Parallel Opportunities

- T011 and T012 can run in parallel (styling custom card templates and themes).
