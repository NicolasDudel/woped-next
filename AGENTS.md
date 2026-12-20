# AGENTS.md — WoPeD Next

- Follow the existing project conventions and the detailed [agent reference](AGENTS-reference.md). It documents the current repository; check the code when in doubt.
- The app is a single Vue 3/Vite package. Use the existing Pinia stores, vue-konva canvas, TypeScript utilities and Vitest patterns. Keep domain logic out of components where appropriate.
- Follow existing UI conventions: Composition API and `<script setup>`, scoped styles, theme CSS variables and no hardcoded user-facing strings. Add matching translations in `src/i18n/locales/de.ts` and `en.ts`.
- Keep changes focused, preserve existing features and avoid unrelated refactors or dependencies. Do not change project data formats for transient UI state.
- Implement the agreed OpenSpec requirements and meaningful automated tests. Before finishing run `npm run typecheck`, `npm run test:run` and `npm run build`; report actual results and anything not tested.
- This experiment uses the default base agent only: do not create or invoke custom skills, subagents or other agent workflows. Make local commits as requested in the task; do not push, create a PR or alter experiment records unless the user asks.
