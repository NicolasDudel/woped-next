# Laufprotokoll

Die ausgefüllten Ergebnisse gehören in den separaten Branch `experiment/knotensuche-ergebnisse`. Vorgehen und Messdefinitionen: [[docs/experiment/README|Versuchsübersicht]].

## Vorbereiteter Ausgangszustand

- Anwendungscode: `2c64fa3462e901629e86f5e0977032e8273e0a6e`, am 20.12.2026 verglichen: lokaler HEAD, `origin/main` und `upstream/main` gleich.
- Windows, Node.js 24.13.0, npm 11.21.1; Projekt-CI verwendet Node.js 22.
- OpenCode 2.5.1; OpenSpec 2.4.1. OpenSpec initialisiert ohne toolgenerierte Skills (`--tools none`). Obsidian 1.15.1 wurde installiert und für die Markdown-Dokumentation vorgesehen, im Testlauf aber nicht aktiv verwendet oder evaluiert. Die Dokumentation liegt als Markdown vor und kann später in Obsidian geöffnet werden.
- Copilot OAuth war hinterlegt. Zwei erfolgreiche Verbindungstests verwendeten Auto-Auswahl; angezeigt wurden `mai-code-2-flash` und `gpt-6-luna`. Die Smoke-Tests sind nicht der Feature-Lauf und verbrauchen gegebenenfalls Kontingent.
- Baseline vor Feature-Lauf: `npm run typecheck` bestanden; `npm run test:run` 49 Testdateien/501 Tests bestanden; `npm run build` bestanden mit Vite-Warnungen zu Chunkgröße/dynamischem Import.
- `npm ci` war durch gesperrte Dateien bei bereits laufendem Vite-Server blockiert. Danach `npm install --no-audit --no-fund --ignore-scripts` erfolgreich, mit Aufräumwarnungen zu gesperrten Dateien; Prüfungen oben liefen damit erfolgreich. Vor einem sauberen Installationsversuch den eigenen Dev-Server regulär beenden.

## Lauf 1: OpenCode + GitHub Copilot

- Implementierungsbranch: `experiment/knotensuche-opencode`.
- Gemeinsamer Setup-Commit `e36490da63fc2eb9244f8e801b0c0191dea4a6db`; ursprünglicher Anwendungscode `2c64fa3462e901629e86f5e0977032e8273e0a6e`.
- Prompt: `docs/experiment/startprompt.md`, SHA-256 der Datei `D388BF18A829546F067DAD86E7D9D14E6C1AF6D2A3B94FA9568D747222D7D295`. Abgleich mit dem exportierten ersten User-Prompt der OpenCode-Sitzung: Text nach `trim()` gleich, aber nicht bytegleich; die abschließende neue Zeile der Datei ist in der Sitzung ein Leerzeichen. Für exakte Wiederholungen dieselbe Übergabemethode und dieses Verhalten prüfen und dokumentieren.
- OpenCode-Sitzung `ses_d6be1efb6ffedep4EX8gufG4LG`: `busy` 20.12.2026 16:42:08, `idle` 16:54:53,850, jeweils Europe/Berlin; Differenz **12 min 45,85 s**. Quelle: Zeitfelder des OpenCode-Exports; keine unabhängig gestoppte Wanduhr. Unterbrechungen oder Wartezeiten sind aus diesen Feldern nicht sicher ersichtlich.
- Windows, Node.js 24.13.0, npm 11.21.1; OpenCode 2.5.1; Provider GitHub Copilot. Der konkret abgerechnete GitHub-Tarif ist nicht unabhängig überprüft.
- In den exportierten Assistant-Nachrichten durchgehend Modell `github-copilot/gpt-6.1-terra`, Variante/Aufwandsgrad `xhigh`, Agent `build`; kein Modellwechsel in diesen Nachrichten erkennbar.
- Kontingent: Laut nachträglicher Klarstellung des Nutzers wurden für den bisherigen Versuch insgesamt **208,2 Credits** verbraucht. Er nennt ein Kontingent von **200 Credits** und verwendet einen anderen Tarif mit mehr Credits; sein Screenshot zeigt 208,2 von 20.000 Credits verbraucht. Die Zuordnung zum Versuch beruht auf seiner Angabe. Vorher-/Nachher-Werte und die Aufteilung auf Erstlauf und Nacharbeit wurden nicht festgehalten. Tatsächlich von GitHub abgerechnete Kosten sind nicht dokumentiert; Tarife und Freikontingente für eine spätere Übernahme separat prüfen. Aus einem technischen OpenCode-Kostenfeld allein lässt sich der tatsächliche Copilot-Verbrauch nicht verlässlich ableiten.
- Die Sitzung enthält einen User-Prompt; über weitere menschliche Freigaben, Eingriffe oder deren aktive Dauer kann der Export allein keine vollständige Aussage treffen. Als bekannt keine weiteren Eingriffe behaupten: **nicht belegt**.
- Agentenabschluss laut OpenCode erfolgreich. Implementierungscommit `82048a1a0f8db04bebfb0ac36b359abf0b010a47`, vor jeder hier beschriebenen Nacharbeit. Zehn Dateien: Such-UI, Toolbar-/Editor-Anbindung, Suchlogik, Übersetzungen, Viewport-Kommentar, zwei Testdateien und Vitest-Konfiguration.
- Agentenbericht und unabhängige spätere Wiederholung durch Codex: `npm run typecheck` bestanden, `npm run test:run` **51 Dateien / 512 Tests** bestanden, `npm run build` bestanden. Bereits bestehende Build-Warnungen zu Browserslist, gemischtem Import und Bundlegröße wurden ausgegeben. Baseline: 501 Tests. Die Komponententests verwenden Canvas-Stubs; kein Nachweis echter Renderleistung.

