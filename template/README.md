# The `indelible.` repository template

**Version 1.3, 1 October 2026.** Built by S0 CoordinationHub at the Steward's direction, the day after one repository became six.

## What this is

**The skeleton every repository in the family starts from.** It gives a new entity the same documentation system and the same agent sync system that `indelible.Imagery` runs, with none of `indelible.Imagery`'s context. **The entity then goes in its own direction.**

**Why it exists.** Each entity is its own legal entity with its own repository and its own agent organization (Steward, 24 and 29 September 2026). Without a shared template, each would reinvent how to work, and the copies of the method would drift apart. That has already happened twice in this organization's history. **The full reasoning is METHOD §7**, in `docs/foundation/METHOD_TO_THE_MADNESS.md`.

## The rule that keeps it working

**This folder holds the one canonical copy of everything the family inherits.**

| Kind | Examples | Changed where |
|---|---|---|
| **Inherited** | `METHOD_TO_THE_MADNESS.md` in full; the sections of other files marked *(inherited)* | **Here first, then propagated** to every repository, byte for byte |
| **Entity-owned** | Guiding principles, roster and seats, claim law, sprint state, week documents, task files, canon, ledger | **In the entity's own repository only.** Never propagated |

**Never edit an inherited file or section in a single repository.** Change it here, raise the version below, propagate, and record the update in each repository's active week document. **A local edit to inherited text, however sensible, is how drift starts.**

## The family

**Cloned side by side in one parent folder**, so each reaches the others by a sibling path such as `../indelible/template/`.

| Repository | Entity | Template |
|---|---|---|
| `indelible` | The root organization. **Holds this template** | 1.3 |
| `indelible.Imagery` | Deepfake prevention for insurance carriers. **The origin of the method** | 1.3 |
| `indelible.Infrastructure` | Spatial reconstruction and analysis, with an environmental remote-sensing path | 1.3 |
| `indelible.Systems` | AI coordination and constraint | 1.3 |
| `indelible.Media` | Personally owned content creation and distribution. Dormant | 1.3 |
| `lemma` | Lemma Cooperative. **A separate legal entity, not a venture.** It takes the method; whether the shared standard binds it is awaiting the Steward (METHOD §7) | 1.3 |

## Opening a new repository from the template

1. **Copy `root/` to the repository root** and `docs/` to `docs/`. **Merge rather than overwrite** any `.gitignore` or `README.md` already there.
2. **Replace every `{{...}}` marker.** Each is a fact about the entity that the template cannot know. **Leave a section's instructions in place until the entity has written it**; an empty section that says it is empty is honest, and one that looks finished is not.
3. **Fill `docs/foundation/INHERITANCE.md`** with the template version taken and the date.
4. **Open the first week document** from `docs/coordination/WEEK_OF_TEMPLATE.md`, named for the Monday of the current week, and record the opening in it. **Do not copy `WEEK_OF_TEMPLATE.md` itself.**
5. **Seat S0 only.** Every other seat is opened when the work needs it, on the Steward's direction (METHOD §7, Opening a seat).
6. **Add the repository to the family table above.**
7. **Propose the file list to the Steward for commit.** Agents do not commit.

## Taking an update

Compare each inherited file and section in the repository against this folder. **Where they differ, the repository takes this folder's text.** Then update `INHERITANCE.md` and record the update in the active week document. **The month-end review checks this** (METHOD §4b, check 6).

## Files

| Path | Kind | What it is |
|---|---|---|
| `root/AGENTS.md` | Inherited, with one owned line | The vendor-neutral bootstrap every agent reads first |
| `root/CLAUDE.md` | Inherited | A two-line loader for one vendor's tooling. **Must never grow into a container** |
| `root/LICENSE` | Owned: the holder | All rights reserved. **The holder is the Steward's decision with L1 and L2** |
| `root/.gitattributes` | Inherited | Line endings stored as LF, so Windows git and WSL git agree |
| `root/.gitignore` | Inherited lines, merged | The directory-level rule that keeps security audits out of git |
| `docs/README.md` | Owned, seeded | The documentation front door |
| `docs/foundation/METHOD_TO_THE_MADNESS.md` | **Inherited in full** | How the system works |
| `docs/foundation/AGENT_PLAYBOOKS.md` | Inherited sync system and shared knowledge; owned roster | The sync system, and the entity's seats |
| `docs/foundation/GUIDING_PRINCIPLES.md` | Owned, skeleton | The entity's own constitution |
| `docs/foundation/CLAIM_LAW.md` | Owned, skeleton | What may be said about the entity, and what may not. Read at step 1 of every sync |
| `docs/foundation/INHERITANCE.md` | Owned | Which files are which, and the version taken |
| `docs/coordination/SPRINT_STATUS.md` | Owned, skeleton | The single source of truth for current state |
| `docs/coordination/WEEK_OF_TEMPLATE.md` | Pattern only | Copied to open each week document |
| `docs/coordination/tasks/S0_coordination_hub.md` | Owned, seeded | S0's task file |
| `docs/technical/README.md` | Inherited class rules; owned registry | The document-class registry |
| `docs/archive/README.md` | Inherited | The archival process, and the three calendar classes |

## Version history

| Version | Date | What changed |
|---|---|---|
| 1.3 | 1 October 2026 | **"Steward" replaces "C.I.C."** for the human who sets the mission, rules on proposals and approves every commit and deploy; records written before keep the old name. **Claim law moves to `docs/foundation/CLAIM_LAW.md`**, out of the sprint file, and joins step 1 of the sync system. Changed: METHOD §1, §3 and §5, the sync system and General Shared Knowledge, `root/AGENTS.md`, the `SPRINT_STATUS.md` and `GUIDING_PRINCIPLES.md` skeletons; added the `CLAIM_LAW.md` skeleton |
| 1.2 | 1 October 2026 | **The commit cadence** (Steward): ask before every commit and push; version at the end of the day or at a major milestone. **And the download-marker ignore rule** becomes `*Zone.Identifier`, since Windows git never matched the colon form. Changed: `root/AGENTS.md`, General Shared Knowledge, `root/.gitignore` |
| 1.1 | 1 October 2026 | **The git rule relaxed** (Steward): git may run from Windows or WSL in a repository whose committed `.gitattributes` carries the line-ending rule, with identity and host aliases set on both sides. Changed: `root/AGENTS.md`, General Shared Knowledge in `AGENT_PLAYBOOKS.md`, and the Git state line of the `SPRINT_STATUS.md` skeleton |
| 1.0 | 30 September 2026 | Created from `indelible.Imagery`'s documentation system. METHOD gained §7 (inheritance across a family) and §4b check 6 in the same act |
