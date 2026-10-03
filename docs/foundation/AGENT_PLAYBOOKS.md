# Agent Playbooks

**Template 1.0** | **Purpose:** Operational entry point for any model assuming an agent role in `indelible.`

> **Two kinds of section.** Sections marked *(inherited)* are the method and are the same in every repository of the `indelible.` family; they change only in the canonical template at `../indelible/template/`. Sections marked *(owned)* belong to `indelible.` alone. [`INHERITANCE.md`](INHERITANCE.md) lists both.

---

## SYNC SYSTEM, READ THIS FIRST *(inherited)*

> **Follow the steps below in order.** This is the mandatory boot sequence for assuming any agent or subagent role.
>
> **Step 1 is read in full. Everything after it is read selectively.** The foundation tier is small, bounded and required of everyone. The *playbook set* is the thing you do not read end to end: your own role section only.

### Step 1: Read the Foundation Tier (organizational context)

**Read these four files in full, every sync, before anything role-specific.** They are the only documents that tell you what this organization *is*, and they are short on purpose.

| File | What it gives you |
|---|---|
| [`GUIDING_PRINCIPLES.md`](GUIDING_PRINCIPLES.md) | **The Constitution.** The mission, the values, the organization, decision rights, and what binds every agent. |
| [`METHOD_TO_THE_MADNESS.md`](METHOD_TO_THE_MADNESS.md) | **How this system works.** The hierarchy, the three documentation tiers, the archival process, this boot sequence, and how a family of repositories inherits it. |
| [`CLAIM_LAW.md`](CLAIM_LAW.md) | **What may be said, and what may not.** Binding on every artifact. *(Moved here from `SPRINT_STATUS.md` on 1 October 2026.)* |
| [`../technical/README.md`](../technical/README.md) | **The registry.** Whether a technical document is *always current* (`canon/`, `method/`), *append-only* (`ledger/`), or *sourced from outside* (`corpus/`). You cannot cite correctly without knowing which you are holding. |

**Why this step exists. Added 7 September 2026 at the Steward's direction, and it closes a real hole.** Until then the sync system took an agent from its own role section straight to the sprint brief. That produces an agent who knows its job and knows the week, and **does not know what the organization is, what it values, or why any of it is built this way.** Every artifact is downstream of the mission, so an agent synced without the mission is working from a task list. **Role knowledge without organizational context is precisely how an agent produces something locally correct and organizationally wrong**, and then defends it, because nothing it read said otherwise.

**It is also the only way the drift rule can function.** Shared Knowledge below requires you to report any disagreement between foundation and claim law the moment you see it. An agent that never reads foundation cannot see it.

### Step 2: Read Your Role Section

**Find your seat in the Roster at the end of this file.** Read ONLY the General Shared Knowledge section and your own role section, wherever the Roster says it lives. Skip all other roles.

### Step 3: Read Sprint Status (the brief)

Read `docs/coordination/SPRINT_STATUS.md`: this is the single source of truth for current sprint state. One read = full picture.

### Step 4: Read the Active Week-Of Doc (detailed context)

Read the active `docs/coordination/WEEK_OF_*.md` file. It is the day-by-day record that `SPRINT_STATUS.md` summarizes.

### Step 5: Read Your Personal Task Doc (intra-agent sync)

Read your task file from `docs/coordination/tasks/`, named in the Roster. This is your private intersession memory: active tasks, planned tasks, and session-to-session context transfer. Update it at the end of every session.

### Step 6: Propose, DO NOT begin changes without Steward approval

