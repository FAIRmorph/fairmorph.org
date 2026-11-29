---
title: Installation and development
description: Try the FAIRmorph desktop app, use the Engine on its own, reproduce the real-data validation or set up a development environment.
---

**FAIRmorph is a demonstrator** built for an application to Germany's Prototype Fund. You can install and try it, but it is not ready for productive use. The desktop app runs on **Windows and Linux**; the Engine also runs on **macOS**. A macOS desktop app is not part of the MVP.

## Try the desktop app

Download a package from the [Workbench v0.1.4 pre-release](https://github.com/FAIRmorph/fairmorph-workbench/releases/tag/v0.1.4). The Engine and the example data are bundled — you do not need Python.

| System | File | First start |
| --- | --- | --- |
| **Windows** (installer) | `FAIRmorph.Workbench_0.1.4_x64-setup.exe` | Installs for the current user, no admin rights needed. The package is not code-signed, so Windows SmartScreen may warn: choose *More info → Run anyway*. |
| **Windows** (portable) | `FAIRmorph-Workbench-windows-portable.zip` | Unzip and start `fairmorph-workbench.exe`. Same SmartScreen note. |
| **Linux** (Debian, Ubuntu) | `FAIRmorph.Workbench_0.1.4_amd64.deb` | `sudo apt install ./FAIRmorph.Workbench_0.1.4_amd64.deb` |
| **Linux** (other) | `FAIRmorph.Workbench_0.1.4_amd64.AppImage` | `chmod +x FAIRmorph.Workbench_0.1.4_amd64.AppImage`, then start it. |

**First steps:** enter your name, click *Start with the example* under *New project*, choose a project name and a location and create the project. The example is the published CS-PHOC seal census (CC0) with a prepared rule file in which one field, `pup_count`, is left open. Answer the questions about it, approve the prepared decisions, run, read the result and the audit, confirm the prepared dataset description and save a Darwin Core Archive. Then change the answer for empty cells and compare both runs. The [Workbench user guide](/workbench/docs/user-guide/#3-create-a-project) walks you through it with the expected figures.

**Your data:** the app works offline and needs no account. A project is a folder you choose; your original files are copied into it unchanged and are never modified. Known issue on Windows: a [console window can flash briefly](https://github.com/FAIRmorph/fairmorph-workbench/issues/17) at start.

## Use the Engine without the desktop app

The Engine is a Python package with a command-line interface and a Python API — for data stewards and developers who want to use FAIRmorph in their own workflows. It requires **Python 3.11 or later** and is tested on Linux, Windows and macOS (Apple Silicon):

```bash
python -m venv .venv
source .venv/bin/activate        # Windows PowerShell: .venv\Scripts\Activate.ps1
python -m pip install "git+https://github.com/FAIRmorph/fairmorph-engine.git"
fairmorph-engine --help
fairmorph-engine handshake       # prints Engine and contract versions
```

Next: the [first complete example](/engine/docs/user-guide/) — import a CSV, write and confirm a rule file, run and verify a RUN, export a Data Package and a Darwin Core Archive — and the [CLI and Python API reference](/engine/docs/api-reference/). Platform notes: [Engine installation](/engine/install/).

## Reproduce the real-data validation

The [validation](/validations/) runs the Engine on the public CS-PHOC Antarctic seal census and checks the result independently. The [reproduction guide](/validations/docs/cs-phoc-reproduction-and-results/) lists the pinned versions and every command.

## Develop FAIRmorph

Contributions are welcome — please read the [contribution guide](https://github.com/FAIRmorph/.github/blob/main/CONTRIBUTING.md) first.

### Engine

```bash
git clone https://github.com/FAIRmorph/fairmorph-engine.git
cd fairmorph-engine
python -m venv .venv
source .venv/bin/activate        # Windows PowerShell: .venv\Scripts\Activate.ps1
python -m pip install -e ".[dev]"
pytest
```

### Workbench

Requires Node.js 22+, pnpm, Rust/Cargo and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for your system. Clone the Workbench **next to** the Engine checkout above, so that it finds the Engine in `../fairmorph-engine/.venv`:

```bash
git clone https://github.com/FAIRmorph/fairmorph-workbench.git
cd fairmorph-workbench
pnpm install --frozen-lockfile
pnpm check
pnpm tauri dev
```

If the Engine lives elsewhere, set `FAIRMORPH_ENGINE_PYTHON` to the Python executable of its environment. Details: [Workbench installation](/workbench/install/).

### This website

The site uses Astro Starlight. Requirements: Node.js 24+, npm and Git.

```bash
git clone https://github.com/FAIRmorph/fairmorph.org.git
cd fairmorph.org
npm ci
npm run dev                      # http://localhost:4321/
```

Before every `dev` or `build`, the site fetches the current documentation of Engine, Workbench and Validations from their `main` branches (`npm run sync`). For a production build use `npm run build`, then `npm run preview`. Details: [website repository](https://github.com/FAIRmorph/fairmorph.org).