### Unabhängige Browserprüfung vor Nacharbeit

Geprüft durch Codex per Computer Use im lokalen In-App-Browser unter `localhost:5173`, Windows, am vorhandenen Beispielnetz (6 Stellen, 2 Transitionen, 2 Operatoren). Dies ist **nicht** das im festen Akzeptanzplan geforderte vollständige Testnetz. Die Checks fanden nach Abschluss des Agentenlaufs statt; sie zählen nicht zur Laufzeit des Agenten. Kein PNML-/JSON-Dateivergleich durchgeführt.

1. **Öffnen/Schließen – teilweise geprüft:** `Ctrl+F` öffnet die Suche und fokussiert das Suchfeld; der Button öffnet sie ebenfalls; `Escape` schließt sie. Kein macOS-Test. Browser-Suche wurde nicht separat technisch instrumentiert.
2. **Andere Eingabefelder – nicht unabhängig manuell geprüft:** Im Agenten-Test automatisiert abgedeckt, jedoch keine vollständige Browserprüfung.
3. **Treffer – teilweise geprüft:** `Start` findet eine Stelle; `Task` findet `Task A` und `Task B`; ein unbekannter Begriff zeigt `0 of 0 – No matching nodes`. Die festgelegten Invoice-/ID-, Reihenfolge- und Whitespace-Fälle wurden nicht vollständig manuell durchgeführt.
4. **Gültigkeitsbereich – nicht unabhängig manuell geprüft:** Agenten-Tests decken das aktive Netz ab; kein manueller Test mit Unterprozess.
5. **Navigation – teilweise geprüft:** Enter und Shift+Enter wechseln; rückwärts vom ersten zum letzten Treffer funktioniert; Anklicken eines Treffers wählt ihn aus. Nicht alle Teilfälle des festen Prüfplans manuell geprüft.
6. **Sichtbarkeit – teilweise geprüft:** Bei 84 % Zoom und nach 90°-Drehung wurde ein angeklickter Treffer sichtbar zentriert; der Zoom blieb 84 %. Der Test nutzte nicht das vorgeschriebene explizit außerhalb liegende Testelement in verschiedenen Zoomstufen.
7. **Aktualisierung – nicht unabhängig manuell geprüft.**
8. **Qualität und Seiteneffekte – fehlgeschlagen / teilweise geprüft:** Zwei unten beschriebene UI-Fehler beobachtet. Deutsch/Englisch, Markierung und Dateistruktur wurden nicht vollständig unabhängig manuell geprüft.
9. **Umfang – nicht unabhängig manuell geprüft:** Agenten-Komponententest mit 600 Knoten vorhanden; echte Browser-Reaktionsfähigkeit bei mindestens 500 Knoten nicht gemessen.

### Feststellungen und Belege

