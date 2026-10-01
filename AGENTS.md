# AGENTS.md

**The bootstrap file for any agent working in this repository, on any model, from any vendor, through any runtime.**

> **This repository is `indelible.`.** The root organization: the shared standard of business and technology every venture upholds, the unified website, the one brand kit, and the canonical template for every repository in the family. *(owned: the only line in this file that differs between repositories)*

---

## STOP. This file does not authorize you to do anything.

**It tells you where the instructions are, and it is deliberately short.** Everything that governs how work happens here lives in `docs/`, which is portable, vendor-neutral, and readable by anything that can open a file.

**Three facts, and then you go and read the real thing.**

### 1. There is a mandatory boot sequence and you have not run it

**Open [`docs/foundation/AGENT_PLAYBOOKS.md`](docs/foundation/AGENT_PLAYBOOKS.md) now and follow the six-step sync system in order.** It sends you to the foundation tier in full, then to your own role section, then to the current state, the active week, and your own task file. **Reading a few lines and starting to edit defeats the entire system.**

### 2. No agent commits without per-change approval

**Agents propose diffs. The C.I.C. reviews. Commits happen on approval.** There is no exception to this and it is not a formality. **Ask before every commit and push, and version only at the end of the day or at a major operational milestone** (C.I.C., 1 October 2026): one approval covers one commit set, never the rest of a session.

⚠ **Git runs from Windows or from WSL** (C.I.C., 1 October 2026), **in a repository whose committed `.gitattributes` carries the template's line-ending rule.** Without it, WSL git reads Windows line endings as changes and reports phantom modifications across the tree, so use Windows git only until it lands. **Each side keeps its own config: set the commit identity and the GitHub host aliases on both.**

### 3. Claim law binds you

**It lives in [`docs/coordination/SPRINT_STATUS.md`](docs/coordination/SPRINT_STATUS.md) under Claim Law. Read it every sync.** The one line to carry until you do:

> **Say only what you can prove. Everything else is roadmap or someone else's claim.**

**An agent that overclaims has failed, however good the work.**

---

## This repository belongs to a family

**`indelible.` is the root organization, and each venture is its own legal entity with its own repository and its own agent organization.** Lemma Cooperative is a separate entity with its own repository. **They share a method, not context.** The canonical copy of the method lives in `../indelible/template/`, and `docs/foundation/INHERITANCE.md` says which files here are inherited from it. **Do not edit an inherited file here; change the template and propagate** (METHOD §7).

**Adding a new runtime costs one small file** that points here, as `CLAUDE.md` does. **Do not let any loader grow into a container.**