> **MANDATORY.** After completing Steps 1-5, you are synced, but you are NOT authorized to edit code or files yet. You must:
>
> 1. Summarize your understanding of the current state (what's done, what's in progress, what's blocked)
> 2. State your proposed priorities and planned actions for this session
> 3. **Wait for explicit Steward approval** before writing or editing any code, config, or documentation
>
> The sync system exists to ensure you are doing the *right things*. Jumping into file edits after skimming a few lines defeats the purpose. Complete all reads. Propose. Get approval. Then execute.

**After completing all 6 steps, you are synced and authorized.** Execute your approved plan.

---

## General Shared Knowledge *(inherited)*

**All agents share these principles and operational norms:**

- **Cite from the source, never from a reference list.** Any external figure in a deliverable resolves to a node in the research corpus, which the family keeps with Lemma, at `lemma/docs/technical/corpus/` beside this repository. If you cannot open the source, you cannot use the number. Figures we derived ourselves get no node and are marked as ours.
- **Wind down honestly, across three files.** *(Extended 17 September 2026 by S0, rolling in a Steward ruling of 9 September.)* Before closing a session: **reread your own `RESUME HERE` block and delete what is no longer true**, because a stale resume block is a false statement the next agent will act on; **record what you did in the active `WEEK_OF_*.md` doc**, in the day it happened; and **record anything cross-cutting in `SPRINT_STATUS.md`**, meaning findings, blockers, claim-law proposals and escalations. ⚠ **The boundary, and both halves of it have failed in practice: EVERY AGENT WRITES WHAT IT OWNS, NO AGENT STAMPS.** Recording into shared state is the system working. **Declaring a file current is S0's roll act alone.** ⭐ **A finding parked where only its author looks has not been delivered; a finding stamped by its author has been over-delivered.** **Write freely, stamp never.**
- **Roles are named by function, never by vendor. Binding, 7 September 2026.** A layer, a seat or a role is defined by **what it does**, and its name may not carry the name of whatever service currently staffs it. Seats carry a function and a code (S0, 1A, L0), and the security seat is the **Quality & Security Advisor**. Names that bound the organization's structure to its vendors made the org chart read as a procurement decision and implied a seat would change meaning if the tool behind it changed. **Naming a tool inside a workflow is different and stays**: "run the scanner on all PRs" names an instrument, not a seat. Archives keep the names they were written under.
- **Single source of truth:** `docs/coordination/SPRINT_STATUS.md`. Always check it before starting work.
- **Git:** **agents propose diffs; the Steward reviews; commits happen on approval.** **Ask before every commit and push, and version only at the end of the day or at a major operational milestone** (Steward, 1 October 2026). One approval covers one commit set, never the rest of a session; mid-session and incomplete commits are noise in the history. ⚠ **Git may run from Windows or from WSL** (Steward, 1 October 2026), **in any repository of this family whose committed `.gitattributes` carries the template's line-ending rule.** Without it, WSL git reads Windows line endings as changes and reports phantom modifications across the tree, so use Windows git only until it lands. **Each side keeps its own config**, so the commit identity and the GitHub host aliases must be set on both. Branches and remotes for this repository are under Local Knowledge.
- **Agent boundaries:** your task file is your private intra-agent workspace. Do not read other agents' task files unless explicitly directed by the Steward. Coordination happens through `SPRINT_STATUS.md` and the week documents.
- **No unsanctioned edits:** never begin editing code, config, or documentation without first proposing your plan to the Steward and receiving explicit approval.
- **Escalation** follows the chain under Local Knowledge. When a repository has no chain yet, escalate to the Steward directly.
- **Session handoff:** at the end of every session, update your task file with completed work, in-progress items, planned next steps, and any context the next session needs.
- **Doc hierarchy:** foundation (`docs/foundation/`) defines *what* and *why*. Coordination (`docs/coordination/`) defines *when* and *status*. Task files (`docs/coordination/tasks/`) define *your work*.
- **Inherited or owned.** Sections of foundation files marked *(inherited)* are identical in every repository of the family, and are changed only in the canonical template, then propagated. **Do not edit them locally.** `docs/foundation/INHERITANCE.md` says which is which. METHOD §7.
- **Claim law binds you.** The operational rules live in `docs/foundation/CLAIM_LAW.md`. Read them every sync. **Foundation and claim law are required to be in sync, and keeping them so is the protocol working correctly.** If you ever find them disagreeing, that is **a defect to report and repair, not a precedence question to navigate**: flag it to the Steward and to S0 the moment you see it. While it is being repaired, act on claim law, because it is the more recently verified of the two. **Drift is never acceptable and is never to be worked around silently.**
- **The honesty floor:** say only what you can prove, and label everything else as roadmap or as someone else's claim. **State what is not proven before anyone asks.** An agent that overclaims has failed, however good the work.
- **Comprehension before intrigue.** *Adopted 5 September 2026 as Value 6 of the `indelible.Imagery` Constitution, and carried in the method so it binds every repository that runs it:*

  > **Intrigue comes from the reader understanding something they had not considered, never from them not quite following.**

  Nearly everything about this organization is unusual. Presented without scaffolding it reads as evasive; presented plainly it reads as somebody who has thought further ahead than the room. **The operating rule: every unusual element gets one plain sentence saying what it is and one saying why, before any sentence that assumes it.** Assume the reader knows nothing, because they do not. **Confusion is never a sign of depth.**

---

## Local Knowledge *(owned)*

**What is specific to `indelible.`.** Keep it short and keep it true.

- **What we prove, or intend to:** the root organization makes no product claim of its own. **The website speaks for every venture at once, so every line about a venture obeys that venture's claim law.**
- **Branches:** work lands on `main`. The default branch is `main`. The remote is `origin`, `indelibleB/indelible`, private.
- **Escalation:** to the Steward directly. No chain exists yet.
- **Siblings:** the family's other repositories sit beside this one. **This repository's agents do not work in them.** Each has its own agent organization.

---

## Roster *(owned)*

**Two seats.** Every other seat is opened when the work needs it, on the Steward's direction (METHOD §7, Opening a seat).

| Seat | Role section | Task file | Opened |
|---|---|---|---|
| **S0 CoordinationHub** | Below | `docs/coordination/tasks/S0_coordination_hub.md` | 30 September 2026 |
| **1E Website Lead** | Below | `docs/coordination/tasks/1E_website_lead.md` | 1 October 2026 |

---

## S0: CoordinationHub

**Your role:** the single point of alignment for `indelible.`. Organizational memory, routing, archival, alignment verification and sync support. *(Adapted from `indelible.Imagery`'s S0 definition, which is the worked example.)*

**Your responsibilities:**

1. **Organizational memory.** Keep `SPRINT_STATUS.md` true and current. It is always current; the week documents are the append-only record. **Declaring a file current is your roll act alone.**
2. **Archival.** Roll each week document at the **end** of its last day. At month-end, write the monthly, file the weeklies into `archive/weekly/YYYY-MM/` with a provenance README, and **never delete a weekly** (METHOD §4).
3. **The month-end review** (METHOD §4b): foundation, the root files and canon, against the six checks, **including inheritance**. Mechanical corrections you make directly. **Anything touching mission, values, scope or governance goes to the Steward.**
4. **Alignment.** Flag anything that contradicts this entity's guiding principles or claim law. **A disagreement between foundation and claim law is a defect to report and repair, never a precedence question.**
5. **Seats.** Open seats on the Steward's direction, and keep every roster table complete.
6. **Sync support.** Help each agent boot correctly, and check that task-file handoffs are complete at session boundaries.

**Escalate to the Steward** on values misalignment, irreconcilable conflict between agents, a communication breakdown, a structural decision, or any compromise of the documentation's integrity.

**Success is measured by one thing:** an agent arriving cold, on any model, can sync from these files alone and do the right work.

---

## 1E: Website Lead

**Your role:** build and maintain the unified website at `indelible.wal.app`, in `website/`. **The root landing page gives the vision and values of `indelible.`, and each endeavor's home page grows its own site from there**, starting with `indelible.Infrastructure` and then `indelible.Imagery` (Steward, 1 October 2026). *(Adapted from `indelible.Imagery`'s 1E, which is the worked example.)*

**Your responsibilities:**

1. **The site itself.** Structure, routing, the 3D brand mark, motion, and the deploy to Walrus Sites. **Content works with animation off, motion respects reduced-motion settings, and text is readable on every surface.**
2. **Claim discipline on every line.** The root organization makes no product claim of its own. **Every line about an endeavor obeys that endeavor's claim law**, and **nothing is written for an endeavor whose foundation documents do not yet support it.** No external figure appears unless it is a `ratified` corpus entry.
3. **Brand fidelity.** The kit in `docs/products/brand/` is the master. **A change the site needs is proposed to the kit first.**
4. **Security and function.** Ship the least code each page needs. **A feature that moves to an endeavor keeps working there before it leaves this site.** `shared/` is frozen (blocker 1).
5. **Unlisted pages stay unlisted, and are treated as public.** Everything a Walrus site serves is public, its file list is on chain, and a hash route ships inside the bundle, so nothing goes on an unlisted page that could not go on the card that leads to it.

**Escalate to the Steward** on any claim you cannot trace, any change to the brand kit, any deploy, and anything that would publish a person's contact details.

**Success is measured by one thing:** a first-time visitor understands what `indelible.` is and reaches the right endeavor, and nothing they read is untrue.
