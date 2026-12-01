# FAIRmorph Website

[![CI on main](https://github.com/FAIRmorph/fairmorph.org/actions/workflows/check-docs.yml/badge.svg?branch=main&event=push)](https://github.com/FAIRmorph/fairmorph.org/actions/workflows/check-docs.yml?query=branch%3Amain+event%3Apush)

**The website and documentation portal of FAIRmorph: [www.fairmorph.org](https://www.fairmorph.org/).**

## What this repository provides

The website explains the project and publishes the documentation of the other repositories, always from their current `main`. It is built with Astro Starlight.

| Section | Source | What readers find |
| --- | --- | --- |
| [Project concept](src/content/docs/guide/overview.md) | this repository | Goals, scope, boundaries and how the parts fit together |
| [Engine](https://github.com/FAIRmorph/fairmorph-engine) | `fairmorph-engine` | Installation, CLI and API, contracts, verification |
| [Workbench](https://github.com/FAIRmorph/fairmorph-workbench) | `fairmorph-workbench` | Desktop installation, walkthrough, current limits |
| [Validations](https://github.com/FAIRmorph/fairmorph-validations) | `fairmorph-validations` | The CS-PHOC real-data test and its results |
| [Specification](https://github.com/FAIRmorph/fairmorph-specification) | `fairmorph-specification`, `spec/` | The FAIRmorph Specification, published at `/spec/` |

## Part of FAIRmorph

[FAIRmorph](https://www.fairmorph.org/) is open-source software that guides ecological researchers from raw field data to documented, checked and reusable data packages. [How its parts fit together](https://www.fairmorph.org/guide/overview/#how-the-parts-fit-together).

> **Proof of concept** for an application to Germany's Prototype Fund ([application and six-month plan, German](https://www.fairmorph.org/guide/prototype-fund/)). No grant, selection or endorsement is claimed.

## How the documentation is updated

1. Every `npm run dev` and `npm run build` first runs `scripts/sync-docs.js`. It fetches the latest `main` of the four source repositories and rebuilds their sections from their Markdown; Markdown removed there disappears here.
2. Each generated page names its source repository and commit; `.docs-upstream/revisions.json` records the commits used in a build.
3. The website is rebuilt and deployed on every push to `main`, by hand (**Actions → Deploy → Run workflow**) and when a source repository reports a change (`repository_dispatch` with `code-updated` or `docs-updated`). The source repositories send it after a push to `main` that changes Markdown, the Workbench also after a release, through the FAIRmorph documentation GitHub App, which may dispatch only to this repository. There is no polling and no personal access token.

New Markdown pages in the source repositories are published automatically. The sidebar lists only the main pages; every other page is linked from the overview page of its section.

## Local development

Prerequisites: Node.js 24 or later, npm and Git, and network access to the public source repositories.

```bash
git clone https://github.com/FAIRmorph/fairmorph.org.git
cd fairmorph.org
npm ci
npm run dev             # http://localhost:4321/
npm run sync            # fetch the current source repositories and regenerate their sections
npm run build           # sync again and build the website
npm run preview         # preview the built website
```

The sync keeps shallow checkouts in `.docs-upstream/` (ignored by Git) and writes:

```text
src/content/docs/
  index.mdx                # homepage, owned by this repository
  guide/                   # project concept and installation, owned by this repository
  engine/                  # generated from fairmorph-engine
  workbench/               # generated from fairmorph-workbench
  validations/             # generated from fairmorph-validations
  spec/                    # generated from fairmorph-specification/spec
```

Generated sections are neither edited by hand nor committed; a mistake in them is fixed in the source repository.

## Checks

[CI](.github/workflows/check-docs.yml) fetches the current documentation and builds the whole website on every pull request and every push to `main`; [Deploy](.github/workflows/deploy-docs.yml) builds the same content before publishing it. A failed fetch or a missing README fails the build, so no section is skipped and no old documentation is published silently. CI also checks every page with axe-core against the WCAG 2.2 AA rules (`npm run check:a11y` after a build; it uses the installed Google Chrome or `CHROME_PATH`); the [accessibility statement](https://www.fairmorph.org/accessibility/) describes what this covers.

## How FAIRmorph is developed

[How FAIRmorph is developed](https://www.fairmorph.org/#how-fairmorph-is-developed) and the [contribution guide](https://github.com/FAIRmorph/.github/blob/main/CONTRIBUTING.md). Licensed under the [Apache License 2.0](LICENSE). The imported documentation keeps the licence of its source repository; the CS-PHOC data keep their own attribution and licence.
