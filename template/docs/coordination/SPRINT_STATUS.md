# SPRINT STATUS, {{ENTITY}}

> **The single source of truth for this repository's current state.** Every agent reads this at Step 3 of the sync system. If it contradicts your memory of the project, this file wins.
>
> **This file is always current, like `technical/canon/`: it says what is happening, what is blocked and what is next, and it is revised in place.** The week documents are the append-only record of what happened. **History does not accumulate here.** A closed item leaves this file and is recorded in the week document of the day it closed.

**Last updated:** {{DATE}} by **S0 CoordinationHub**, at the opening of this repository from template {{TEMPLATE_VERSION}}. ✅ **STAMPED CURRENT.**

**Active week:** [`{{WEEK_FILE}}`]({{WEEK_FILE}}).

---

## ▶ Read this first

**What this repository is, and what it is not.** The "is not" column is the load-bearing half: every recurring error in this family has been a conflation rather than a gap.

| Thing | What it is | What it is not |
|---|---|---|
{{READ_THIS_FIRST_ROWS}}

---

## Claim law

**Claim law lives in [`../foundation/CLAIM_LAW.md`](../foundation/CLAIM_LAW.md).** Read it in full at step 1 of every sync. **Proposed rules awaiting the Steward are listed here until ruled**, then move there.

*None proposed.*

---

## Priorities

{{PRIORITIES}}

---

## Live blockers

> **Only what is live.** Numbers are permanent identifiers and are never reissued; a gap means the item closed and is recorded in a week document. **New items continue from {{NEXT_BLOCKER}}.**

{{BLOCKERS}}

---

## Git state

*   **Remote:** {{REMOTE}}, private. **Branch:** `{{WORK_BRANCH}}`.
*   **Standing rule:** agents propose diffs, the Steward reviews, commits happen on approval.
*   ⚠ **Git runs from Windows or WSL once `.gitattributes` is committed and no text is stored with CRLF** (template 1.1). State which applies here.

---

## Archival state and cadence

*   `archive/` is empty. The first weekly rolls at the end of the active week's last day.

| Due | What |
|---|---|
| **End of {{WEEK_END}}** | Weekly roll of `{{WEEK_FILE}}` to `archive/weekly/`; open the next week document |
| **End of each month** | Month-end consolidation and the §4b review |
