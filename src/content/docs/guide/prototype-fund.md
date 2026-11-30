---
title: "FAIRmorph – Bringt Forschungsdaten in Form"
description: "Wie FAIRmorph Forschende lokal und ohne Programmierung von ökologischen Rohdaten zu geprüften, nachnutzbaren Datenpaketen führen soll – Stand des Proof of Concept und Plan für sechs Fördermonate."
---

**Weniger Aufwand bei der Datenaufbereitung. Mehr Klarheit darüber, was Daten bedeuten und wie sie verarbeitet wurden.**

FAIRmorph bewirbt sich beim [Prototype Fund](https://prototypefund.de/). Der bestehende Proof of Concept wurde zur Vorbereitung der Bewerbung entwickelt; eine Förderung ist nicht bewilligt. Details zur Technik: [Technische Umsetzung und Nachweise](/guide/prototype-fund-technical/).

## Das Vorhaben auf einen Blick

- **Was:** Open-Source-Software, die Forschende mit verständlichen Fragen durch die Aufbereitung ökologischer Rohdaten führt und daraus nachvollziehbare, standardisierte Datenpakete erzeugt.
- **Für wen:** Forschende in Ökologie und Biodiversitätsforschung, Monitoring- und Citizen-Science-Projekte sowie Forschungsdatenmanagement.
- **Wie:** eine lokale Desktop-Anwendung (Workbench) und ein eigenständig nutzbarer Python-Kern (Engine). Alles läuft auf dem eigenen Rechner – offline, ohne Konto, ohne Telemetrie.
- **Ergebnis der Förderung:** eine dokumentierte Open-Source-Beta für Windows und Linux, getestet mit Forschenden und realen Daten.

## 1. Die Daten sind da. Aber lassen sie sich wiederverwenden?

Arten werden gezählt, Lebensräume beobachtet, Umweltbedingungen gemessen. Wer diese Daten später für neue Fragen nutzen will, muss ihre Bedeutung rekonstruieren: Welche Einheit wurde verwendet? Steht eine leere Zelle für „nicht erfasst“ oder für „keine Tiere“? Welche Bezeichnungen meinen dasselbe? Was wurde bereits verändert?

- **[Roche et al. (2015)](https://doi.org/10.1371/journal.pbio.1002295)** untersuchten 100 archivierte ökologische und evolutionsbiologische Datensätze: Bei 64 % war die Nachnutzung teilweise oder vollständig verhindert.
- **[Jantzen & Vriend (2026)](https://doi.org/10.1016/j.ecoinf.2026.103712)** beschreiben, dass die praktische Umsetzung der FAIR-Prinzipien trotz vieler Standards und Werkzeuge schwierig bleibt.

Für einzelne Schritte gibt es gute Werkzeuge. Schwierig bleibt der ganze Weg: Daten verstehen, fachlich klären, bereinigen, prüfen und für andere verständlich dokumentieren.

## 2. Ein geführter Weg von den Rohdaten zum geprüften Datenpaket

So soll die Arbeit mit FAIRmorph am Ende der Förderung aussehen. Was davon heute schon funktioniert, zeigt der [Stand des Demonstrators](#was-der-demonstrator-zeigt).

1. **Dateien öffnen.** Eine Forscherin öffnet ihre Tabellen in der Desktop-Anwendung. Die Originaldateien bleiben unverändert; Prüfsummen machen jede Abweichung sichtbar.
2. **Fragen beantworten.** Statt Skripte oder Konfigurationsdateien zu schreiben, beantwortet sie verständliche Fragen, zum Beispiel:

   > *Die Spalte „count“ enthält leere Zellen und Nullen. Was bedeutet eine leere Zelle?*
   > Nicht gezählt – Wert unbekannt · Gezählt, keine Tiere gesehen · Nicht zutreffend

   Ihre Antworten werden als versionierte Entscheidungen gespeichert und bei neuen Erhebungen wiederverwendet. Die Software rät nicht – fachliche Entscheidungen trifft immer die Forscherin.
3. **Bildmetadaten nutzen.** Aufnahmezeit und Standort aus Fotos werden ausgelesen und mit Beobachtungen verknüpft. Ausgelesene Werte bleiben von bestätigten Angaben unterscheidbar.
4. **Verarbeiten und prüfen.** FAIRmorph wendet die Entscheidungen an, prüft das Ergebnis und dokumentiert jeden Schritt. So lässt sich jedes Ergebnis später nachvollziehen und erneut erzeugen.
5. **Datenpakete erzeugen.** Am Ende stehen standardisierte Pakete: Frictionless Data Package, Darwin Core Archive (z. B. für GBIF), EML-Metadaten und GeoJSON.

## 3. Datensparsam und lokal

- **Die Daten bleiben auf dem eigenen Rechner.** Kein Konto, kein Cloud-Dienst, keine Telemetrie, keine Update-Abfragen.
- **Nichts verlässt den Rechner ohne eigene Entscheidung.** Exportiert oder veröffentlicht wird nur auf ausdrückliche Aktion.
- **Sensible Angaben werden vor der Weitergabe angezeigt (geplant):** GPS-Positionen in Bildmetadaten, Namen von Beobachtenden oder Fundorte gefährdeter Arten. Nur freigegebene Angaben gelangen in einen Export.

## 4. Einordnung: Was es schon gibt

FAIRmorph ersetzt keine bestehenden Werkzeuge, sondern verbindet die Schritte zwischen Rohdaten und Veröffentlichung.

| Werkzeug | Stärke | Was FAIRmorph ergänzt |
| --- | --- | --- |
| [OpenRefine](https://openrefine.org/) | Interaktive Bereinigung von Tabellen | Dokumentiert, *warum* Daten verändert wurden, und wiederholt die Schritte für neue Erhebungen |
| [Open Data Editor](https://opendataeditor.okfn.org/) | Fehlersuche in Tabellen ohne Programmierung | Fachliche Bedeutung ökologischer Daten, Darwin-Core- und EML-Ausgaben, wiederholbare Verarbeitung |
| [Frictionless](https://frictionlessdata.io/) | Offener Standard zur Beschreibung und Prüfung von Daten | FAIRmorph baut darauf auf (Data Package, Table Schema) |
| [GBIF IPT](https://www.gbif.org/ipt) | Veröffentlichung von Biodiversitätsdaten bei GBIF | FAIRmorph bereitet das Darwin Core Archive vorgelagert vor |

Das Neue ist der durchgängige, geführte Weg: Fachliche Angaben werden einmal erfasst, bleiben nachvollziehbar und lassen sich auf neue Beobachtungen anwenden.

## 5. Übertragbar auf andere Daten

FAIRmorph ist nicht auf einen Datensatz zugeschnitten. Die Engine arbeitet mit bestätigten Feldbedeutungen und deklarativen Verarbeitungsregeln in einer Regeldatei, nicht mit festen Annahmen über einen Datensatz. Ein allgemeines Ereignis- und Beobachtungsmodell angelehnt an Darwin Core ist für die Förderphase geplant. Der erste Test nutzt eine Robbenzählung; während der Förderung kommt mindestens ein weiterer, unabhängiger Datensatz hinzu.

Die Engine lässt sich ohne Desktop-Anwendung über Kommandozeile oder Python nutzen – zum Beispiel in bestehenden Abläufen des Forschungsdatenmanagements.

## Was der Demonstrator zeigt

Der Demonstrator ist noch kein nutzbares Produkt. **Demonstriert** heißt: im Proof of Concept gezeigt und durch Tests belegt – nicht für den produktiven Einsatz bereit. **Teilweise** heißt: Teile sind demonstriert. **Geplant** ist Ziel der Förderphase.

| Baustein | Stand | Was der Demonstrator zeigt |
| --- | --- | --- |
| **Engine** | Demonstriert | Unveränderte Originale mit SHA-256-Prüfsummen, deklarative Transformationen, versionierte Entscheidungen, überprüfbare Verarbeitungsläufe mit Audit-Informationen |
| **Workbench** | Demonstriert | Mit dem mitgelieferten Beispiel die Fragen zu einem Feld beantworten, die übrigen Entscheidungen freigeben, verarbeiten, Ergebnis und Audit lesen und die Antwort ändern. Installationspakete für Windows und Linux: [v0.2.0](https://github.com/FAIRmorph/fairmorph-workbench/releases/tag/v0.2.0) |
| **Test mit realen Daten** | Demonstriert | Eine unabhängige Prüfung mit einer öffentlichen antarktischen Robbenzählung (CS-PHOC) besteht die Integritäts- und Inhaltsprüfungen. [Validierung](/validations/) |
| **Exporte** | Teilweise | Aus einem geprüften Lauf: Darwin Core Archive mit EML (auch in der Desktop-Anwendung) und Data Package |
| **Geführte Fragen zu jedem Feld, Frictionless-Prüfung, Excel und Bildmetadaten** | Geplant | Kern der Förderphase |

Die Engine läuft auch unter macOS und wird dort automatisch getestet; eine Desktop-App für macOS ist nicht Teil des MVP.

Selbst ausprobieren: [Demonstrator in etwa zehn Minuten](/guide/try-the-demonstrator/) (Englisch) – vom Download bis zur geänderten Antwort.

## Was in sechs Fördermonaten entstehen soll

| Monat | Ergebnis |
| --- | --- |
| **Juni** | Import von CSV, Excel und Bildmetadaten mit Frictionless-Prüfungen; Originale bleiben erhalten; mehrteilige Datensätze getestet |
| **Juli** | Fachdialog für Feldbedeutungen, Einheiten, Fehlwerte und Zuordnungen; Entscheidungen und Freigaben versioniert gespeichert |
| **August** | Verarbeitung, Vorschau, Audit-Protokolle und Prüfberichte als reproduzierbarer Kernablauf; erste Bedienungstests |
| **September** | Validierte Data Packages und fachliche Exporte; Pilotversion mit realen Daten geprüft |
| **Oktober** | Tests mit Forschenden und einem weiteren Datensatz; Leistung, Backup und Wiederherstellung geprüft; Vorstellung bei der CoRDI |
| **November** | Workbench und Engine als dokumentierte Open-Source-Beta für Windows und Linux; Reproduktionsbeispiele |

**Danach (Second Stage):** eine öffentlich dokumentierte Fallstudie mit einem Monitoring-Team oder einem öffentlichen Datensatz, Einstiegsanleitungen, Beitragsrichtlinien, eine priorisierte Roadmap und ein Pflegekonzept.

## Mit Forschenden entwickeln

Bedienungstests mit Forschenden sind fester Teil der Förderphase (August und Oktober) und werden dokumentiert. Geprüft wird, ob der Ablauf ohne Programmierkenntnisse verständlich ist und sich zuverlässig auf neue Beobachtungsdaten übertragen lässt. Der Demonstrator soll im März 2027 auf dem Tool-Marktplatz des Open Science Festival in Bamberg vorgestellt werden.

## Offene Entwicklung

Alle Bestandteile sind freie Software in öffentlichen Repositories: [Engine](https://github.com/FAIRmorph/fairmorph-engine), [Workbench](https://github.com/FAIRmorph/fairmorph-workbench) und [Validierungen](https://github.com/FAIRmorph/fairmorph-validations) stehen unter der Apache-Lizenz 2.0.

**Wie FAIRmorph entwickelt wird:** Maintainer ist Titus Keuler. Code und Dokumentation entstehen mit KI-Unterstützung (Claude); jede Änderung wird vom Maintainer geprüft und freigegeben. Fachliche Bedeutungen – Feldinhalte, Null oder fehlender Wert, Zuordnungen – entscheiden immer Menschen. FAIRmorph selbst nutzt keine KI, um Daten zu interpretieren. Was der Assistent tut und was nicht, regelt die [KI-Richtlinie](https://github.com/FAIRmorph/.github/blob/main/AI_POLICY.md) (englisch).
