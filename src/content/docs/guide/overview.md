---
title: Concept and background
description: Why ecological research data are hard to reuse, how FAIRmorph approaches the problem, which principles guide it and what the demonstrator shows today.
---

**FAIRmorph helps ecological researchers explain their data once — and turn raw field data into documented, checked and reusable data packages.** It is open-source desktop software that runs on the researcher's own computer.

:::caution[Proof of concept]
FAIRmorph is a demonstrator built to prepare an application to Germany's [Prototype Fund](https://prototypefund.de/). It is not production-ready software. Plan and milestones: [Prototype Fund application (German)](/guide/prototype-fund/).
:::

## Why ecological data are hard to reuse

Publishing a table is not enough. Others can only reuse observations if they understand what each field means, which unit and method were used, whether an empty cell means "zero" or "not recorded" and what has already been changed. The studies below shape FAIRmorph's priorities; they are not tests of FAIRmorph.

- **Archiving does not guarantee reuse.** [Roche et al. (2015)](https://doi.org/10.1371/journal.pbio.1002295) examined 100 archived ecology and evolution datasets; for 64 %, reuse was partly or fully prevented.
- **Principles are hard to put into practice.** [Wilkinson et al. (2016)](https://doi.org/10.1038/sdata.2016.18) define the FAIR principles — findable, accessible, interoperable, reusable. [Jantzen & Vriend (2026)](https://doi.org/10.1016/j.ecoinf.2026.103712) show how difficult it remains to turn them into concrete steps in ecological data management.
- **Curation takes time and skills.** [*Affording reusable data* (2025)](https://doi.org/10.1038/s41597-025-04565-0) and [Gomes et al. (2022)](https://doi.org/10.1098/rspb.2022.1113) describe the resources, knowledge and incentives reusable data require.
- **Processing must be reusable too.** [FAIR computational workflow recommendations (2025)](https://doi.org/10.1038/s41597-025-04451-9) stress documenting and reproducing how data were processed.

Good tools exist for single steps. What is missing is a connected path: understand the data, clarify their meaning, clean and combine them, check the result and document it for others.

## The idea: explain your data once

Instead of writing scripts or configuration files, researchers answer plain, domain-specific questions:

> *The column `count` contains empty cells and zeros. What does an empty cell mean?*
> Not counted — value unknown · Counted, no animals seen · Not applicable

Each answer becomes a **versioned decision**. FAIRmorph applies these decisions, checks the result, records every step and prepares standard data packages. When a new survey arrives, the same decisions are reused — and every result can be traced back to the sources and decisions that produced it.

## Principles

- **Researchers decide meaning.** FAIRmorph never guesses scientific meaning from field names. A blank is not a zero. Technical checks are not scientific approval.
- **Originals stay untouched.** Imported files are stored byte for byte and identified by checksums.
- **Every result is traceable.** Each processing run records its inputs, configuration, decisions and checksums.
- **Local first.** No account, no cloud service, no telemetry. Data leave the computer only through an explicit export.
- **Open standards.** FAIRmorph builds on Frictionless Data Package, Darwin Core Archive, EML and GeoJSON and complements tools such as OpenRefine, the Open Data Editor and GBIF IPT. See [where FAIRmorph fits](/#where-fairmorph-fits).

## Transparent, versioned and reproducible by design

| What stays traceable | How FAIRmorph keeps it | Status |
| --- | --- | --- |
| **Original data** | Stored unchanged and identified by SHA-256 checksums, separate from all derived tables. | Demonstrated |
| **Field meanings** | Meanings, units and interpretation notes are stored as versioned field definitions instead of relying on column names. | Demonstrated |
| **Decisions** | Mappings and rules for zero and missing values are explicit, versioned and confirmed by a person. | Demonstrated |
| **Processing runs (RUNs)** | Each run keeps snapshots of its inputs and configuration, result checksums and verification evidence. | Demonstrated |
| **Guided questions** | Researchers record these decisions through questions in the desktop app instead of configuration files. The demonstrator asks them for one field. | Partial |

A revised definition never silently changes the original observations or an earlier run; later runs explicitly refer to the revision they used. The audit lists every changed, rejected and out-of-limit value with file, row and column; a value a step builds from several columns is documented by that step, not cell by cell. Details: [lifecycles](/spec/05-lifecycles/) and [development policy](/spec/03-development-policy/) in the FAIRmorph Specification.

## Who it is for

- **Ecological and biodiversity researchers** who want to prepare their own observation data without programming.
- **Monitoring and citizen-science projects** that process new observations regularly with the same rules.
- **Research data stewards and developers** who embed the Engine in their own workflows via command line or Python.

## How the parts fit together

FAIRmorph consists of three components and a specification, each in its own public repository:

- **[Engine](/engine/)** ([repository](https://github.com/FAIRmorph/fairmorph-engine)) — the Python core: imports, transformations, versioned decisions and verifiable runs. Usable on its own on Linux, Windows and macOS.
- **[Workbench](/workbench/)** ([repository](https://github.com/FAIRmorph/fairmorph-workbench)) — the desktop app (Svelte, Tauri) on top of the Engine, for Windows and Linux. It bundles one tested Engine commit. A macOS desktop app is not part of the MVP.
- **[Validations](/validations/)** ([repository](https://github.com/FAIRmorph/fairmorph-validations)) — an independent, reproducible test of the Engine with a public Antarctic seal census. Integrity and content checks pass. Its files are also the Workbench's built-in example.
- **[Specification](/spec/)** ([repository](https://github.com/FAIRmorph/fairmorph-specification)) — what FAIRmorph does and guarantees, and the reference for the components and their tests.

Architecture, standards and the role of Frictionless are described on the [technical page (German)](/guide/prototype-fund-technical/).

## What the demonstrator shows — and what comes next

**Demonstrated** means shown in the proof of concept and covered by tests — not ready for productive use.

- **Demonstrated:** unchanged originals, declarative transformations, versioned definitions and decisions, verifiable runs with a value audit, the demonstrator path in the desktop app – one field answered, a changed answer as a new run – and the independent real-data test.
- **Partial:** exports — a Darwin Core Archive with EML from a verified run, also from the desktop app, and a Data Package from the Engine.
- **Planned:** guided questions for every field, Frictionless validation, Excel and image-metadata import, further exports and usability tests with researchers.

**For researchers**, the goal is less manual preparation without giving up scientific judgment. **For data stewards**, it is inspectable definitions and review history. **For future users of the data**, it is easier interpretation and reproducible updates.

## Explore the documentation

- [Prototype Fund application](/guide/prototype-fund/) and [technical implementation](/guide/prototype-fund-technical/) (German) — plan, milestones and evidence
- [Try the demonstrator](/guide/try-the-demonstrator/) — from download to a changed answer in about ten minutes
- [Installation](/guide/installation/) — use the Engine on its own or build from source
- [Engine](/engine/) and [Workbench user guide](/workbench/docs/user-guide/)
- [Independent real-data validation](/validations/)
- [FAIRmorph Specification v0.2](/spec/) — what FAIRmorph does and guarantees, what is planned, and why it is built this way
