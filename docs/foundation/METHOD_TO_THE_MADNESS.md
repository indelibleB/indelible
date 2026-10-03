# The Method to the Madness: Designing an Agentic Organization

This document serves as a blueprint for implementing the highly structured, hybrid human-AI organizational framework developed during this project. 

It is designed to be easily adoptable by other developer teams or solo founders looking to scale their capabilities using specialized, autonomous AI agents.

---

## 1. The Core Philosophy: "Agents as Specialists, Founder as Steward"

The foundational principle of this organizational design is moving away from treating AI as a "general chat interface" and instead treating it as an **organization of specialized employees**. 

*   **The Founder (Human):** Does not write everyday code or manage micrologistics. The Founder acts as the *Steward of the Mission*, **and these documents call the role the Steward**: the human who sets the mission, rules on agent proposals, and approves every commit and deploy. *(Called the "C.I.C." until 1 October 2026; records written before then keep that name.)* They set the vision, define the constraints (via Guiding Principles), make high-level strategic pivots, and approve agent proposals.
*   **The Agents (AI):** Are *Force Multipliers*. They are highly constrained, role-specific "sub-agents" that execute with excellence within their domain (e.g., Mobile Lead, Security Lead, Blockchain Lead).

To make this work, the system cannot rely on the AI's short-term context window. It must rely on a **File-System-Based Memory and Coordination Protocol.**

---

## 2. The Organizational Hierarchy

Create a clear, rigid hierarchy. Here, this is structured across three layers:

