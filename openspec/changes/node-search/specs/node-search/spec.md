## ADDED Requirements

### Requirement: Open and close search
The editor SHALL open a search control on Ctrl+F on Windows/Linux or Cmd+F on macOS, prevent the browser search for that handled shortcut, and focus the search field. Search SHALL also be discoverable and operable with a visible button. Escape or a close button SHALL close it without modifying the net. Keyboard listeners SHALL be removed when their component is unmounted.

#### Scenario: Shortcut from editor
- WHEN the editor has focus and Ctrl+F or Cmd+F is pressed
- THEN the search opens, its field receives focus, and the browser's default search is prevented

#### Scenario: Shortcut in another text field
- WHEN Ctrl+F or Cmd+F is pressed in an input, textarea, select or editable area outside node search
- THEN node search SHALL NOT intercept the shortcut or change that field

#### Scenario: Close search
- WHEN the user presses Escape while search is open or clicks its close button
- THEN search closes and the Petri net data remains unchanged

### Requirement: Match nodes in the current net
Search SHALL consider the `name` and `id` of places and ordinary transitions in the active net only. It SHALL match a trimmed, case-insensitive substring, show each matching node once, and update as the query or net changes. Operators, subprocess nodes, arcs and other nets SHALL NOT be included. An empty or whitespace-only query SHALL show no results. An unmatched non-empty query SHALL show a localized no-results indication.

#### Scenario: Match names and IDs
- GIVEN the active net has a place named `Invoice Review` and a transition with id `t42`
- WHEN the user searches for ` invoice ` or `T42` respectively
- THEN the matching place or transition is returned once regardless of case

#### Scenario: Scope and empty query
- GIVEN another net contains a matching node and the active net contains a matching operator
- WHEN the user searches for their shared name
- THEN neither the other net's node nor the operator appears
- WHEN the query is empty or whitespace
- THEN no results are shown

#### Scenario: Live updates
- WHEN a matching node is renamed or deleted while search is open
- THEN the displayed matches update to reflect the active net

### Requirement: Navigate search results
Results SHALL have a stable order: matching places in their existing net order followed by matching ordinary transitions in their existing net order. The search SHALL display the active result position and total count. Enter and next, Shift+Enter and previous, and clicking a result SHALL navigate to a result; next and previous SHALL wrap around. After the query changes, the first result SHALL become active when matches exist. If there are no matches, navigation SHALL do nothing.

#### Scenario: Next and previous wrap
- GIVEN three results with the first active
- WHEN the user chooses previous
- THEN the third result becomes active
- WHEN the user chooses next
- THEN the first result becomes active

#### Scenario: Query change and no results
- WHEN a query changes to produce results
- THEN the first result becomes active and the position and count are displayed
- WHEN the query has no results and the user presses Enter
- THEN no node is selected or navigated to by that action

### Requirement: Reveal and select the active result
When a result becomes active, the editor SHALL select that exact node and bring it visibly into the canvas viewport at the current zoom, including when the canvas is rotated. Navigation SHALL NOT mutate the Petri net's nodes, arcs, marking or persisted format.

#### Scenario: Off-screen node at different zoom and rotation
- GIVEN a matching node is outside the viewport and the canvas is zoomed or rotated
- WHEN the user activates that result
- THEN that node is selected and visible in the canvas without changing the zoom or net data

### Requirement: Accessible localized search
All user-facing search text and accessible names SHALL be available in German and English. Controls SHALL be usable with keyboard and mouse and the search input SHALL have an accessible name. The active result and count SHALL be perceivable without relying on color alone.

#### Scenario: Keyboard and language
- WHEN the application language is switched between German and English
- THEN search controls, accessible labels and no-results text are localized and usable by keyboard
