---
title: "FAIRmorph – Technische Umsetzung und Nachweise"
description: "Architektur, eingesetzte Open-Source-Standards, Netzwerkverhalten, eigenständige Engine, Stand des Proof of Concept und überprüfbare Ergebnisse der geplanten sechs Fördermonate."
---

**Offene Software, nachvollziehbare Datenverarbeitung und überprüfbare Ergebnisse.**

[Zurück zur Bewerbungsübersicht](/guide/prototype-fund/)

:::note[Begriffe auf dieser Seite]
**FAIR:** auffindbar, zugänglich, kombinierbar, wiederverwendbar. **Engine:** der Python-Kern, der Daten verarbeitet. **Workbench:** die Desktop-Anwendung. **RUN:** ein dokumentierter, überprüfbarer Verarbeitungslauf. **Darwin Core Archive (DwC-A):** Austauschformat für Biodiversitätsdaten, z. B. für GBIF. **EML:** Standard für ökologische Metadaten. **Frictionless Data Package:** offener Standard, der Tabellen und ihre Struktur beschreibt. **CS-PHOC:** öffentliche Zählung antarktischer Robben, unser erster realer Testdatensatz.
:::

## 1. Aufbau: ein gemeinsamer Kern, eine Oberfläche

| Komponente | Technik | Aufgabe |
| --- | --- | --- |
| **Workbench** | Svelte, Tauri, Rust | Führt Forschende ohne Programmierung durch Import, fachliche Beschreibung, Prüfung und Export. Spricht über eine definierte Schnittstelle mit der Engine. |
| **Engine** | Python | Verwaltet Datenquellen, führt Verarbeitungsregeln aus und erzeugt überprüfbare Ergebnisse. Eigenständig über Kommandozeile oder Python nutzbar. |

Die Verarbeitung trennt drei Ebenen:

| Ebene | Funktion |
| --- | --- |
| **Projekt** | Originaldateien, Metadaten und versionierte fachliche Entscheidungen werden lokal verwaltet. SHA-256-Prüfsummen sichern die Identität der Quelldateien. |
| **Verarbeitung (RUN)** | Regeln werden auf festgelegte Eingaben angewendet. Gespeichert werden Ergebnisse (Parquet), Konfigurationen, Versionen und Prüfberichte. |
| **Austauschpaket** | Geprüfte Ergebnisse werden für offene Standards aufbereitet – unabhängig davon, in welcher Infrastruktur sie später veröffentlicht werden. |

## 2. Offene Infrastruktur, Datenstandards und Frictionless

FAIRmorph erfindet keine eigenen Austauschformate, sondern setzt etablierte Open-Source-Bausteine ein.

