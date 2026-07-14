<!--
SYNC IMPACT REPORT:
- Version change: None -> 1.0.0
- List of modified principles:
  - [PRINCIPLE_1_NAME] -> I. Code Quality
  - [PRINCIPLE_2_NAME] -> II. Testing Standards
  - [PRINCIPLE_3_NAME] -> III. User Experience Consistency
  - [PRINCIPLE_4_NAME] -> IV. Performance Requirements
  - [PRINCIPLE_5_NAME] -> V. Simplicity & Observability
- Added sections:
  - Technology Stack & Compatibility (Section 2)
  - Development Workflow & Quality Gates (Section 3)
- Removed sections: None
- Templates requiring updates (✅ updated / ⚠ pending):
  - `.specify/templates/plan-template.md` (✅ updated/aligned)
  - `.specify/templates/spec-template.md` (✅ updated/aligned)
  - `.specify/templates/tasks-template.md` (✅ updated/aligned)
- Follow-up TODOs: None (all placeholders filled)
-->

# cc-portfolio Constitution

## Core Principles

### I. Code Quality
Developers MUST write clean, modular, self-contained, and readable code. Keep components focused, reusable, and structured with a clear separation of concerns. Adhere strictly to the project's layout conventions and style rules. Code MUST NOT contain unnecessary complexity, unused imports, or dead branches. Refactor continuously to maintain codebase health.

### II. Testing Standards
Every feature and user scenario MUST be covered by comprehensive tests. Write contract and integration tests for all primary APIs, UI interactions, and state updates. Tests SHOULD be written and verified to fail before implementation details are added. Testing discipline is non-negotiable, and all tests must pass in the target environments.

### III. User Experience Consistency
The user interface MUST be polished, responsive, and visually cohesive. Use the defined color palettes, typography (from Google Fonts or system defaults), smooth transitions, and subtle micro-animations to enhance interactive feedback. Avoid generic layouts, plain alerts, or unstyled controls. Ensure seamless scaling between desktop and mobile viewport sizes.

### IV. Performance Requirements
Web pages and scripts MUST load rapidly and operate efficiently. Minimize bundle size, optimize media assets, and avoid blocking operations on the browser main thread. Keep interactions highly responsive, aiming for frame rates of 60 FPS for all animations. Keep client-side state memory footprints minimal.

### V. Simplicity & Observability
Avoid over-engineering by adhering to YAGNI (You Aren't Gonna Need It) principles. Design minimal viable structures. Provide clean error reporting and structured logs to facilitate debugging. Externalize all configurations and keep component communications clean and observable.

## Technology Stack & Compatibility
The application is built using vanilla HTML, vanilla CSS (no TailwindCSS unless explicitly requested), and JavaScript. It runs fully in modern web browsers, requiring zero external server dependencies for its primary operations. The application MUST remain responsive across different screen widths and viewport heights.

## Development Workflow & Quality Gates
We follow a Spec-Driven Development (SDD) process: specify -> plan -> tasks -> implement. All changes MUST be fully planned and reviewed before implementation. No code modifications are permitted without passing a constitution compliance check, running automated tests, and verifying design compatibility.

## Governance
This constitution is the single source of truth for the repository's coding and quality standards. Any amendments or deviations require a formal revision, rationale documentation, and updating dependent templates. All pull requests, code reviews, and tasks must verify and enforce compliance.

**Version**: 1.0.0 | **Ratified**: 2026-07-14 | **Last Amended**: 2026-07-14
