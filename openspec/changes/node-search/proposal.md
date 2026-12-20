# Proposal: Node search

## Why

Large Petri nets are difficult to navigate. Users need to find a place or transition quickly and bring it into view. This feature is also the fixed practical case for evaluating a student AI development workflow.

## What Changes

- Add an in-editor search for places and transitions in the currently active net.
- Offer keyboard and mouse navigation among results, selecting and revealing the active result without changing net data.
- Provide English and German UI, accessible controls and tests.
- Exclude cross-subprocess search, operators, subprocess nodes, arcs and persistence of search state from this first increment.

## Capabilities

### New Capabilities

- `node-search`: Search and navigate places and transitions in the active net.

### Modified Capabilities

None.

## Impact

Editor UI, keyboard handling, canvas viewport and selection, translation files and tests. No backend, file-format changes or new service required.