*   **Strategic Layer (S0-S7):** CoordinationHub (S0), Product & Engineering Liaison (S1), Customer Discovery & Validation Lead (S2), Business & Strategy Lead (S3), Content & Communications Lead (S4), Social Entrepreneurship Research Lead (S5), Grants, Fellowships & Opportunities Agent (S6), Lemma Liaison (S7).
*   **Engineering Layer (1A–1G):**
    *   `1A`: Mobile Lead
    *   `1B`: Backend/Blockchain Lead
    *   `1C`: Storage/Infrastructure Lead
    *   `1D`: Security/Quality Lead
    *   `1E`: Website Lead
    *   `1F`: Marketplace Lead
    *   `1G`: Research & Dev Lead (Dedicated engineer for S5's research programming/validation needs)
    *   Executive Engineer (Orchestrator)
    *   Quality & Security Advisor
*   **Legal Layer (Legal Team Agents, L0–L6):** Legal Counsel Lead (L0), IP Agent (L1), Global Entity Formation & Licensing (L2), Emerging Technology & AI Law (L3), Data Privacy & Security Compliance (L4), Contribution-Based Governance & Constitutional Law (L5), Regulatory & Policy Advocacy (L6).

**How to Adopt:** Define your specific project's necessary roles. Create an explicit `GUIDING_PRINCIPLES.md` and an `AGENT_PLAYBOOKS.md` document (split by layer for large teams) that defines exactly what each of these roles does, their daily inputs, their expected outputs, and their escalation paths. 

---

## 3. The 3-Tiered Documentation Protocol

The magic of this system happens in the documentation hierarchy. AI agents easily forget or get confused in long chats. The solution is to force them to read their state from the file system *before* they do anything else.

Organize your `/docs` folder into three rigid categories:

### Tier 1: Foundation (The *What* and *Why*)
Files that rarely change. They define the rules of the game.
*   `GUIDING_PRINCIPLES.md`: The mission, the target market, the non-negotiable values (e.g., "Truth Above All," "No single point of failure").
*   `AGENT_PLAYBOOKS.md`: The operational entry point mapping out the exact responsibilities of every agent.
*   `METHOD_TO_THE_MADNESS.md`: This document describing the organizational structure.
*   `CLAIM_LAW.md`: What may be said about the entity in any artifact, and what may not. **Always current, and binding on every agent.** *(Moved here from `SPRINT_STATUS.md` on 1 October 2026: a standing rule does not belong in the active workspace.)*

### Tier 2: Coordination (The *Active Brain*)
Files that change daily/weekly. This is the shared working memory.
*   `SPRINT_STATUS.md`: The single most important file. A high-level, one-page summary of what is currently happening, what is blocked, and what is next.
*   `WEEK_OF_YYYY_MM_DD.md`: The detailed, day-by-day log of the current sprint. Agents append their progress here.
*   `coordination/tasks/`: The intersession memory per agent (e.g., `1A_mobile_liaison.md`). When an agent "spins down" at the end of a session, they MUST write their active state here.

### Tier 3: Technical & Archival (The *Long-Term Memory*)

**Organized by what a document *is*, not by what it is *about*.** Topic tells you where to browse. **Class tells you whether to trust it**, and that is the question that matters when many people and agents work in one repository over a long time.

| Directory | What it holds | The rule |
|---|---|---|
| **`technical/canon/`** | The current truth about the system | **Always current.** Revised in place. |
| **`technical/ledger/`** | What happened, and when | **Append-only. Never revised once written.** |
| **`technical/corpus/`** | What we learned from outside | Immutable source nodes plus syntheses |
| **`technical/method/`** | How we do the work | Always current |
| `archive/` | The historical record | See the Archival Process below |

**The one discipline that makes this survive many hands: a document is either append-only or always current. There is no third state.** The ambiguous middle is where rot lives, because a reader loses the ability to tell whether they are looking at a plan, a record, or a belief.

**Consequence worth stating: no per-file status headers are needed.** The directory is the declaration. That is why this scheme is cheap to maintain, and cheap maintenance is the only kind that survives decades.

**`technical/README.md` is the registry** and is maintained by hand, on the same pattern as `products/README.md`.

**How to adopt:** the classes generalize. Any project accumulating documents over years needs to separate the things that are revised from the things that are appended, and to make that distinction visible in the path rather than in the reader's memory.

---

## 4. The Archival Process

To keep the `coordination/` directory clean and focused solely on active tasks, coordination documents age out chronologically into an indefinitely scalable archive system:

1. **Weekly Roll-Over:** When a calendar week concludes, the active `WEEK_OF_[DATE].md` document(s) (both parts if applicable) are moved from `coordination/` into `archive/weekly/`.
2. **Monthly Consolidation:** The weekly documents live as independent files in `archive/weekly/` until exactly 4 weeks have accumulated. Once the 4th week concludes, those 4 documents are rolled and synthesized into a single monolithic document (e.g., `MONTH_OF_MARCH.md`) which is moved into `archive/monthly/`.
   *   **A week that straddles two months belongs to the month holding most of its days.** `WEEK_OF_AUGUST_31.md` runs to 6 September, so its August day is consolidated into August and the week itself counts toward September.
3. **Weekly Preservation (MANDATORY, and it is the step that was missing).** **Consolidating a month is not finished until its weeklies are moved into a dated subfolder** named `archive/weekly/YYYY-MM/`, with a `README.md` recording their provenance. **The weeklies are never deleted.**
   *   **The synthesis does not replace the primary record.** A monthly is written from the weeks and routinely drops day-level detail. The weeks are what was actually written at the time; the monthly is what we later said about them. **Destroying the first to tidy up around the second is the single worst thing this archive can do.**
   *   **Keeping the root free of consolidated months is also what makes the "4 weeks accumulated" trigger readable at a glance.** A root holding two months at once makes the next consolidation ambiguous.
   *   **This was not a rule before 7 September 2026, and the cost is on the record.** The March and June weeklies were deleted when their monthlies were written, in commits `dbc0a9f`, `c805732` and `114075d`. **All nine were recovered from git history on 7 September and filed into `2026-03/` and `2026-06/`.** They would not have been recoverable had the repository ever been rewritten. **May and July weeklies were never created at all**, so those two monthlies have no primary record behind them and never will.
4. **Yearly Consolidation:** Following the exact same methodology, when 12 monthly documents accumulate, they are rolled into a single yearly archive in `archive/yearly/`.

This ensures newcomers or deep divers can explore the project's history with an abundance of clarity without cluttering the active workspace. **The archive is only as good as its oldest surviving primary document, which is why step 3 is not optional.**

### 4b. The Foundation and Canon Review (mandatory, at every month-end consolidation)

*Adopted 5 September 2026, on S0's recommendation, at the Steward's direction. Extended the same day to cover technical canon.*

**Coordination ages out on a cadence. Archival has a cadence. Foundation had none, and that asymmetry is a structural defect.** It allowed the Constitution to sit six months out of date, contradicting binding claim law, while every document downstream of it was diligently maintained. **An agent syncing correctly was being taught the wrong rules by the document it was told to align to.**

**The fix: S0 performs a foundation review as part of every monthly consolidation**, at the same moment the archival pass already forces a look at the whole picture.

The review checks the Tier 1 documents (`GUIDING_PRINCIPLES.md`, `METHOD_TO_THE_MADNESS.md`, and all `AGENT_PLAYBOOKS*.md`) **plus the repository-root surfaces, `AGENTS.md`, `CLAUDE.md` and `README.md`**, against current state, for:

1. **Claim-law agreement.** Foundation and claim law must state the same rules. **Any disagreement is a defect to repair on the spot**, escalated to the Steward. It is not a precedence question and is never worked around silently.
2. **Retired names and retired phrases.** Venture names, mark names, and any phrase pairing a hardware word with a truth word.
3. **Capability claims stated in the present tense** that describe undeployed work.
4. **Operational instructions that would misdirect an agent**: branch names, file paths, escalation chains, role rosters.
5. **Roster completeness.** Every agent role appears in every table, hierarchy and diagram.
6. **Inheritance.** *(Added 30 September 2026.)* In a repository that belongs to a family (§7), every inherited file matches the canonical template at the version recorded in `INHERITANCE.md`, and nothing entity-owned has been overwritten by a propagation. **A mismatch is drift, and the repair is to change the template first and propagate, never to edit the local copy.**

**The repository root is in scope, and it was added on 8 September 2026 because leaving it out had already cost something.** `CLAUDE.md` and `README.md` sit outside every tier this document defines, which is exactly why two careful sweeps missed them. The 5 September foundation refresh and the 7 September vendor-neutrality sweep were both scoped to `docs/`, and **neither reached the root**, where `CLAUDE.md` had sat unmaintained since 11 March: a retired venture name, all three retired vendor-named constructs, thirteen dead documentation paths, and six branch assignments for branches that never existed. **It loads at the start of every session in this repository, before the sync system runs, and it never mentioned the sync system.**

**The lesson generalizes past this one file. A sweep is only as good as its stated boundary**, and a boundary nobody has written down will be drawn around whatever felt like the subject. **When you scope a review, name what is outside it and say why**, because the documents that belong to no tier are the ones that rot longest.

**Technical canon is reviewed in the same pass**, against the same five checks, because it drifts for exactly the same reason: it is always-current by declaration and therefore silently wrong the moment it stops being maintained. **S0 runs it; 1D or the Executive Engineer is consulted on the technical half**, since accuracy there requires someone close to the code.

**Findings go into S0's task file and the month's archive.** Corrections that are purely mechanical (names, paths, rosters) S0 makes directly. **Anything touching mission, values, scope or governance is proposed to the Steward and never changed on agent authority**, per the Constitutional Amendments row of the governance table.

**One check that exists because it was learned the hard way.** When any document moves, **verify that `.gitignore` patterns still match.** On 5 September 2026 the technical reorganization moved two security audit files out from under a path-specific ignore rule, silently exposing live vulnerability findings in a repository with an external teammate remote. **Ignore rules are now directory-level rather than path-specific**, and a move is not complete until `git check-ignore` has confirmed the protection survived it.

---

## 5. The Mandatory "Sync & Propose" Boot Sequence

To prevent AI agents from going off the rails and rewriting half the codebase based on a vague prompt, mandate a strict boot sequence.

Before *any* agent is allowed to execute file edits, they must execute the following sequence:

1.  **Read Foundation:** Read the foundation tier in full: `GUIDING_PRINCIPLES.md` (the Constitution), this document, `CLAIM_LAW.md` (what may be said), and `docs/technical/README.md` (the document-class registry). **Added 7 September 2026.** An agent that reads only its role and the sprint brief knows its job and the week, and does not know what the organization is or why it is built this way. **That agent produces work that is locally correct and organizationally wrong.** The tier is deliberately small so that reading all of it is cheap.
2.  **Read Role:** Check `AGENT_PLAYBOOKS.md` for their specific domain.
3.  **Read State:** Read `SPRINT_STATUS.md`, the active week-of doc (`docs/coordination/WEEK_OF_*.md`), and their personal task file (`coordination/tasks/1X_liaison.md`).
4.  **Propose:** Summarize their understanding to the Steward via a notification/message, state exactly what they plan to execute, and wait.
5.  **Wait for the Steward's Approval:** The Steward must explicitly approve the proposal before the agent writes a single line of code.
6.  **Wind Down, and it covers THREE files rather than one.** *(Extended 17 September 2026 by S0. The Steward accepted the three-file version on 9 September and the rollup never happened, so this step described one file while practice used three for eight days. Flagged by 1G at Step 1 in two consecutive sessions.)*

    Before closing a session, the agent:

    *   **Rereads its own `RESUME HERE` block in `coordination/tasks/` and deletes what is no longer true.** Adopted 7 September 2026. A resume block is a promise to the next agent about the current state; carrying a closed item forward is not tidiness debt, **it is a false statement that the next session will act on.**
    *   **Records what it did in the active `WEEK_OF_*.md` doc**, in the day it happened.
    *   **Records anything cross-cutting in `SPRINT_STATUS.md`**: findings, blockers, claim-law proposals, escalations, and anything another agent needs.

    **⚠ And the boundary, which has to be stated alongside it, because getting it wrong in either direction has already cost this organization something.**

    **EVERY AGENT WRITES WHAT IT OWNS. NO AGENT STAMPS.** Recording into shared coordination state is any agent's job and is the system working. **Declaring a file current is S0's roll act alone.**

    **Both halves have failed in practice, in opposite directions, within a month.** **On 8 September S4 recorded correctly and then also stamped, which was the overreach**; S0 reviewed the content, adopted all of it unchanged, and took only the stamp back. **In early September 1G made the mirror-image error**, reading the rule as "S0 writes" when it says "S0 stamps", and parked thirteen items in its own task file where no other agent would ever have seen them. ⭐ **A finding parked where only its author looks has not been delivered**, and a finding stamped by its author has been over-delivered. **Write freely, stamp never.**

    **The boot sequence is only trustworthy if the wind-down is disciplined.**

---

## 6. Example Directory Architecture

If you are starting a new project and want to adopt this structure, use this boilerplate template:

```text
docs/
├── foundation/          # The immutable rules & structure
│   ├── GUIDING_PRINCIPLES.md
│   ├── AGENT_PLAYBOOKS.md              (Index & shared knowledge)
│   ├── AGENT_PLAYBOOKS_STRATEGIC.md    (S0-S7 playbooks)
│   ├── AGENT_PLAYBOOKS_ENGINEERING.md  (1A–1G playbooks)
│   ├── AGENT_PLAYBOOKS_LEGAL.md        (L0–L6 playbooks)
│   └── METHOD_TO_THE_MADNESS.md
├── coordination/        # The active brain
│   ├── SPRINT_STATUS.md     (Current daily snapshot)
│   ├── WEEK_OF_CURRENT.md   (Active weekly log)
│   └── tasks/               (Intersession memory per agent)
│       ├── S0_coordination_hub.md
│       ├── S1_product_engineering.md
│       ├── ...S2–S6...
│       ├── 1A_mobile_lead.md
│       ├── 1B_backend_lead.md
│       ├── ...1C–1G...
│       ├── L0_legal_counsel_lead.md
│       ├── L1_ip_agent.md
│       └── ...L2–L6...
├── archive/             # The long-term memory
│   ├── weekly/              (Holds max 4 weeks)
│   ├── monthly/             (Holds max 12 months)
│   └── yearly/              (Indefinite historical record)
└── technical/           # Organized by document CLASS, not by topic
    ├── README.md            (The registry. Maintained by hand.)
    ├── canon/               ALWAYS CURRENT. Revised in place.
    │   ├── ARCHITECTURE.md
    │   ├── THREAT_MODEL.md
    │   └── ...              (design, security posture, open research)
    ├── ledger/              APPEND-ONLY. Never revised once written.
    │   ├── DECISIONS.md         (The ADR log)
    │   ├── audits/              (Dated. Gitignore at DIRECTORY level.)
    │   └── troubleshooting/     (Dated debugging-loop records)
    ├── corpus/              Gathered external knowledge
    │   ├── sources/             (Immutable nodes, clustered by theme)
    │   ├── syntheses/
    │   └── INDEX.md             (Generated)
    └── method/              How the work is done
```

**The rule that makes the technical tier durable: every document is either append-only or always current, and the directory says which.** No per-file status headers, no `_v2` or `_final` suffixes, and no third category. A reader should never have to open a file to learn whether they can trust it.

**Two warnings from experience, both earned on 5 September 2026:**

1. **Moving documents breaks links.** Do the move and the link-integrity pass as one operation, and verify every rewritten path resolves to a file that exists.
2. **Moving documents can break `.gitignore`.** A path-specific ignore rule stopped matching when security audits moved, silently exposing live vulnerability findings in a repository with an external remote. **Write ignore rules at the directory level, and confirm with `git check-ignore` before considering a move complete.**

**Implementation Steps:**
1.  **Create your `/docs` folder** matching the tree above.
2.  **Draft your Guiding Principles.** (What are you building and what are your hard constraints?)
3.  **Define your roles** in `AGENT_PLAYBOOKS.md`. (Who do you need on your team?)
4.  **Set up the state files.** (Create an empty `SPRINT_STATUS.md` and individual task files for your roles).
5.  **Enforce the Archival flow and Boot Sequence.** Demand that your AI assistant reads those files and proposes a plan *every single time* you start a new session.

By treating the file system as an external, multi-agent brain, you transform an AI chatbot into a persistent, highly coordinated engineering department.

---

## 7. Inheritance Across a Family of Repositories

*Adopted 30 September 2026, at the Steward's direction, the day after one repository became six.*

**When one organization becomes several entities, each gets its own repository and its own agent organization, and every one of them runs this method.** The entities do not share context. **They share structure**, so that each can go in its own direction without having to reinvent how to work, and so that an agent moving between them already knows where everything is.

**The failure this section exists to prevent is copies drifting apart.** It has already happened here twice: the Constitution and the sprint file each carried the entity architecture, and three disagreements appeared between them within three weeks; and the shared code library was split into three identical copies that a fix to one would not reach. **Two copies of one thing is a drift surface. The repair is one canonical copy and a rule about who may change it.**

### Two kinds of file

| Kind | What it is | Who changes it |
|---|---|---|
| **Inherited** | The method itself: this document, the sync system, the document classes, the archival process, the wind-down. **Identical in every repository in the family** | **Changed in the canonical template first, then propagated to every repository.** Never edited locally |
| **Entity-owned** | What the entity is and what it is doing: its guiding principles, its roster and seats, its claim law, its sprint state, its week documents, its task files, its canon and ledger | The entity alone. **Never propagated**, never overwritten by a template update |

**Every repository carries `docs/foundation/INHERITANCE.md`**, which lists which of its files are which and records the template version it last took. **An agent that is unsure whether it may edit a foundation file reads that file first.**

### Where the template lives

**The canonical template lives in the root organization's repository, at `template/`**, because the root organization is defined as the shared standard of business and technology that every venture upholds. **Its own `README.md` says how to open a new repository from it and how to take an update.** The family is cloned side by side in one parent folder, so every repository reaches the others by a sibling path such as `../indelible/template/`.

**Lemma takes the template as well**, by Steward decision of 30 September 2026, although it is a separate legal entity and not a venture of the root organization. **It takes the method.** Whether the root organization's shared standard binds Lemma is a separate question, awaiting the Steward.

### Updating the method

1. **Change the canonical copy in the template**, and raise its version.
2. **Propagate the changed inherited files to every repository**, byte for byte, and update each `INHERITANCE.md`.
3. **Record the change in each repository's active week document**, because an update that arrives silently is indistinguishable from drift.

**The month-end review checks it** (§4b, check 6). **A single local edit to an inherited file, however sensible, is the first step of the drift this section exists to stop.**

### Opening a seat

**A new repository starts with one seat, S0**, because someone has to hold the coordination tier from the first session. **Every other seat is opened when the work needs it, on the Steward's direction, and not before.** A roster of empty seats is a roster of memos with no reader, which this organization has already paid for.

To open a seat, S0:

1. **Adds a role section** under the Roster in `AGENT_PLAYBOOKS.md`, or in a layer playbook once the entity has enough seats to need one. **The seat definitions in `indelible.Imagery`'s layer playbooks are the worked example**, and a new entity adapts them rather than copying them, since they carry that venture's product.
2. **Creates the seat's task file** in `docs/coordination/tasks/`, with a `RESUME HERE` block.
3. **Adds the seat to every roster table**, which is §4b check 5.
4. **Records the opening in the active week document.**

**Seat codes carry across the family** (S0, S4, 1D, L1), so an agent moving between repositories knows what a seat does from its code. **A seat in one repository has no authority in another.**

### What stays where it is

**Archives keep what they were written under.** A repository opened by copying another, as `indelible.Media` was on 29 September 2026, starts with a coordination tier that describes someone else's work. **That copy is frozen into the new repository's own archive with a provenance note**, per §4, and the new entity starts its coordination tier fresh from the template. **Nothing is deleted.**
