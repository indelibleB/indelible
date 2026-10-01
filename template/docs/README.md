# {{ENTITY}} Documentation

**The documentation system for `{{ENTITY}}`**, run on the family method (template {{TEMPLATE_VERSION}}). **Agents start at [`../AGENTS.md`](../AGENTS.md)**, which sends them into the sync system.

## The tiers

| Directory | Purpose |
|---|---|
| **[foundation/](foundation/)** | **Tier 1, the *what* and *why*.** `GUIDING_PRINCIPLES.md` (this entity's constitution), `METHOD_TO_THE_MADNESS.md` (how the system works, inherited), `AGENT_PLAYBOOKS.md` (the sync system and the seats), `INHERITANCE.md` (which files are inherited) |
| **[coordination/](coordination/)** | **Tier 2, the active brain.** `SPRINT_STATUS.md` (always current), the active `WEEK_OF_*.md` (append-only), and `tasks/`, one file per seat |
| **[technical/](technical/)** | **Tier 3, organized by document class:** `canon/` (always current), `ledger/` (append-only), `method/` (how we work). See [technical/README.md](technical/README.md) |
| **[archive/](archive/)** | **The historical record:** `weekly/`, `monthly/`, `yearly/`. See [archive/README.md](archive/README.md) |

## Repository layout

> {{LAYOUT}} *(owned: describe what is in this repository beyond `docs/`, and keep it true)*

**Security audits, if any are ever written here, go in `docs/technical/ledger/audits/`, which is gitignored at directory level.**
