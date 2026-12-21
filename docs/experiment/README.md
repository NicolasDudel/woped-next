# Knotensuche: Versuchsübersicht

Dieses Verzeichnis kann zusammen mit dem gesamten Repository als Obsidian-Vault geöffnet werden. Einstieg: [[docs/experiment/README|Versuchsübersicht]]. Die Dokumentation wurde als Markdown erstellt; Obsidian war installiert, wurde im Testlauf aber nicht aktiv verwendet oder evaluiert. Markdown funktioniert auch ohne Obsidian.

- [[openspec/changes/node-search/proposal|Ziel und Umfang]] und [[openspec/changes/node-search/specs/node-search/spec|Spezifikation]]
- [[docs/experiment/knotensuche-akzeptanz|Fester Akzeptanztest]] und [[docs/experiment/startprompt|Startprompt]]
- [[docs/experiment/laufprotokoll|Laufprotokoll]]
- [[docs/experiment/kurzfassung|Ergebnisse und Screenshots kompakt]]
- [[AGENTS-reference|Vollständige Projektregeln]] und [[AGENTS|kurze AGENTS.md]]

## Versuchsdesign

Der gemeinsame Ausgangspunkt aller Implementierungsläufe ist der Setup-Commit auf dem Branch `experiment/knotensuche-opencode` **vor dem ersten Agenten-Commit**. Die Commit-ID wird mit `git rev-parse HEAD` vor dem ersten Start festgehalten. Der zugrunde liegende Anwendungscode stammt von `2c64fa3462e901629e86f5e0977032e8273e0a6e`. Für jeden weiteren Lauf einen neuen Branch direkt vom selben Setup-Commit anlegen. Niemals einen Agentenlauf auf dem Ergebnis eines vorherigen Laufs aufbauen.

Alle Läufe erhalten den **exakt gleichen Inhalt** von `docs/experiment/startprompt.md`, einschließlich Reihenfolge und Zeichensetzung. Spezifikation, AGENTS-Dateien, Akzeptanztest und Ausgangscommit bleiben gleich. Vor jedem Lauf den SHA-256-Wert des Prompts mit `Get-FileHash docs/experiment/startprompt.md -Algorithm SHA256` festhalten und vergleichen. Ein abweichender Prompt oder Ausgangszustand bedeutet eine Abweichung vom Versuchsdesign; nicht als direkt vergleichbaren Lauf ausgeben.

Der erste Lauf verwendet den eingebauten OpenCode-`build`-Agenten mit GitHub Copilot. Es werden keine eigenen Skills oder Subagenten benutzt. OpenCode bietet eingebaute Subagenten an; die Anweisung untersagt auch deren Nutzung, sperrt sie aber technisch nicht. Den Verlauf prüfen und Abweichungen protokollieren. Für einen zweiten Stack denselben Prompt unverändert übergeben und Unterschiede bei Bedienung, Umgebung und Konfiguration dokumentieren. Verglichen werden Gesamtkonfigurationen, nicht isoliert Modelle. Ein einzelner Lauf pro Konfiguration liefert nur explorative Ergebnisse.

## Laufzeit und Aufwand

- **Laufzeit:** Wanduhrzeit ab Absenden des unveränderten Implementierungsprompts bis zur letzten Abschlussantwort des Agenten. Sie schließt Tests, lokale Agenten-Commits, Wartezeiten und Rückfragen ein. Start und Ende mit Zeitzone, Unterbrechungen und Abbruch getrennt notieren. Einrichtung, Verbindungstests und spätere manuelle Bewertung zählen nicht dazu.
- **Modell und Aufwandsgrad:** Provider, gewähltes und tatsächlich angezeigtes Modell sowie den angebotenen Modell-/Reasoning-Aufwandsgrad und dessen Wert festhalten. Wenn keiner angezeigt oder einstellbar ist, `nicht verfügbar` eintragen; automatische Modellwechsel und ihre Zeitpunkte dokumentieren, soweit sichtbar.
- **Menschlicher Aufwand:** Eingriffe mit Anzahl, Zeitpunkt, Grund und geschätzter aktiver Dauer festhalten; Vorbereitungszeit und Nacharbeit separat erfassen. Dafür keine erfundenen Modellwerte oder Zeiten ergänzen.
- **Ergebnisse:** vor Nacharbeit Agenten-Commit-ID(s), Akzeptanzfälle bestanden/fehlgeschlagen/nicht geprüft, Prüfungen, Reviewbefunde und Limits erfassen. Nacharbeit und erneute Prüfungen getrennt ausweisen.

## Start des ersten Laufs

Im bestehenden Projektordner zunächst sicherstellen, dass Branch und Arbeitsverzeichnis stimmen. Vor Beginn die Commit-ID, Prompt-Hash, Kontingent, Modell und Uhrzeit im eigenen Protokoll festhalten. Der Agent startet tatsächlich mit dem folgenden Befehl und kann Kontingent verbrauchen:

```powershell
git status --short --branch
git rev-parse HEAD
Get-FileHash docs/experiment/startprompt.md -Algorithm SHA256
opencode run --model github-copilot/auto --agent build (Get-Content -Raw docs/experiment/startprompt.md)
```

Während des Laufs Entscheidungen und Eingriffe notieren. Der Agent soll seine Änderungen lokal committen. Kein Push oder PR ist Teil des Laufs.

## Ergebnisse getrennt festhalten

Erst nach dem Lauf den Agentenabschluss und dessen Commit-ID sichern und prüfen, ob alle Änderungen committed sind. Für die Ergebnisdokumentation auf den separaten Branch `experiment/knotensuche-ergebnisse` wechseln, dort `docs/experiment/laufprotokoll.md` ergänzen und einen Dokumentations-Commit erstellen. Nicht auf den Ergebnisbranch wechseln, solange uncommittete Implementierungsänderungen vorliegen. Die Agenten-Commit-ID und der Branch des Laufs verbinden die Dokumentation mit dem Code; die Implementierung muss dafür nicht in den Ergebnisbranch gemergt werden. Der Ergebnisbranch beginnt am gemeinsamen Setup-Commit, nicht am Agentenergebnis.

Für spätere Läufe zunächst zum gespeicherten Setup-Commit zurückkehren und einen neuen Implementierungsbranch anlegen; nicht die noch laufende Arbeit überschreiben. Die Ergebnisse jedes Laufs werden anschließend im Ergebnisbranch ergänzt.

Zum Entwickeln: `npm run dev`, die vom Terminal ausgegebene localhost-Adresse öffnen. Zum Prüfen: `npm run typecheck`, `npm run test:run`, `npm run build`. Die CI führt zusätzlich `npm run test:coverage` aus.
