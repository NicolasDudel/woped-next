# Fester Akzeptanztest: Knotensuche

Vor beiden Läufen unverändert lassen. Ergebnisse im Laufprotokoll festhalten; einzelne Punkte als bestanden, fehlgeschlagen oder nicht geprüft markieren. Falls eine Voraussetzung nicht herstellbar ist, Grund erfassen. Automatisierte Tests ergänzen diese unabhängige manuelle Prüfung, ersetzen sie aber nicht automatisch.

## Testdaten

In einem aktiven Netz mindestens drei Stellen und drei gewöhnliche Transitionen anlegen, darunter `Invoice Review` und `invoice archive` als Namen sowie eine Transition mit bekanntem eindeutigen ID-Wert. Einen Operator und einen Unterprozess anlegen, dessen inneres Netz ebenfalls `Invoice Review` enthält. Ein Objekt durch Verschieben/Pan aus dem sichtbaren Canvas bringen. Reihenfolge der Stellen und Transitionen aus dem aktiven Netz vorher notieren; IDs können zufällig sein und sind im Protokoll festzuhalten. Daten durch Speichern vor und nach reiner Navigation vergleichen, wobei nicht relevante Dateimetadaten unbeachtet bleiben.

## Prüffälle

1. **Öffnen/Schließen:** Auf Windows/Linux `Ctrl+F`, auf macOS `Cmd+F`: Editor-Suche statt Browser-Suche, Eingabefokus im Suchfeld. Über sichtbare Schaltfläche ebenfalls öffnen. Escape und Schließen-Schaltfläche testen.
2. **Andere Eingabefelder:** In einem anderen Textfeld das Suchkürzel drücken. Knotensuche fängt es nicht ab und verändert den Feldinhalt nicht.
3. **Treffer:** ` invoice ` findet beide passend benannten Knoten unabhängig von Groß-/Kleinschreibung. Suche nach der bekannten Transition-ID findet diese genau einmal. Reihenfolge: Stellen in Netzreihenfolge, dann Transitionen in Netzreihenfolge. Leere/Whitespace-Suche zeigt keine Treffer, ein nicht passender Begriff eine Meldung.
4. **Gültigkeitsbereich:** Operator und Knoten im nicht aktiven Unterprozess erscheinen nicht. Im Unterprozess selbst werden nur dessen Stellen und gewöhnliche Transitionen gefunden.
5. **Navigation:** Anzahl und aktive Position sind sichtbar. Enter/Weiter und Shift+Enter/Zurück wechseln einschließlich Umlauf; Ergebnis anklicken wählt dasselbe Ergebnis. Bei neuem Suchbegriff ist der erste Treffer aktiv; bei null Treffern ändert Enter keine Auswahl.
6. **Sichtbarkeit:** Ein zuvor außerhalb liegender Treffer wird ausgewählt und sichtbar. Bei verändertem Zoom und gedrehtem Canvas wiederholen; Zoom bleibt gleich.
7. **Aktualisierung:** Passenden Knoten bei offener Suche umbenennen bzw. löschen; die Trefferliste aktualisiert sich.
8. **Qualität und Seiteneffekte:** Deutsch und Englisch, Tastaturbedienung und beschriftete Bedienelemente prüfen. Suche/Navigieren verändert weder Markierung noch gespeicherte Netzstruktur. Bestehende Tastatur- und Canvasfunktionen kurz gegenprüfen.
9. **Umfang:** Mit einem großen Netz oder einer reproduzierbaren Testdatei mit mindestens 500 Stellen/Transitionen ausprobieren; Suchbegriff, Knotenzahl, System und subjektive Reaktionsfähigkeit festhalten. Ohne festes Zeitlimit ist dies eine Beobachtung, kein quantitativer Performancenachweis.

Zu jedem Punkt Belege oder eine kurze Reproduktion notieren. Die Projekttests `npm run typecheck`, `npm run test:run` und `npm run build` zusätzlich ausführen und ihre Ergebnisse festhalten.