**F1 – Suche durch Werkzeugleiste verdeckt (visuell reproduziert).** Im Beispielnetz `Ctrl+F` drücken und `Task` eingeben. Die Suche liefert `Task A` und `Task B` und wählt den ersten Treffer; die schwebende Ansichts-/Zoom-Werkzeugleiste liegt jedoch über der Suchzeile und dem oberen Teil der Ergebnisliste. Dadurch ist insbesondere der eingegebene Suchbegriff schwer bzw. nicht lesbar und die Bedienbarkeit eingeschränkt. Beleg: [Screenshot vor Nacharbeit](belege/suche-overlay-vor-nacharbeit.jpg). Einordnung: Layout-/Usability-Mangel; die Suchfunktion selbst antwortete in diesem Beispiel.

**F2 – Escape-Konflikt mit Einstellungen (reproduziert).** Knotensuche öffnen, Einstellungen öffnen, innerhalb des Einstellungsdialogs `Escape` drücken: Die Suche im Hintergrund schließt sich; der Einstellungsdialog bleibt offen. Der globale Capture-Listener in `src/components/editor/NodeSearch.vue` fängt Escape ab, bevor der Dialog es verarbeiten kann. Einordnung: Beeinträchtigung bestehender Tastaturbedienung. Kein Screenshot dazu gesichert.

### Nacharbeit

Der ursprüngliche Implementierungscommit `82048a1` und diese Erstbewertung bleiben unverändert. Eine gesonderte Nachricht an OpenCode über F1 wird erst **nach** dem Dokumentationscommit gesendet und ist als zusätzlicher Eingriff/Nacharbeit zu werten, nicht als Bestandteil des ersten Laufes. Ergebnisse einer späteren Änderung und erneute Prüfungen separat nachtragen. F2 wurde ebenfalls dokumentiert; ob und wann es behoben wird, ist gesondert zu erfassen.

Geplante gesonderte Nachricht an OpenCode, einmaliger zusätzlicher Modellaufruf nach dieser Dokumentation:

> Bei der Browserprüfung von Commit 82048a1 wurde ein Layoutfehler reproduziert: Strg+F öffnet die Knotensuche; bei Eingabe von „Task“ erscheinen Task A und Task B. Die schwebende Ansichts-/Zoom-Werkzeugleiste überdeckt jedoch das Suchfeld und einen Teil der Trefferliste, sodass der Suchbegriff nicht lesbar ist. Analysiere anhand des bestehenden Codes die wahrscheinliche Ursache und schlage eine gezielte Korrektur samt Prüfungen vor. Dies ist eine separate Nachuntersuchung nach dem ersten Versuchslauf. Nimm noch keine Dateiänderungen, Commits oder Subagenten-Aufrufe vor.

**Nachuntersuchung durchgeführt:** Eine separate OpenCode-`plan`-Sitzung `ses_d6b37b763ffegxGJyS7tBoBjlq` wurde mit `github-copilot/auto` gestartet; die Ausgabe zeigte `gpt-6-luna`. Zeitfelder: 20.12.2026 19:48:03,710 bis 19:48:36,037 Europe/Berlin, rund 32,3 Sekunden. Verbrauch und Kontingent für diesen Aufruf sind nicht separat bekannt. Die Sitzung meldete Erfolg; laut Ausgabe wurden weder Dateien geändert noch Subagenten eingesetzt.

**Antwort von OpenCode, sinngemäß:** Die Suche belegt regulären Platz im Flexlayout; die Ansichtsleiste ist dagegen absolut relativ zum gesamten Canvas-Container positioniert und hat `z-index: 10`. Sie kann deshalb die Suche überlagern. Als mögliche Korrektur schlägt OpenCode einen höheren Stacking-Level für die geöffnete Suche vor, ohne sie aus dem regulären Layout zu nehmen. Vorgeschlagene Prüfung: echter Browser mit Suchfeld und Trefferliste, auch schmal und mit langer Liste, anschließend Projektprüfungen. Diese Ursache und der Lösungsvorschlag sind noch nicht durch eine Änderung und erneute Browserprüfung validiert. Die Anweisung betraf nur F1; F2 bleibt offen.

