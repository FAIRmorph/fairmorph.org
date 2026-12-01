# FAIRmorph.org — Documentation Portal

[![Docs check on main](https://github.com/FAIRmorph/fairmorph.org/actions/workflows/check-docs.yml/badge.svg?branch=main&event=push)](https://github.com/FAIRmorph/fairmorph.org/actions/workflows/check-docs.yml?query=branch%3Amain+event%3Apush)

> **Applying to Germany’s Prototype Fund? [Start with FAIRmorph’s concrete application overview, PoC evidence and six-month development plan](https://www.fairmorph.org/guide/prototype-fund/) (in German).** The prototype was developed solely for this application; no grant, selection or official endorsement is claimed. The [detailed technical evidence](https://www.fairmorph.org/guide/prototype-fund-technical/) is available separately.

This repository hosts the **[FAIRmorph project documentation](https://www.fairmorph.org/)** using Astro Starlight. It combines a [research-backed explanation of the ecological FAIR implementation problem](src/content/docs/guide/overview.md#research-evidence-the-fair-implementation-gap) with **automatically updated** guides from four source repositories.

| Documentation section | Authoritative source | What readers will find |
| --- | --- | --- |
| [Project concept](src/content/docs/guide/overview.md) | This portal | FAIRmorph's goals, implemented scope, boundaries and repository responsibilities |
| [Engine](https://github.com/FAIRmorph/fairmorph-engine) | `fairmorph-engine/main` | Installation, CLI/API, project pipelines, contracts, verification and expected results |
| [Workbench](https://github.com/FAIRmorph/fairmorph-workbench) | `fairmorph-workbench/main` | Desktop installation, UI walkthrough, Engine integration and current limits |
| [Validations](https://github.com/FAIRmorph/fairmorph-validations) | `fairmorph-validations/main` | Reproducible real-data CS-PHOC evidence, configurations and interpretation of the audit |
| [Specification](https://github.com/FAIRmorph/fairmorph-specification) | `fairmorph-specification/main`, `spec/` | FAIRmorph Specification v0.2, published at `/spec/` |

New Markdown pages in the four source repositories are published automatically. The sidebar lists only the main pages; every other page is linked from the overview page of its section.

## Automatic documentation updates

The portal always publishes the current documentation of the upstream repositories:

1. Every `npm run dev` or `npm run build` runs `scripts/sync-docs.js` first.
2. The synchronizer clones or fetches the **latest `main` revision** of all four public source repositories, reads their Markdown, and rebuilds their generated documentation sections.
3. Each generated page contains attribution to its source repository and commit. `.docs-upstream/revisions.json` records the exact source commits used in that build.
4. Removed upstream Markdown disappears on the next build.
5. GitHub Actions rebuilds and deploys on portal `main` pushes, manual workflow dispatch and `repository_dispatch` events (`code-updated`, `docs-updated`). The source repositories send `code-updated` after a push to `main` that changes Markdown, the Workbench also after a release; they use the FAIRmorph documentation GitHub App, which may dispatch only to this repository. There is no polling and no personal access token.

Build failures are visible in [Actions](https://github.com/FAIRmorph/fairmorph.org/actions/workflows/deploy-docs.yml) and must be fixed rather than silently publishing old docs. For an immediate manual refresh use **Actions → Deploy FAIRmorph documentation → Run workflow**. On every trigger, the portal fetches the latest Markdown from **all four** upstream `main` branches.

## Local development

Prerequisites: Node.js **24+**, npm and Git, plus network access to read the public source repositories.

```bash
git clone https://github.com/FAIRmorph/fairmorph.org.git
cd fairmorph.org
npm ci
npm run dev
```

The local Starlight server normally runs at `http://localhost:4321/`.

```bash
npm run sync            # Fetch current upstream main revisions; regenerate sections
npm run build           # Sync again and build the production website
npm run preview         # Preview the compiled site
```

The synchronizer uses **`.docs-upstream/`** for shallow working checkouts (ignored by Git) and publishes their Markdown under:

```text
src/content/docs/
  index.mdx                 # Portal-owned main homepage: left untouched
  guide/                   # Portal-owned project concept and installation
  engine/                  # Generated from fairmorph-engine
  workbench/               # Generated from fairmorph-workbench
  validations/             # Generated from fairmorph-validations
  spec/                    # Generated from fairmorph-specification/spec
```

Generated sections should not be hand-edited or committed. Fix factual mistakes in the upstream source repository; the next build will reflect the change.

## Build and verification

The [Docs check workflow](.github/workflows/check-docs.yml) validates the fetched current docs and builds the complete site on every pull request and every push to `main`. [Deploy documentation](.github/workflows/deploy-docs.yml) builds the same content before publication. A failed upstream fetch or missing README fails the build: it does **not** silently skip a documentation section.

FAIRmorph is a **technical proof of concept for Germany’s Prototype Fund**, not an automatically approved scientific publication system. The Engine has no AI runtime requirement, the Workbench does not yet expose every scientific mapping/review workflow, and the CS-PHOC validation repository's three output formats are **dataset-specific test exports**. The portal's [concept page](src/content/docs/guide/overview.md) explains these boundaries.

## License

This portal is licensed under the [Apache License 2.0](LICENSE). Imported documentation remains owned and licensed by its respective source repository. Original CS-PHOC scientific data retains its own source attribution and licensing.
