# Technical Directory: Registry

**This directory is organized by what a document *is*, not by what it is *about*.** Topic tells you where to browse. Class tells you whether to trust it, and that is the question that matters when many people and agents work here over a long time.

## The four classes *(inherited)*

| Class | What it holds | The rule |
|---|---|---|
| **`canon/`** | The current truth about the system | **Always current.** Revised in place. If it is here, it is what we believe today. |
| **`ledger/`** | What happened, and when | **Append-only. Never revised once written.** Correcting a ledger entry means adding a new one. |
| **`corpus/`** | What we learned from outside | Immutable source nodes plus syntheses. **In this family the corpus is held by Lemma**, at `lemma/docs/technical/corpus/` beside this repository, and nowhere else. |
| **`method/`** | How we do the work | Always current. |

**The one discipline that makes this durable:** a document is either **append-only** or **always current**. There is no third state. The ambiguous middle is where rot lives, because a reader stops being able to tell whether they are looking at a plan, a record, or a belief.

**No file needs a status header.** The directory it sits in is the declaration.

**Citing the corpus:** use the APA 7th citation copied from `lemma/docs/technical/corpus/CITATIONS.md`. **Only a `ratified` entry may appear in an external artifact.**

## Adding something new *(inherited)*

1. **Ask which class it is**, before asking what it is about. If you cannot tell, it is probably canon, and if it has a date in the title it is probably a ledger entry.
2. **Canon gets revised, never duplicated.** No `_v2`, no `_final`, no `_new`.
3. **Ledger entries are dated in the filename** and never edited afterward.
4. **Update this registry** when you add a canon document.
5. **Archive, never delete.**
6. **Security audits go in `ledger/audits/`**, which is gitignored at directory level because they enumerate live vulnerabilities.

---

## The registry *(owned)*

### `canon/`

| File | What it is |
|---|---|
| `THREAT_MODEL_GROUNDING.md` | **The shared adversary base, A1 to A6, that every venture's threat model builds on.** Grounding only: `indelible.Imagery`'s 1G built it and each venture's security seat owns its own threat model |

### `ledger/`

| File | What it is |
|---|---|
| `2026-11-24_SITE_ARCHITECTURE_NOTE_TO_COBUILD.md` | **The note sent to the CoBuild website team** on how the indelible. website is built and why, what CoBuild can borrow, and how to approach a spatial story of the CoBuild Center |

### `method/`

Empty.