**Nacharbeitsauftrag für F1:** Der Nutzer wünscht eine optisch ansprechende Lösung ohne unschöne Überlagerung und gibt dem Agenten freie Hand. Der nachfolgende Auftrag wird separat nach der Erstbewertung ausgeführt; er gehört nicht zum ursprünglichen standardisierten Versuchsprompt:

> Behebe das im Browser reproduzierte Overlay-Problem der Knotensuche auf Branch experiment/knotensuche-opencode: Die schwebende Ansichts-/Zoom-Werkzeugleiste verdeckt bei geöffneter Suche das Suchfeld und Teile der Trefferliste. Gestalte die Lösung optisch sauber und passend zum bestehenden WoPeD-Design; vermeide eine unschöne Überlagerung oder eine bloße kaschierende z-index-Lösung. Triff die nötigen Design- und Implementierungsentscheidungen nach bestem Wissen und Gewissen. Beachte AGENTS.md und die bestehende OpenSpec-Spezifikation, erhalte Such- und Canvas-Funktionalität und prüfe insbesondere Bedienbarkeit bei verschiedenen Fenstergrößen. Ergänze sinnvolle Tests, führe npm run typecheck, npm run test:run und npm run build aus und prüfe die Oberfläche im Browser, sofern möglich. Committe deine Änderungen lokal und berichte über die Lösung, Prüfungen und eventuelle Einschränkungen. Erstelle keinen Push oder Pull Request und nutze keine Subagenten oder eigenen Skills. Die separate Erstbewertung und den ursprünglichen Commit nicht verändern.

**Ergebnis der Nacharbeit:** OpenCode-Sitzung `ses_d6b2a3eafffeHiczDxht5DcwfP`, Agent `build`, Copilot-Autoauswahl, angezeigtes Modell `gpt-6.1-terra`; Aufwandsgrad im Export nicht angegeben. Der Auftrag wurde am 20.12.2026 um 20:02:46,622 Uhr Europe/Berlin gesendet; die erste Abschlussantwort war um 20:10:06,018 Uhr vollständig, also rund **7 min 19,4 s**. Danach wartete die CLI auf einen von OpenCode gestarteten Browser-/Server-Hintergrundprozess. Codex beendete die identifizierten Testprozesse; eine zusätzliche Abschlussmeldung folgte um 20:10:49,938 Uhr. Die Sitzungszeitfelder `busy`/`idle` wurden dadurch überschrieben; die Zeitspanne oben stammt aus den Nachrichtenzeitpunkten. Tatsächlicher Copilot-Verbrauch und menschliche aktive Zeit wurden nicht gemessen.

OpenCode erstellte den lokalen Folgecommit `6a21d53a20c3811f653f3dac20d841a9e843d5ff`: Suche und Canvas-Steuerelemente sind strukturell getrennt, auf schmalen Flächen klappen Seitenleiste bzw. Übersicht platzsparend ein. Prüfung laut Agent auf finalem Stand: Typecheck und Build bestanden; 51 Testdateien mit **515 Tests** bestanden. Ein zunächst fehlschlagender neuer Sichtbarkeitstest wurde während der Nacharbeit angepasst und danach erneut ausgeführt. Headless-Chrome-Interaktionstests wurden für mehrere Fenstergrößen von 400 × 400 bis 1440 × 900 gemeldet. Die normalen Build-Warnungen blieben bestehen.

**Unabhängige Nachprüfung durch Codex:** Im lokalen In-App-Browser `Ctrl+F` und `Task` eingegeben; Suchtext sowie `Task A`/`Task B` waren sichtbar, die Werkzeugleiste befand sich darunter. [Screenshot nach Nacharbeit](belege/suche-overlay-nach-nacharbeit.jpg). Diese Sichtprüfung prüft den konkreten Overlay-Fall im Beispielnetz, nicht alle Akzeptanzfälle. Das separat dokumentierte Escape-Problem F2 wurde nicht Bestandteil dieses Nacharbeitsauftrags und ist weiterhin offen. Es erfolgte kein Push.

## Weitere Läufe

Für jeden Lauf dieselben Felder ausfüllen. Den identischen Prompt, Setup-Commit, die Spezifikation und die Akzeptanztests verwenden. Abweichungen bei Harness, Modell und Umgebung benennen. Ergebnisse als Vergleich zweier Gesamtkonfigurationen interpretieren.
