# Laufprotokoll

Die ausgefüllten Ergebnisse gehören in den separaten Branch `experiment/knotensuche-ergebnisse`. Vorgehen und Messdefinitionen: [[docs/experiment/README|Versuchsübersicht]].

## Vorbereiteter Ausgangszustand

- Anwendungscode: `2c64fa3462e901629e86f5e0977032e8273e0a6e`, am 20.12.2026 verglichen: lokaler HEAD, `origin/main` und `upstream/main` gleich.
- Windows, Node.js 24.13.0, npm 11.21.1; Projekt-CI verwendet Node.js 22.
- OpenCode 2.5.1; OpenSpec 2.4.1. OpenSpec initialisiert ohne toolgenerierte Skills (`--tools none`). Obsidian 1.15.1 ist installiert.
- Copilot OAuth war hinterlegt. Zwei erfolgreiche Verbindungstests verwendeten Auto-Auswahl; angezeigt wurden `mai-code-2-flash` und `gpt-6-luna`. Die Smoke-Tests sind nicht der Feature-Lauf und verbrauchen gegebenenfalls Kontingent.
- Baseline vor Feature-Lauf: `npm run typecheck` bestanden; `npm run test:run` 49 Testdateien/501 Tests bestanden; `npm run build` bestanden mit Vite-Warnungen zu Chunkgröße/dynamischem Import.
- `npm ci` war durch gesperrte Dateien bei bereits laufendem Vite-Server blockiert. Danach `npm install --no-audit --no-fund --ignore-scripts` erfolgreich, mit Aufräumwarnungen zu gesperrten Dateien; Prüfungen oben liefen damit erfolgreich. Vor einem sauberen Installationsversuch den eigenen Dev-Server regulär beenden.

## Lauf 1: OpenCode + GitHub Copilot

- Implementierungsbranch:
- Gemeinsamer Setup-Commit und ursprünglicher Anwendungscode-Commit:
- Prompt-Datei und SHA-256:
- Start, Ende und Zeitzone; berechnete Laufzeit; Unterbrechungen/Abbruch:
- Betriebssystem, Node/npm, Harness-Version, Provider und Tarif:
- Gewähltes Modell, tatsächlich angezeigtes Modell und gegebenenfalls Modellwechsel:
- Modell-/Reasoning-Aufwandsgrad: eingestellter Wert oder `nicht verfügbar`:
- Kontingent/Nutzung vor und nach dem Lauf, Limits und gegebenenfalls Kosten:
- Menschliche Eingriffe: Anzahl, Zeitpunkte, Grund und geschätzte aktive Dauer; Berechtigungsfreigaben eingeschlossen:
- Abschlussstatus, Agenten-Commit-ID(s) und geänderte Dateien:
- Akzeptanzfälle 1–9: bestanden/fehlgeschlagen/nicht geprüft, jeweils mit Beleg:
- Typecheck / Tests / Build: Befehle und tatsächliche Ergebnisse:
- Menschliches Review und Mängel vor Nacharbeit:
- Nacharbeit nach Erstbewertung: Art, aktive Zeit, durch wen und erneute Prüfungen:
- Abweichungen vom Versuchsdesign und sonstige Beobachtungen:

## Weitere Läufe

Für jeden Lauf dieselben Felder ausfüllen. Den identischen Prompt, Setup-Commit, die Spezifikation und die Akzeptanztests verwenden. Abweichungen bei Harness, Modell und Umgebung benennen. Ergebnisse als Vergleich zweier Gesamtkonfigurationen interpretieren.
