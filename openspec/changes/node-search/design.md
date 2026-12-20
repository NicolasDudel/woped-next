# Design

Use the existing editor, Pinia selection and canvas viewport patterns. Keep search state transient and local to the editor; do not extend saved PNML/JSON. Inspect existing keyboard handlers and listener lifecycle before implementation. The current `useViewport.centerOnElement` must be checked for rotation handling rather than assumed correct. Search covers only the active net and its ordinary `places` and `transitions` arrays.

Follow the existing component, theming, translation and test conventions. The exact component structure is the implementing agent's decision. No new dependency is anticipated. Include automated tests for matching, ordering, keyboard behavior and viewport/selection, supplemented by the fixed human acceptance checklist in `docs/experiment/knotensuche-akzeptanz.md`.
