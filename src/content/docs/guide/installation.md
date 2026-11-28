---
title: Installation and development
description: Try the FAIRmorph desktop app, use the Engine on its own, reproduce the real-data validation or set up a development environment.
---

**Proof of concept for a Prototype Fund (Germany) application — not production software.** FAIRmorph runs locally on Windows and Linux; macOS is not part of the MVP.

## Try the desktop app

The [Workbench v0.1.1 pre-release](https://github.com/FAIRmorph/fairmorph-workbench/releases/tag/v0.1.1) provides installable packages for **Windows and Linux** with the Engine already bundled — no Python setup needed. Download the package for your system, start FAIRmorph Workbench and follow the [Workbench user guide](/workbench/docs/user-guide/) with its small two-file example.

The app works offline and does not need an account.

## Use the Engine without the desktop app

The Engine is an independent Python package with a command-line interface and Python API, for data stewards and developers who want to embed it in their own workflows. It requires **Python 3.11 or later**:

```bash
python -m venv .venv
source .venv/bin/activate        # Windows PowerShell: .venv\Scripts\Activate.ps1
python -m pip install "git+https://github.com/FAIRmorph/fairmorph-engine.git"
fairmorph-engine --help
fairmorph-engine handshake
```

Continue with the [first complete example](/engine/docs/user-guide/) — import a CSV, approve a mapping, run and verify a RUN, export a Data Package — and the [CLI and Python API reference](/engine/docs/api-reference/). Further details: [Engine installation](/engine/install/).

## Reproduce the real-data validation

The [CS-PHOC validation](/validations/) pins the public original data and an Engine revision, runs a verified technical RUN and independently audits the results against the source. The [reproduction guide](/validations/docs/cs-phoc-reproduction-and-results/) lists every step.

## Develop FAIRmorph

### Engine from source

```bash
git clone https://github.com/FAIRmorph/fairmorph-engine.git
cd fairmorph-engine
python -m venv .venv
source .venv/bin/activate
python -m pip install -e ".[dev]"
pytest
```

### Workbench from source

The Workbench is built with **Svelte 5 and Tauri 2**. Development requires Node.js 22+, pnpm, Rust/Cargo, the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) and a local Engine. Clone it as a **sibling directory** of the Engine:

```bash
git clone https://github.com/FAIRmorph/fairmorph-workbench.git
cd fairmorph-workbench
pnpm install --frozen-lockfile
pnpm check
pnpm tauri dev
```

If the Engine environment is not in the sibling directory, set `FAIRMORPH_ENGINE_PYTHON` to its Python executable. Some UI labels are still German.

### This website

The site uses Astro Starlight and pulls the current Markdown documentation of Engine, Workbench and Validations from their `main` branches on every build. Requirements: Node.js 24+, npm and Git.

```bash
git clone https://github.com/FAIRmorph/fairmorph.org.git
cd fairmorph.org
npm ci
npm run dev
```

Details on synchronisation and deployment: [website repository](https://github.com/FAIRmorph/fairmorph.org).
