# Research: Credit Card Portfolio Manager

This document details the architectural choices, design decisions, and technology selections for the Credit Card Portfolio Manager.

## Architectural Decisions

### 1. Framework Selection: Vanilla vs. Next.js/Vite
*   **Decision**: Vanilla HTML, CSS, and ES6+ JavaScript.
*   **Rationale**: The user requested a fully browser-based application to be hosted as a GitHub Pages application. Fulfills the project constitution's default stack. A single-page Vanilla JS app ensures instant load times (<100ms), zero compilation overhead, and simple deployment.
*   **Alternatives Considered**: React/Vite was considered, but rejected to avoid build tool complexity and package bloat for a simple portfolio visualizer.

### 2. Styling: Custom CSS vs. TailwindCSS
*   **Decision**: Custom Vanilla CSS using modern custom properties (CSS variables), CSS Grid/Flexbox, and keyframe animations.
*   **Rationale**: Fulfills the project constitution requirements. Custom CSS provides fine-grained control over UI gradient properties, hover cards, glassmorphic layouts, and micro-animations (e.g., flipping cards, smooth list slides) without third-party dependencies.
*   **Alternatives Considered**: TailwindCSS was rejected as it was not explicitly requested by the user and custom CSS aligns better with unique gradient card layouts.

### 3. Storage and Persistence
*   **Decision**: Browser `localStorage` API.
*   **Rationale**: Since the app must run entirely in the browser with no backend service, `localStorage` provides a reliable, persistent key-value store for saving user portfolio data across sessions.
*   **Alternatives Considered**: IndexedDB was considered, but rejected because the scale of credit card portfolio data (typically <50 cards) does not justify the complexity of an asynchronous database API.

### 4. Card Theme/Color Customization
*   **Decision**: Predefined gradient theme options (e.g., Gold Elite, Titanium Black, Deep Sapphire Blue, Emerald Green, Velvet Red).
*   **Rationale**: Restricting color options to curated professional credit card gradients ensures a premium, cohesive, and consistent visual aesthetic, preventing poor color contrast or design quality.