| Baustein | Rolle | Stand |
| --- | --- | --- |
| **[Polars](https://pola.rs/)** | Tabellenoperationen: filtern, verbinden, umstrukturieren | Demonstriert |
| **[JSON Schema](https://json-schema.org/) und SQLite** | Maschinenlesbare Datenverträge und lokaler Projektkatalog | Demonstriert |
| **[Darwin Core Archive](https://dwc.tdwg.org/text/) und [EML](https://eml.ecoinformatics.org/)** | Export aus einem geprüften RUN, abgeleitet aus der Darwin-Core-Zuordnung der Regeldatei und den bestätigten Datensatzangaben | Teilweise |
| **[Frictionless](https://frictionlessdata.io/)** | Technische Beschreibung und Validierung als Data Package mit Table Schemas | Geplant |
| **[OpenRefine](https://openrefine.org/), [Open Data Editor](https://opendataeditor.okfn.org/), [GBIF IPT](https://www.gbif.org/ipt)** | Ergänzende Werkzeuge für Bereinigung, Tabellenprüfung und Veröffentlichung | FAIRmorph übernimmt die vorgelagerte, dokumentierte Aufbereitung |

Frictionless ersetzt nicht die Verarbeitungs- und Audit-Funktionen der Engine, sondern beschreibt und prüft deren Ergebnisse.

## 3. Netzwerkverhalten und Datenschutz

FAIRmorph ist für die Arbeit auf dem eigenen Rechner gebaut:

- **Engine:** enthält keine Netzwerkbibliotheken und lädt zur Laufzeit nichts nach.
- **Workbench:** kein Konto, keine Telemetrie, keine automatische Update-Prüfung, keine extern geladenen Schriften oder Skripte.
- **Export und Veröffentlichung** erfolgen ausschließlich auf ausdrückliche Aktion der Nutzenden.

Geplant für die Förderphase: Automatisch ausgelesene Werte (z. B. Standorte aus Bildmetadaten) bleiben als „ausgelesen“ gekennzeichnet, bis sie bestätigt sind. Vor einem Export zeigt FAIRmorph sensible Angaben – GPS-Positionen, Namen von Beobachtenden, Fundorte gefährdeter Arten – zur Entscheidung an.

## 4. Die Engine ohne Desktop-Anwendung nutzen

Forschungsdatenmanagement und andere Projekte können die Engine direkt einsetzen (Python 3.11 oder neuer):

```bash
python -m pip install "git+https://github.com/FAIRmorph/fairmorph-engine.git"
fairmorph-engine --help
fairmorph-engine handshake
```

Ein vollständiges Beispiel vom Import bis zum geprüften Lauf zeigt die [Anleitung der Engine](/engine/docs/user-guide/). Befehle und Python-Schnittstelle: [CLI- und API-Referenz](/engine/docs/api-reference/).

## 5. Was der Demonstrator zeigt

**Demonstriert** heißt: im Proof of Concept gezeigt und durch Tests belegt – nicht für den produktiven Einsatz bereit. **Teilweise:** Teile sind demonstriert. **Geplant:** Ziel der Förderphase.

| Bereich | Stand | Nachweis |
| --- | --- | --- |
| **Datenverwaltung** | Demonstriert | Originale werden unverändert gespeichert und über SHA-256 identifiziert; ein lokaler Katalog verwaltet Quellen und Ergebnisse. |
| **Verarbeitung** | Demonstriert | Deklarative Verarbeitungsschritte mit Polars; Ergebnisse als Parquet; jeder geänderte, abgelehnte oder außerhalb der Grenzen liegende Wert wird mit Datei, Zeile und Spalte protokolliert. |
| **Fachliche Entscheidungen** | Demonstriert | Versionierte Felddefinitionen mit Datentyp, Grenzen und Fehlwerten in einer Regeldatei; ein Verarbeitungslauf startet erst nach ausdrücklicher Bestätigung und hält die bestätigten Revisionen fest. |
| **Prüfbarkeit** | Demonstriert | Jeder RUN dokumentiert Eingaben, Konfiguration, Ergebnisse und Prüfsummen; Integritätsprüfungen erkennen Veränderungen. |
| **Desktop** | Demonstriert | Der Demonstrator-Ablauf mit dem mitgelieferten Beispiel: Fragen zu einem offenen Feld beantworten, vorbereitete Entscheidungen freigeben, verarbeiten, Ergebnis und Audit lesen, Antwort ändern und beide Läufe vergleichen. |
| **Distribution** | Demonstriert | Automatisierte Builds für Windows und Linux mit integrierter Engine und Beispieldaten ([v0.2.0](https://github.com/FAIRmorph/fairmorph-workbench/releases/tag/v0.2.0)); die Engine wird zusätzlich unter macOS automatisch getestet. Eine Desktop-App für macOS ist nicht Teil des MVP. |
| **Exporte** | Teilweise | Aus einem geprüften RUN: Darwin Core Archive mit EML (auch in der Desktop-Anwendung), `occurrenceStatus` aus der bestätigten Bedeutung von Null; Data Package aus der Engine. |

**Test mit realen Daten:** Ein eigenständiges Validierungsprojekt verarbeitet die öffentliche CS-PHOC-Robbenzählung mit der Engine und vergleicht das Ergebnis unabhängig mit den Originaldaten. Integritäts- und Inhaltsprüfung sind bestanden; der Test läuft automatisch in der CI und lässt sich vollständig reproduzieren. [Ergebnis und Reproduktion](/validations/).

Technische Prüfungen ersetzen keine wissenschaftliche Freigabe – die bleibt bei den Forschenden.

Selbst ausprobieren: [Demonstrator in etwa zehn Minuten](/guide/try-the-demonstrator/) (Englisch) – vom Download bis zur geänderten Antwort.

## 6. Erweiterbar statt maßgeschneidert

- **Allgemeines Datenmodell (Geplant):** Ereignisse, Beobachtungen und Messwerte angelehnt an Darwin Core (SamplingEvent, Occurrence, MeasurementOrFact) – nicht an einen Erhebungstyp gebunden. Die Zuordnung wird aus den bestätigten Feldantworten abgeleitet.
- **Deklarative Regeln:** Verarbeitungsschritte werden beschrieben, nicht programmiert, und lassen sich auf neue Erhebungen anwenden.
- **Maschinenlesbare Verträge:** Projekt-, Lauf- und Exportstrukturen sind als JSON Schema festgelegt ([Datenverträge](https://github.com/FAIRmorph/fairmorph-engine/tree/main/src/fairmorph_engine/contracts)).

## 7. Sechs Fördermonate mit überprüfbaren Ergebnissen

| Monat | Entwicklung | Überprüfbares Ergebnis |
| --- | --- | --- |
| **Juni – Daten aufnehmen** | Import von CSV, Excel und Bildmetadaten (Aufnahmezeit, Standort); Frictionless-Prüfungen | Ein mehrteiliger Datensatz wird zuverlässig importiert, die Originale bleiben erhalten. |
| **Juli – Daten verstehen** | Fachdialog für Feldbedeutungen, Einheiten, Fehlwerte und Zuordnungen | Forschende beschreiben einen realen Datensatz ohne Konfigurationsdateien und geben Verarbeitungsschritte frei. |
| **August – Verarbeiten und prüfen** | Vorschau, Prüfberichte und Audit-Protokolle im Kernablauf; Bedienungstests | Ein Ergebnis lässt sich aus gespeicherten Quellen, Regeln und Entscheidungen reproduzieren. |
| **September – Austauschformate** | Data Packages mit Table Schemas und Frictionless-Validierung; Darwin Core Archive, EML, GeoJSON | Ein geprüfter RUN erzeugt ein validiertes Data Package und einen geprüften fachlichen Export. |
| **Oktober – Praxistest** | Tests mit Forschenden und einem weiteren unabhängigen Datensatz; Leistung, Backup und Wiederherstellung | Dokumentierte Nutzungstests, Leistungsmessungen und eine geprüfte Projektwiederherstellung. |
| **November – Beta** | Qualitätssicherung, Dokumentation, Installationstests | Eine dokumentierte Open-Source-Beta für Windows und Linux mit Reproduktionsbeispielen. |

## Open Source und Qualität

Alle Bestandteile – Engine, Workbench, Validierungen und diese Website – stehen unter der **Apache-Lizenz 2.0**. Automatisierte Tests laufen bei jedem Pull Request und jedem Push auf `main` in GitHub Actions; eine Änderung erreicht `main` nur, wenn sie bestehen. Quellcode, Tests, Installationsanleitungen und Datenverträge: [Engine](https://github.com/FAIRmorph/fairmorph-engine), [Workbench](https://github.com/FAIRmorph/fairmorph-workbench), [Validierungen](https://github.com/FAIRmorph/fairmorph-validations).
