# WoPeD Next: Ergebnisse des KI-Testlaufs

## Ziel und Aufbau

Ein nachvollziehbarer KI-Entwicklungsablauf im Rahmen von Design Science Research (DSR), erprobt an einer `Strg+F`-Knotensuche für Stellen und Transitionen. Im Versuch verwendet: OpenSpec für die vorbereitete Spezifikation sowie OpenCode und GitHub Copilot für die Implementierung; OpenCodes eingebauter Base Agent, ohne eigene Skills oder Subagenten. Die Dokumentation entstand als verlinkte Markdown-Dateien. Obsidian wurde installiert und als Dokumentationswerkzeug vorbereitet, im Testlauf aber nicht aktiv verwendet oder evaluiert.

## Erster Implementierungslauf

- Modell: `gpt-6.1-terra`, Aufwandsgrad `xhigh`; Laufzeit **12:45,85 Minuten** (aus OpenCode-Zeitdaten rekonstruiert).
- Ergebnis: Knotensuche implementiert; Commit `82048a1`.
- **Ja, OpenCode schrieb neue Tests:** Der Gesamtbestand stieg von **501 auf 512 bestandene Tests**. Dazu kamen zwei Testdateien für Suchlogik und Editorbedienung. Typprüfung und Build bestanden ebenfalls.
- **Kontingent:** Laut Nutzer wurden für den bisherigen Versuch insgesamt **208,2 Credits** verbraucht. Er nennt ein Kontingent von **200 Credits** und verwendet selbst einen anderen Tarif mit mehr Credits; sein Screenshot zeigt 208,2 von 20.000 Credits verbraucht. Die Zuordnung zum Versuch beruht auf seiner nachträglichen Angabe; Vorher-/Nachher-Werte und die Aufteilung auf Erstlauf und Nacharbeit sind nicht dokumentiert. Tarife und Freikontingente für eine spätere Übernahme separat prüfen.
- Browserprüfung: Suche und Treffernavigation funktionierten im Beispielnetz. Zwei Probleme wurden gefunden: Die schwebende Werkzeugleiste verdeckte das Suchfeld; `Escape` schloss bei gleichzeitig offenem Einstellungsdialog die Suche im Hintergrund.

![Vorher: Die Werkzeugleiste verdeckt die Knotensuche](belege/suche-overlay-vor-nacharbeit.jpg)

## Separate Nacharbeit

- OpenCode analysierte den Überdeckungsfehler zunächst separat: **ca. 32 Sekunden**. Dieser Analyseaufruf änderte keinen Code.
- Der anschließende **zweite Implementierungslauf** für die optische Korrektur dauerte bis zur ersten Abschlussantwort **7 Minuten 19,4 Sekunden**. Danach wartete die CLI noch auf einen Test-Hintergrundprozess; nach dessen Beendigung folgte eine weitere Meldung. Die Werte stammen aus den Nachrichtenzeitpunkten der Sitzung.
- Ergebnis: Suche und Canvas-Werkzeugleiste sind getrennt angeordnet; Anpassungen für schmale Fenster. Folgecommit `6a21d53`. OpenCode ergänzte weitere Tests: **515 Tests bestanden**, Typprüfung und Build erfolgreich.
- Ein anschließender Browsercheck zeigte Suchfeld und Treffer ohne die ursprüngliche Überdeckung. Der **Escape-Konflikt ist weiterhin offen**.

![Nachher: Suchfeld und Treffer sind sichtbar](belege/suche-overlay-nach-nacharbeit.jpg)

## Aussagekraft und offene Punkte

Der erste Lauf demonstriert die Umsetzbarkeit des Stacks an diesem Feature. Die nachträgliche Korrektur ist getrennt vom ursprünglichen Ergebnis zu bewerten. Der vollständige manuelle Akzeptanztest und ein realer Browsertest mit mindestens 500 Knoten stehen noch aus; die 600-Knoten-Komponententests verwenden eine simulierte Umgebung. Der genaue Verbrauch pro Lauf und die vollständige menschliche Eingriffszeit wurden nicht erfasst. Eine zweite Gesamtkonfiguration wurde noch nicht verglichen.

[Ausführliches Laufprotokoll mit Belegen auf GitHub](https://github.com/NicolasDudel/woped-next/blob/experiment/knotensuche-ergebnisse/docs/experiment/laufprotokoll.md) · [Implementierungsbranch](https://github.com/NicolasDudel/woped-next/tree/experiment/knotensuche-opencode)
