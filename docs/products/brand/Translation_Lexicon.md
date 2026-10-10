# The Translation Lexicon
### Coming up from the depths with language people can use

> **What this is.** The load-bearing phrases: one-liners, framings and translations that carry complex work to people who do not want, or need, the complexity. It exists to (a) give anyone on the team insight into how Jeremy thinks about this work and (b) equip them to reiterate it faithfully, so the team and the broader research program speak with one clear voice.
>
> **⭐ THIS DOCUMENT IS ALWAYS-CURRENT. Steward ruling, 20 September 2026.** **Do not append.** **Corrections are applied in place, in the line they correct.** **The record of what changed and why lives in the week docs and `SPRINT_STATUS.md`, not here**, on the same rule the technical registry sets for `canon/`: a document is either append-only or always-current and there is no third state. **A correction filed five sections below the line it corrects will lose to the line every time, and this is the document people read under time pressure in a room.**
>
> **⛔ The one thing that is never rewritten: quoted material.** Transcript quotations carry timestamps and are reproduced exactly as spoken, including language that has since been superseded. **Where a quotation uses a retired name, the correction goes in a bracket beside it and the words stay as they were said.**
>
> **⭐ Retirement notes stay.** A note explaining why a phrase was retired is not a record of the past, it is a live guard against reinventing the phrase. **The test for any block: does this stop somebody saying the wrong thing tomorrow, or does it only record that somebody said it once?** The first stays. The second belongs in the week docs.
>
> **Add to it as better language is found; retire lines that stop landing.** **Backing copy: `professionalDocs/messaging/`.** This directory is gitignored for pre-filing IP, so there is no version history here.

---

### 🚨 THREE KINDS OF MATERIAL LIVE HERE AND THEY CARRY DIFFERENT ACCOUNTABILITY. Steward direction, 21 September 2026.

**This document is the quarry the deck and other external artifacts are cut from.** **That only works if a reader can tell, at a glance, where any given line came from and what standard it is held to.** ⛔ **Never move a line from one class to another by rewriting it.**

| Marker | What it is | What it is held to | Who may change it |
|---|---|---|---|
| **A timestamp, like `[15 Aug, 9:39]`** | **Spoken.** Transcribed verbatim from a recorded working session. | **Nothing but fidelity to the recording.** It is evidence of what was said, not a claim about the world. ⚠ **Attribution between the two speakers is unverified; confirm before attributing externally.** | **Nobody.** Quotations are never edited. A correction goes in a note beside the quote. |
| **`(Steward, <date>)`** | **A ruling.** A decision by the Founder, recorded so the team speaks from the decision rather than from memory. | **Being an accurate record of the decision**, and nothing else. **A ruling is not evidence.** | **The Steward**, by making a new ruling. S0 propagates and does not decide. |
| **A corpus link, written as double brackets around the node slug** | **A sourced claim.** It resolves to a node in `docs/technical/corpus/` where the source was opened and read. | ⛔ **The full citation discipline. An external figure or factual claim with no node behind it may not be used.** **And a node is not enough on its own:** only a `ratified` entry may appear in an external artifact. | **Nobody, by hand.** The claim changes when the node changes. **Never edit a quotation inside a sourced claim to make it land better.** |

⛔ **A line carrying no marker is house language: ours, composed, asserting nothing external.** **It is free to revise and it may never carry a number, a statistic, or a claim about what anyone else does.** **The moment it does, it needs a node.**

⚠ **RATIFICATION STATUS OF THIS DOCUMENT: 0 entries ratified.** **The corpus stands at 272 citable entries and the narrative's set is the priority queue.** ⛔ **Until the Steward and 1D ratify an entry, the sourced claims below are prepared and not cleared.** **They may be rehearsed, taught and internally reviewed. They may not go into a deck, a site, a poster or a room.**

⭐ **The companion document is [`technical/corpus/syntheses/NARRATIVE.md`](../../../technical/corpus/syntheses/NARRATIVE.md), the builder's technical narrative.** **It carries the reasoning; this carries the claims.** **Neither restates the other, and a sourced claim here points there rather than reproducing the argument.**

---

## The communication ethic (how we talk, always)

- **Dread into agency.** We never leave people in fear. Every scary truth we name comes with something a person can do, understand, or demand. Awareness without agency is just anxiety with better vocabulary.
- **Substance behind the news.** We only raise expectations we can technically back. Hope with receipts. If we cannot prove it, we do not promise it.
- **The honesty floor.** We name what our systems cannot do, unprompted. The fastest way to lose the trust business is to overstate what you can prove.
- **Point out the possible.** Everyone already knows the bad news. Our task is to show the navigable path, without becoming hollow or giddy about it.
- **Work the in-between.** We hold open questions honestly instead of collapsing them into false certainty, in either direction. "We don't know yet, and here is how we find out" is a complete sentence.

---

## The problem, in plain words

- When anyone can fabricate a convincing photo, video, or document for free, two things break at once: **fake evidence passes as real, and real evidence gets dismissed as fake.**
- The people with the least power are the easiest to disbelieve, exactly when being believed matters most.
- Capture without provenance is just persuasion.
- Detection is an arms race, and it structurally favors whoever runs the detector. You cannot win "is this fake?" after the fact; you have to answer "is this real?" at the moment of capture.
- Surveillance is not just a behavior to restrain; it is an architecture. Almost all of our data infrastructure is built so someone else holds the records of our lives by default. **You cannot regulate your way out of an architecture designed for extraction.**
- Right now, organizations are **being sold security that is upheld only by the word given, or the piece of paper behind it.** They implicitly trust reputable companies to confirm their own security, with **no functional accountability mechanism.** Even "confidential computing" still asks you to take the company's statement for it.
- **The flood and the dam.** A flood of falsifiable claims can grind an industry to a halt: insurance, the courts, even surveillance systems. If we do not shore up the dam, what do those systems mean for us? Ground that has evaporated cannot be stood on.
- **Consent today is illusory.** You agree to terms you cannot audit, for uses you cannot see, over data you cannot trace. That is not consent, it is the absence of an alternative. And the value your data creates flows to whoever holds it, not to whoever made it.
- Research goes to die behind the paywall. Insight that never leaves the journal, or the lab, or the whitepaper, changes nothing for the people it was meant to serve.

---

## What we build, in plain words

- **`indelible.Imagery`** proves **where a piece of media came from and that it has not been altered, without asking you to trust any platform, any company, or us.**
- Trust is designed **into the function of the tool**, not borrowed from the reputation of the organization providing it.
- We build the version where the people who produce records are the **authors** of them, not the subjects.
- Your data footprint, yours to orchestrate: **decide what happens with the data your life creates, without having to be a computer scientist, and without your data becoming just another resource to be extracted and commodified.**
- You hold your own keys. A record of your land, your work, your life, cannot be quietly taken, rewritten, or revoked by whoever runs the server. ⚠ **This is about wallet self-custody and it is true. It is not a claim about encryption key custody, which today runs through key servers. See "Never say this," item 14.**
- **Proof answers "is this really theirs?" Payment answers "so how do they get paid for it?"** Bound together, a creator can prove their work and receive its value with no gatekeeper in between.
- We do not promise a finished platform. We promise a working system and an honest account, including what does not work.

---

## The two names, and the layer each one sits at

**Nothing in the audience sections below makes sense without this.** The working architecture was locked on 15 August 2026 so the team can field questions, and it is explicitly revisable with counsel. *(Corrected in place against Steward rulings of 5, 6, 7 and 11 September 2026. The block this replaces named the mark as `indelible.`, seated the standard beside Lemma, and said "constitutional standards" and "capital pool.")*

- **Lemma Cooperative** is the research organization: **guiding principles**, the **community & capital pool**, and a licensable patent commons. Aligned companies join it. Ventures spin out of it. **It is forming, not formed.**
- **`veracity` is the standard and the certification mark, and it sits in its own cooperative.** **veracity Cooperative** holds the standards council, registers the mark and upholds it, and certifies outside implementers on identical terms. ⛔ **Lemma does not hold the mark and cannot confer it. There is no arrow between the two cooperatives.** **The separation is the point: a mark that certifies a venture cannot sit inside an entity holding equity-like interests in that venture.**
- **The mark is written lowercase, with no trailing period, always `veracity`.** It is never a company name. ⚠ **Blocked with L1 on a descriptiveness read. Nothing propagates publicly and nothing is filed until L1 reports.**
- **The ventures** carry the mark. **`indelible.Imagery`** is deepfake prevention for insurance carriers and is the active one. **`indelible.Systems`** is AI coordination and constraint. **`indelible.Infrastructure`** is spatial, with the same capability serving an environmental remote-sensing path.

**The analogy that makes this instantly legible:**

> You use it in the name the way people use **Intel** in a computer. We're using indelible in our analysis, which means everything is tethered to reality and can be traced and proven. **indelible is the stamp.** Just like Intel in a Lenovo. **We'll be indelible certified.** [15 Aug, 9:39 and 11:30]

⭐ **The analogy survives intact and needs one word changed when you say it out loud: "We'll be veracity certified."** The quotation above is left exactly as spoken.

**The whole structure in one line, for anyone who asks what the cooperative is for:**

> **You sell your product, but you don't sell the standard.** The standard is licensed to the spin-outs. **This is capitalism, but with the mission lock underneath it.** [12 Aug, 85:15]

---

## The value propositions

*Two, because we sell through a vertical and stand for a horizontal. Lead with the vertical to open a business conversation; reach for the horizontal when someone asks what this is really for. Both follow the same template: **for [customer] who struggles with [pain], our [thing] helps them [outcome] by [how it works], unlike [alternative], which [limitation].***

**Vertical, deepfake prevention. The one that opens doors:**

> For **insurance carriers** whose workflows depend on images and video they cannot prove are real, **`indelible.Imagery`** makes authenticity provable **at the moment of capture**, so the proof is created by the real event itself and **cannot be added afterwards to something that never happened**. That is **prevention rather than detection**, unlike the tools currently attracting most investment, which chase fakes after the fact **using the same AI that generates them**, and fall further behind with every improvement in generation.

⚠ *Insurance is the permanent and exclusive scope of this venture. The earlier version of this line read "insurance, financial, and mass media organisations"; that expansion path was retired for `indelible.Imagery` on 5 September 2026. Adjacent applications belong to other ventures or to licensing.*

**Horizontal, information infrastructure. The one that says what this is for:**

> For **people and communities whose photos, videos, and records sit on cloud services, social platforms, and devices they do not control**, who have no way to prove **which data is theirs** or to see where it goes, we provide infrastructure to prove a record's origin and govern its use, by putting traceability and control in the hands of the people who create the data rather than the platforms that store it, unlike **today's default**, where you trust one company's word with no mechanism to hold it to that word.

**The question that opens the conversation.** Not a value proposition, a door. It works because the listener reaches our conclusion themselves instead of being handed it:

> **Is the data you create just a byproduct of using digital tools, something its creator has no right to see or control? Even when that data creates value for someone else and returns none of it to you?**

This may be one of the defining questions of the century. Ask it, then stop talking.

**Two rules for using these:**
1. **The value proposition is a door, not the room.** Its only job is to earn the next thirty seconds. Resist making it complete. Everything that does not fit is the reason someone stays *after* it works.
2. **Never widen the target to "everyone."** A value proposition aimed at everyone lands on no one. If we cannot name who it is for, we have not finished thinking.

---

## Positioning statements, structure template

*A second formulation of the same position, using the classic positioning structure rather than the value-proposition template above. Both are current and neither replaces the other. The value propositions are doors that open conversations. These state the position for applications, funders and partners who want to know what category we are in.*

***For [target market] who need [job, problem or outcome], [venture] is a [category] that provides [primary value]. Unlike [alternative], we [key difference].***

**Horizontal, the layer claim:**

> For the people who build and depend on digital infrastructure they are forced to trust, who need that trust to be verifiable rather than assumed, we are a research-first organisation, forming as a non-extractive cooperative, building the layer that governs where the physical and digital meet, so proof is made at that boundary rather than inferred afterwards. Unlike infrastructure owned by the platforms that profit from it, we place ownership and governance with the communities that depend on it by structure rather than by promise, and we publish what our systems cannot do alongside what they can.

**Vertical, the box a buyer can file us under:**

> For insurance carriers who need to know that an image is an unaltered record of a real moment, **`indelible.Imagery`** is capture-provenance infrastructure that provides proof of origin established when the shutter opens rather than inferred afterwards. Unlike detection, which runs a probabilistic model over a finished file and structurally loses ground as generation improves, we settle the question before the file exists.

**Why these sit at different altitudes.** `DECISIONS.md` records that none of Gartner's four categories is an infrastructure category: disinformation security is a problem space, narrative intelligence a technique, deepfake detection a capability, TrustOps an organisational practice. So **the horizontal claims the layer and the vertical claims the box.** Do not collapse them into one statement; that was the scope-discipline failure in earlier drafts.

**On the horizontal wording.** It previously read "building the verification layer beneath that infrastructure." That understated the position. Verification answers what happened; the claim is governance at the boundary, so proof is *made* rather than *inferred*. See `DECISIONS.md`, "The unification is governed-versus-observed."

---

## The market-facing frame

*From the 22 July 2026 positioning workshop. **Horizontal:** information infrastructure. **Vertical:** deepfake prevention.*

- **They do deepfake detection. We do deepfake prevention.** You do not need to detect what could not be faked in the first place.
- **We build a place where that question does not exist**, because the physical reality of the interaction is verified at the moment it is created.
- Others defend reality **with machines, from machines.** We let people prove origin from the physical world up: **proof rooted in the device and checkable by anyone, never taken on our word.**
- **Knowing what you are looking at came from physical reality, and has not been manipulated by a human or a machine.** *(insurance, claims)*
- What the customer actually wants, in their words: **continue their workflows as they are, with the security to move into the future with ease and assurance, without wasting time or money, and without being left behind.**
- **It is not a race, it is a bubble.** What is worth building is slow, steady, coordinated progress that improves systems across the globe without wrecking the environment on the way.
- **Where we sit in the category language.** The emerging market calls itself *disinformation security*, and its three named pillars are **content authenticity, impersonation prevention, and narrative intelligence.** We are the first two, natively. We are **not** a narrative-intelligence company and should never imply otherwise.

**Two cautions on this frame:**
1. *"Prevention" is a claim about the capture path, not about human honesty.* We prevent a fabricated record from passing as an authentic one. We do not prevent lying, and we should say so before anyone asks.
2. *Do not adopt "TrustOps" as a label.* Gartner uses it for disinformation defense, but at least five other vendors use it for compliance, identity, or AI-ethics tooling. Cite it as evidence of demand; do not wear it as a name.

---

## The word archival science gives us, and it is a test rather than a phrase

> **Sources:** [[duranti-reliability-authenticity-1995]], the canonical primary, and [[interpares2-glossary-2008]], the controlled vocabulary. **Both `agent-verified`, both obtained free and extracted locally on 21 September.** ⛔ **Not ratified.** **Reasoning at `NARRATIVE.md` §1.1**

**Added 21 September 2026.** **The discipline that has spent a century on what makes a record trustworthy already has names for exactly what we prove and exactly what we do not**, and they are more useful in a room than any list of banned phrases.

- **Authenticity** is the trustworthiness of a record **as a record**: that it is what it purports to be and has not been tampered with. **This is what we establish.**
- **Reliability** is the trustworthiness of a record **as a statement of fact**, its *"ability to stand for the facts it is about."* **This is what we do not establish, and no technology in our research corpus establishes it.**
- **Accuracy** is the correctness of the content. **Also not ours.**

⭐ **The test, and it is faster than any checklist: a claim that reaches past what we prove is almost always a claim of RELIABILITY phrased as a claim of AUTHENTICITY.** Apply it to any sentence before it goes out.

⭐⭐ **And the distinction that organises the whole competitive picture in one line. Authenticity is a PROPERTY of a record. Authentication is an ACT, performed by somebody, at a moment, and its worth depends on that somebody's standing.** **C2PA, a qualified trust service provider under eIDAS, a qualified person under Vermont's statute, and a certification mark are all acts.** **An anchor is not an act: it publishes a value that makes any later change detectable, so the property stays checkable with no issuer in the path.**

⚠ **The honest limit, which travels with this whenever it is used.** **Archival science INFERS authenticity from the circumstances of a record's creation and custody rather than proving it directly.** **Whether an anchor collapses that inference into a proof, or supplies one very strong circumstance among several, is an open question nobody here is qualified to close.** ⛔ **So do not say an anchor "proves authenticity." Say it makes the record checkable, and that the check is an equality test anyone can run.**

---

## Receipts: where somebody else wrote our position down first

**These are the places where a legislature, a standards body or a critic with no interest in us reached our own conclusion independently.** Each has a citation behind it in `docs/technical/corpus/`. ⚠ **Ratification is pending, so these are for internal preparation and may not appear in an external artifact until the Steward and 1D clear them.**

### A legislature wrote our honesty floor into statute

> **Source:** [[evidentiary-standing-hash-and-ledger]] · `agent-verified` · ⛔ **not ratified, not for external use yet**

**Vermont, 12 V.S.A. § 1913**, enacted 2016 and amended June 2024, gives ledger-registered records a statutory presumption of **authenticity** and of **the recorded time being when the record was added.** Then it says:

> **"A presumption does not extend to the truthfulness, validity, or legal status of the contents of the fact or record."**

**The line to use:**

> A US state legislature already decided what a record like this is worth. It presumes the record is authentic and that the timestamp is real. **It explicitly does not presume the contents are true.** That is exactly the line we draw, and we drew it for the same reason they did.

**One discipline attached:** Vermont is one state. Arizona recognised blockchain records in 2017 on weaker terms, and most jurisdictions have neither. **Never say "blockchain records are presumed authentic" without naming Vermont.**

### "Courts will not understand this" is already answered

> **Source:** [[evidentiary-standing-hash-and-ledger]] · `agent-verified` · ⛔ **not ratified**

**Federal Rule of Evidence 902(14)**, added December 2017, makes data authenticated "by a process of digital identification" **self-authenticating**. The Advisory Committee Note names the mechanism outright:

> "data copied from electronic devices, storage media, and electronic files are **ordinarily authenticated by 'hash value'**... If the hash values for the original and copy are the same, **it is highly improbable that the original and copy are not identical.**"

**The line to use:**

> We are not asking a court to accept a new technique. **Hash comparison has been the ordinary method for authenticating electronic evidence since 2017, and it is self-authenticating.** We are asking them to apply a rule they already use, to a file whose comparison value happens to sit somewhere nobody can quietly edit.

**And the limit, said first:** Rule 902(14) proves that a **copy matches an original.** It says nothing about what the original *is*. **That is the same boundary as everything else here, and it is worth volunteering rather than conceding.**

### Counting trust, and the honest version of it

> **Sources:** [[krawetz-c2pa-trust-model-critique]] for the seven · `agent-verified`. **The four are OURS**, derived from our own architecture and recorded at `NARRATIVE.md` §2.2; they carry no external citation and must be marked as ours. ⛔ **Neither is ratified**

**From Neal Krawetz's trust-model critique of the incumbent standard.** He enumerates what a verifier of a signed-metadata system must simply *trust*: that the metadata reflects the content, that the person inserting it was honest, that each signer checked the last one, that no signer altered what came before, that the certificate came from a real authority, that the authority issued it to who it says, that the validation tool validates properly, and that somebody will notice a bad actor "even though it always takes years to revoke a malicious certificate authority."

**His conclusion, and it is quotable:**

> **"Putting strong cryptography around unverified data does not make the data suddenly trustworthy."**

🚨 **CORRECTED 21 September 2026, and the old version must not be used.** ⛔ ~~"Their model asks you to trust seven different parties. Ours asks you to trust none."~~ **That is an overclaim against our own architecture.** **We relocate trust in four places we can name: the settlement layer we inherit, the key-server operator, the sponsorship service we run, and the two observers a default verification reveals itself to.** **Claim law separately forbids ever saying we have "no dependency."**

**The line to use:**

> Their model asks a verifier to trust seven parties, and the standard does not tell you that. **Ours relies on four, and here they are.** Recomputing a hash consults nobody's judgement; everything else in the stack is a dependency we will name before you find it.

**Why this is still better than any "we use a blockchain" sentence, and better than the version it replaces.** It converts an architecture argument into a counting argument, and a counting argument you can check beats one you have to accept. **Seven undeclared against four declared is a stronger thing to say in a room than seven against zero**, because the listener can test it.

### The thing you can check in thirty seconds

> ⚠ **Source: NOT YET PINNED TO A NODE.** **The conformance-registry observation was made on 9 September 2026 and no node in the corpus carries it under a slug S0 could identify on 21 September.** ⛔ **Until it has a node it may not be used externally, and it is a live-registry observation that needs re-checking anyway.** **For 1G.**

**The incumbent standard's conformance programme defines a status called "Revoked - Vulnerability."** As of **9 September 2026**, filtering the live public registry for it returns **zero products.** So do the other two revoked filters.

**In that same window:** a major camera manufacturer revoked every credential it had ever issued; a security researcher published **working forgeries against the standard's highest assurance level**, with the platform vendor closing the report *"Won't fix"*; and **the product he broke is still listed as conformant.**

**The line to use, and it must be said exactly this way:**

> The programme has a status for revoking something because of a vulnerability. **It has never once been used.** You can check that yourself in about thirty seconds.

⚠ **This is a live-registry observation with a date on it. Re-check the registry before using it in a room.**

**Two disciplines, and they are not optional.** We do **not** claim anything should have been revoked; conformance is a statement about declared compliance, and a platform vulnerability may reasonably not be a conformance failure. **State the fact and let the listener draw the inference.** And per the standing rule below, **do not call anyone dishonest.** The structural argument wins without an accusation we cannot evidence.

### Timestamps: the question we removed rather than answered

> **Source:** [[rfc-3161-timestamp-protocol]] · `agent-verified` · ⛔ **not ratified.** **Reasoning at `NARRATIVE.md` §1.2 and §2.3**

**Useful when a technical person asks how we know *when* something happened.**

There is a 2001 internet standard, **RFC 3161**, for exactly this. You hash your data, send **only the hash** to a Time Stamping Authority, and it signs the hash together with its own clock reading. It exists because signatures rot: when a certificate expires or is revoked, every signature made with it stops verifying, including the honest ones.

**The line to use:**

> RFC 3161 asks **"who do you trust to tell you when."** We removed the question rather than answering it. The time is a property of a public record that no participant writes.

**Why this lands.** It requires no opinion about blockchains and it credits the existing standard, which is well designed and still governing. **A TSA is a trusted notary. Our anchor is closer to a public record room.** This extends the notary-and-filing-cabinet pair in the stack section below, and it is the same move: reframe a comparison about *quality* into one about *trust topology*.

**The honest limit, which must travel with it:** we depend on the ledger's history remaining available and unrewritten, and its validators concentrate on a few cloud providers. **Never say "no dependency."** The defensible claim is a *different kind* of dependency: an assertion can be revoked by whoever made it, while a record can only be lost, and **a record can be mirrored by anyone while standing-to-vouch cannot.**

⚠ **And time is a bound rather than a point, in their standard and in ours.** RFC 3161 carries an explicit accuracy field because an authority cannot be more precise than its own clock. **Never present a timestamp as an instant, and never claim one record preceded another without accounting for both margins.**

### Two techniques, two different questions (for a technical room)

> **Sources:** [[prnu-court-error-rates-off-nominal-2024]] for the exposure-condition rule and the *Railey* contrast; [[prnu-non-unique-artifacts-2025]] for the computational-photography finding. **Both `agent-verified`.** ⛔ **Not ratified, and proposed claim law (a) binds any use of a PRNU error rate**

**Sensor-noise forensics (PRNU) is often assumed to be a competitor. It is not, and the distinction is genuinely useful.**

**PRNU** identifies which physical sensor took a photo, by its unique noise pattern. It **survives re-encoding**, which is its whole point.

🚨 **Binding discipline, and it is stricter than this section used to be.** ⛔ **Never cite a PRNU error rate without naming the exposure condition it was measured under.** **A NIST-funded CSAFE study puts the false-positive rate near one in two hundred for under-exposed questioned images**, against the one in a million presented to a federal jury in *United States v. Railey*, and the authors state that moving the threshold does not fix it. **A flooded basement, a fire-damaged interior and a roof shot against bright sky are the normal case in claims photography, not edge cases.** ⛔ **And never describe PRNU as general tamper detection: the 2008 authors note that some malicious changes preserve the PRNU, "such as changing the color of a stain to blood stain."**

⚠ **A second finding that cuts against us and must travel with the first.** **An October 2025 paper finds computational photography introduces NON-UNIQUE artifacts causing false-positive attributions**, documented across Samsung, Huawei, Apple and Xiaomi, which *"undermine the assumption of the PRNU as a unique identifier."* **A degraded fingerprint fails to match; a non-unique one matches the WRONG device.** ⛔ **This is bad news for the vertical rather than a point scored, because PRNU answers the question our anchor cannot: which sensor produced an image carrying no anchor at all, and most claim images carry none.**

**But that error rate is chosen, not discovered.** The analyst sets a threshold, which fixes the false-acceptance bound, and the false-rejection rate falls out. **A hash has no threshold to set and no error rate to measure.**

**The line to use:**

> They answer different questions and fail in opposite directions. **Sensor forensics asks "which camera took this," and survives editing. A hash asks "are these the same bytes," and breaks on any change at all.** One is a judgement call with an error bar. The other is arithmetic.

**Why it matters commercially:** it explains, without defensiveness, why our strongest verdict is reserved for exact matches and why anything found in the wild is reported more cautiously. **A technique whose sensitivity somebody chose should never produce a verdict that admits no doubt.**

### Apple shipped capture authenticity, and the answer needs both halves

> **Source:** [[apple-reference-image-ari]] · `agent-verified` · ⛔ **not ratified.** **Blocker 43**

**Added 21 September 2026. Apple announced capture authenticity on 9 September 2026 with iPhone 18 Pro, and somebody will ask.**

⭐ **There is no third-party verification path in the announcement:** no published signature a stranger can check, no public record, no revocation. **The reference image is unalterable because Apple produced it and Apple's app displays it.**

⚠ **The complement travels with it every single time, and leaving it out will cost the room:** Apple ships on hundreds of millions of devices, needs no integration from anyone, and explains itself in one sentence.

⛔ **Do not describe it as sensor-rooted and do not describe it as weak.** **What is inside the silicon is simply not stated.**

---

## Why this stack, when someone asks

> **Scope note.** Usage note 3 below still holds: never name the stack unprompted. This section exists for the times someone *does* ask, a technical judge, an investor, an engineer, a partner. Grounded in live mainnet pricing and vendor documentation verified 4 August 2026.

### The one line

> **We do not use decentralized storage because it is cheaper. We use it because a proof stored on infrastructure that can alter or delete it is not a proof.**

This reframes a cost comparison we would lose into an architecture argument we win. Use it as the opener and let the rest follow only if they want detail.

### Why cost is the wrong argument to have

The decentralized storage we use is priced at the **same headline rate as Amazon's standard tier**, and is meaningfully more expensive than the budget providers. Anyone who has priced cloud storage will know this. Leading with cost invites a comparison we lose on the numbers and lose again on credibility.

**Lead with properties instead.** There are three, and only three, that matter:

1. **Anyone can verify it themselves.** The data is content-addressed and cryptographically checkable by any third party. On conventional cloud storage, our verification claim would reduce to *trust that the storage company did not change this file*. That contradicts the whole thesis. **This is an architectural requirement, not a preference.**

2. **The record does not sit with one party who can be leaned on.** There is no single company to subpoena, sanction, or pressure into making a record disappear. For evidence, a provider that *can* be compelled is a structural flaw, not a vendor preference. For a business, it means the record survives disputes, vendor changes, and corporate failure. ⚠ *This line read "nobody can be compelled to delete it" until 21 September 2026. The resistance is real and it is to compelled deletion by one party; it is not immortality. See the honest limits below: the failure mode is expiry, not deletion.*

3. **Reading it is free, and that inverts the whole comparison.** Conventional providers charge to read data out. Ours does not. **Verifying a single claim photo on standard cloud storage would cost about four times that photo's monthly storage cost.** Our product is written once and verified by strangers many times. For that shape of work, the cost of reading dominates the cost of storing, and the comparison flips.

### Two analogies that land

- **The notary and the filing cabinet.** Cloud storage is a filing cabinet, and you trust whoever holds the key. What we use is closer to a public notary whose records anyone can check and no one can quietly edit.
- **The receipt.** If the only proof of your purchase is the store's own database, you do not really have a receipt.

### Objections, and honest answers

**"Why not use normal cloud storage and just sign the files?"**
> You could, and you would have a signature saying the file matches what we signed. What you would not have is any way to prove the provider did not swap it afterward without our involvement, or any guarantee it is still there if someone with leverage wants it gone. A signature proves *we* vouched for it. This lets anyone prove it independently.

**"Isn't decentralized storage slower and riskier?"**
> Slower, modestly, yes. Riskier depends on what you are protecting against. Against a disk failure, the big providers are excellent. Against a party who wants the record altered or removed, they are a single point of compliance. We are built for the second threat.

**"What if the storage network goes away?"**
> The proof of origin is anchored separately from the file itself. If the file becomes unavailable, the cryptographic record that it existed, unaltered, at a given moment survives. That separation is deliberate.

### Where prevention actually lives in this stack, said precisely

**Added 21 September 2026, because the imprecise version is easy to reach for and it is the one that gets caught.**

**Two layers genuinely prevent things, and one detects.**

- **Storage prevents silent substitution.** Content addressing means a blob cannot be edited in place and keep its identity, and the data is spread across independent nodes rather than held by one operator. **Altering the stored record is not something a single party can quietly do.**
- **Encryption prevents reading.** Sovereign captures are encrypted on the device before anything leaves it. **Protective verbs are correct here.**
- ⛔ **The anchor prevents nothing, and saying otherwise is the error to avoid.** **It publishes a value that makes any change detectable.** Anyone can still alter a copy of a file; what happens is that the check fails. **Use publishes, makes detectable, keeps checkable. Never protects, upholds, secures or preserves.**

⭐ **Why the imprecision is worth avoiding even though it flatters us: the detection framing is the stronger one.** A claim to prevent tampering invites somebody to tamper and show you. A claim that tampering becomes visible survives the demonstration, because the demonstration is the product working.

### The honest limits, said before anyone finds them

- **Small files are expensive on this architecture.** Billing is on the redundantly-encoded size plus a fixed per-file overhead, so a small photo bills as far more than its actual size. Batching many captures together amortizes that overhead and closes most of the gap. We should not pretend this cost does not exist.
- **The real storage failure mode is expiry, not deletion.** Storage is purchased forward in bounded increments, so multi-year retention requires planned extension. **The anchor is permanent and the stored file is a renewable contract with an ending epoch.** If it lapses, the proof that the record existed unaltered survives and the file does not.
- **No SOC 2, HIPAA, or FedRAMP attestation** on the storage layer, which enterprise procurement will ask about. Our answer is that our assurance rests on **verifiability and customer-held controls rather than a vendor's certificate**, which is the harder and more durable claim. Have that answer ready; do not improvise it.
- **Latency and tooling maturity** trail the major providers.
- **Verification is not private today.** A default verification reveals the record to one provider and the file to another, and the two views correlate. ⛔ **Do not present the architecture as privacy-preserving without saying what goes on chain.**

---

## Language by audience

> **Scope note.** Most of what follows is transcribed from recorded working sessions between 22 July and 15 August 2026, so it is spoken language rather than composed language. That is the point: it passes the show-never-assert test because it was said before it was written. Timestamps are given so any line can be replayed. **Attribution between the two speakers is unverified**, so confirm before attributing a line to a named person externally.

### To an aligned organization

This is the Lemma pitch, and it is not a values appeal. It is a claim about their failure mode.

> All these organizations, research entities and universities are doing really good work. **But they're building their good work on top of systems that don't allow it to embody the purposes they're building towards.** They need to build on infrastructure that actually supports that, and right now it doesn't. [12 Aug, 88:01]

> Harder version, when the room can take it: **you're building a broken system from the start, and it's just not visible to people yet.** [12 Aug, 90:49]

**The operational half, and it is the part most likely to be dropped:** name the specific gap for the specific organization, not the general one. *"We need to figure out where those gaps truly lie, so we can define, in each conversation, as relevant to them, where the gaps are for them"* [12 Aug, 88:55].

**Why joining rather than buying:**
> **We're never forcing anything. We are just building the alternative, in every opportunity gap, and allowing people to choose to use it.** It's not that you can't do without us. It's that you want to do with us, because this holds a great standard. [12 Aug, 16:17 and 15:21]

**Why the standard cannot be captured, which is the question a careful partner will ask.** Certification-mark law cancels the mark if its holder discriminates against anyone who meets the standard. That converts the statute's harshest penalty into the reason to trust the structure:

> You don't just get fined or slapped on the wrist. **It self-destructs. It's no longer a standard.** It's a self-correcting mechanism, so that if our design ever goes awry and someone gains control and tries to do something wrong, we blow up our own reputation publicly. **So you can stand on it when it is functioning, because if it's not functioning, we're going to blow it up, and you're publicly going to see it.** [12 Aug, 50:54 to 52:53]

⭐ **This is independently confirmed in law and the confirmation is worth carrying: TMEP 1306.01(a) says the owner of a certification mark may not use its own mark.** **The balance-sheet argument and the statute arrive at the same separation by different roads.**

**The interoperability argument:** *"They're focused on their niche, and not on what they could get from these other people so their own work can go further. They all need the sensors."* [12 Aug, 87:37]

### To an investor

> **This is what we offer, this is what we're out here in the world doing. Join us or don't. We don't need your money, but we would love to catalyze it.** [13 Aug, 2:53]

> It would be way cooler to come to the table with the narrative dialed in as to why **you** want to jump outside the box you live in and join us over here. **This is what we're offering, take it or leave it.** [12 Aug, 111:45 and 112:16]

**The mechanism, stated plainly:** a capped multiple paid as a royalty on revenue, then the right expires. Not a loan, so repayment tracks revenue rather than a schedule. **No equity, no votes, no drag-along.** The multiple is negotiated per deal, and an investor may hold several at once across different ventures on different terms.

> **We can open up to traditional venture capital in a manner where we still dictate all the terms. We don't give up anything.** [13 Aug, 5:41]

**Say the insulation plainly, because it is the reassurance and the constraint at once:** ventures may be extractive, may be sold, and may even be publicly traded C-corps. The lock protects the trunk, not every venture. *"If they ever go awry, it doesn't hurt. It absorbs."* [12 Aug, 86:31]

⛔ **Never frame anything as an exit.** No exit ARR, no exit run rate, no exit multiples. Say "annual recurring revenue at month 36."

### To a buyer

**It is not a platform, it is a protocol, and that has a commercial edge:**
> A protocol tracks technological change; a platform ages against it. **We reduce costs and simplify upkeep through a protocol subscription that stays aligned with technological advancements, versus platforms that may not.** [25 Jul, 68:03 and 70:17]

**The pain, without any technology in it:**
> They're trying to run their business. They don't want to spend time implementing a new system, and **they don't want to sift through the flood of technology that could lead to them being taken advantage of.** [22 Jul, 65:53]

That sentence makes the honesty floor a *feature* rather than a virtue. The customer is not buying integrity because it is admirable; they are buying it because sifting is expensive and being taken advantage of is what they are afraid of.

**The gain, before any feature:** *"providing an alternative that allows for validation of reality. That's the gain: you have an alternative now."* [27 Jul, 66:17] The market gap is not awareness of the problem, it is awareness that an alternative exists.

**Category discipline:** we are **information security**, not cybersecurity [28 Jul, 41:18]. Cybersecurity protects systems from intrusion; this is the integrity of the record itself.

**Concede the incumbent early and generously.** The incumbent in an insurance room is Verisk, not the startups: Digital Media Forensics runs inside ClaimSearch across 600 million images and 1.9 billion claims. **They have published that detection is structurally reactive, in their own words, and their own guidance tells adjusters to get as close to capture as they can.** ⭐ **We answer a different question than their network does, not a better version of the same one.**

**The objection with no answer yet, from a real prospect:** *"that's totally invasive, I don't want to show you any of my systems. How do we bridge that gap?"* [25 Jul, 30:29] A verification company has a verification problem at the point of sale. **Have a worked answer before the next customer conversation.**

### To a person

**The dial. Product vision and positioning in one image:**
> You don't want to be a quantum cryptographer or a machine learning specialist. **We remove the complexity of the digital world's infrastructure so people can control their data footprints without having to understand what that really means.** I hope the thing ends up being like a dial: a couple of options, so impactful they change the data infrastructure, and it's just, let's turn that up, let's turn that one back. [25 Jul, 45:12 to 46:08]

**Compressed to three words, and it may be the best line in the archive:**
> **Complexity fades into agency.** [25 Jul, 98:15]

**Where your data goes, in plain words:**
> Right now our data is out there and we don't know what it's doing, even though it's being used day in and day out. **I don't know where it's getting touched, or who's looking at it, or what it's doing. Is it being used badly? Is it being used to create money somewhere?** [25 Jul, 47:27]

**The consent argument in full.** The compressed "illusory consent" line above is the short form; this is the version that lands:
> It's one thing to consent and say yeah, you can use my stuff. It's another to know that it's being used, where, and how. Right now I don't know how you would consent to something and then go find out what happened with the data and say, that was used in a way that didn't align with your terms of agreement **that I signed, that was 80 pages long.** How would we even know? **And that is the mechanism of consent that all of these systems are using.** [25 Jul, 76:08 to 77:18]

**And the reframing that changes what the problem is:**
> **Undue authority, implicitly granted** to misinformation, because of the lack of an anchor. It's not really a choice. It's the complexity, the uncertainty, the unknowingness and the inability to know. **So you're implicitly granting that authority.** [26 Jul, 11:59 and 12:54]

The problem is not that people believe lies. **It is that the absence of any way to check confers authority by default.** That is why skepticism does not solve it, and it moves the category from gullibility to missing infrastructure.

### To a funder, policy or research audience

**The thesis in two sentences:**
> **The knowledge and technology exists to act in accordance with a path that leads to this kind of global environment. The real barrier is functional and accountable trust mechanisms** to enable larger and larger scale, privacy-preserving, trustless yet verifiably truthful collaborations across diversity, across fear, across nations. [27 Jul, 2:34 to 2:48]

Not a technology gap. A trust-mechanism gap.

**The civilizational frame, when there is room for it:**
> Before the word, there was no story, no coordination at scale. Then books, then bureaucracy, then telegraph, then television, then the internet. **And those became powerful institutions physically in the world, even though it all comes from words and records and documents.** [26 Jul, 28:12 and 28:30]

> If we cannot coordinate and trust the information we are coordinating on, **division runs deeper, anger runs deeper, violence runs deeper.** [26 Jul, 32:33]

**The scale mismatch, the shortest version of why this is urgent:**
> **We're already operating on global scales. We're just not collaborating on global scales.** [12 Aug, 96:14]

**When the vision drifts political, this is the device that brings it back:**
> It's an **economic form** we're talking about here, not necessarily political. People turn that immediately to themselves and their current beliefs. So: **we're not asking your biases on political standpoints, we're asking what your human value is.** [13 Aug, 18:32 and 18:57]

**What we are:** a research and product company. Derived by subtraction from how a frontier lab describes itself: *"they are an artificial intelligence research and product company. That is what we are minus AI"* [22 Jul, 66:37]. Same discipline as declining the TrustOps label.

---

## Why it matters to a person's day (the "so what" translations)

**For anyone:** the photos and videos that decide arguments, insurance claims, court cases, and elections are now trivially fakeable. This is the seatbelt for the visual record of your life.

**For a creator or freelancer:** your work gets scraped, copied, and fed to models that pay you nothing. Provenance plus creator-directed value routing means the work stays provably yours and the value can find its way back to you.

**For a journalist or documentarian:** your genuine footage can be waved away as AI. Verifiable capture makes your record undeniable, and your method part of your credibility.

**For a community facing an environmental or legal fight:** your account of your own land, water, or neighborhood cannot be dismissed as unreliable, and cannot be taken from you. Trustworthy ground, factual and literal.

**For a parent:** your kid is growing up in a world where seeing is no longer believing. This work is about handing them a world where some things can still be proven.

**For a business:** every contract, delivery photo, and inspection record is now suspect by default. Cryptographic provenance is cheaper than litigation and faster than forensics.

---

## The images that carry weight

Use these when the abstraction is not landing. Each is checkable, none requires technical vocabulary.

- **The flood and the dam.** Note it was born on **insurance** at [22 Jul, 44:14], where fraud forces physical inspection of every claim and throughput collapses, before it generalized to courts and surveillance. The insurance version carries a cost an insurer can model.
- **Machines defending reality from machines** [22 Jul, 15:32]. The detection category in four words.
- **The rat race of detection** [26 Jul, 11:12]. The one-liner version.
- **Compressing the line into nothingness** [15 Aug, 35:02]. For hardware: show light through the sensor, then data, then file, then use. Draw where the vulnerability sits. Then compress capture and signing into one cryptographic sensor. *"That's the story. We're just moving two processes into one."*
- **Soil to air to water to space** [15 Aug, 27:39]. The scope of the hardware roadmap, in five words.
- **Liability is not recovery** [22 Jul, 3:43]. The Microsoft example: a contract says who pays after the loss; it does not say the data came back.
- **The receipt and the notary.** Still the best pair for a non-technical room.

---

## Retired, and why. Do not reinvent these

> ⭐ **This section is a live guard, not a record.** It exists so a retired phrase cannot be reached for again by somebody who never heard why it went. **When a phrase is retired, it is retired here with enough reasoning that it cannot be rebuilt by accident, and with accurate replacements.**

### "hardware-level provable reality." RETIRED 4 August 2026

*Retired by 1D (Security/Quality) after it was flagged as conflicting with the claim rules governing pitch and deck material.*

**Why it had to go.** It overclaims twice in four words, which is what made it dangerous: it sounds disciplined while asserting more than any other line in this document.

1. **"Hardware-level"** implies the hardware itself establishes the proof. It does not. A phone's secure element attests *the device and the key*, not that the light entering the lens produced the file being signed. On a rooted device or through a virtual camera, injected frames can be handed to the enclave, which then signs them faithfully. Our own hardening documentation states this plainly and adds that dedicated in-sensor signing hardware is structurally stronger against injection than any phone-app approach, **including ours**, and that we must not claim parity with that class. Additionally, on-chain signature verification is written and tested but **not deployed**, and the device grade is currently **self-reported by the capture client**. So the phrase asserts a capability we have not shipped.

2. **"Provable reality"** claims we prove *reality*. We do not, and the honesty floor forbids it. We prove **origin and integrity**: that a specific file came from a specific capture and has not been altered since. We say nothing about whether the scene was staged, whether a screen was photographed, or what the image means. Photographing a monitor with our app produces a genuine, verifiable capture *of a monitor*. Anyone who tests the phrase against that case finds the gap immediately.

**What to say instead.** Any of these are accurate today:
- "Proof of origin and integrity, established at the moment of capture."
- "Capture on hardware-backed devices, with software-only environments and emulators blocked outright."
- "Anyone can verify it independently, with no server of ours in the path."
- "Rooted in the device, not in our word."

**The general rule this illustrates, and it is now binding claim law across the whole organization.** Watch for phrases that pair a *hardware* word with a *truth* word. "Hardware-verified," "device-proven reality," "silicon-backed truth," and their cousins all fail the same way. The hardware word overstates what the secure element attests, and the truth word crosses from integrity into scene-truth. **Origin and integrity are the two things we prove. Everything else is roadmap or someone else's claim.**

### Retired names

**These do not appear in new copy. Archives and quotations keep the names they were written under.**

| Retired | Replaced by | When |
|---|---|---|
| `indelible.Blob` | `indelible.Imagery` | 15 August 2026 |
| `indelible.Capture` | `indelible.Imagery` | 31 August 2026 |
| `indelible.` as the mark | `veracity`, lowercase, no trailing period | 5 and 6 September 2026 |
| `omniSplat` | `indelible.Infrastructure` | 11 September 2026 |
| "constitutional standards" | **guiding principles** | 11 September 2026 |
| "capital pool" | **community & capital pool** | binding house terminology |

⭐ **The word "capture" on its own is untouched by any of this and remains core product vocabulary.** Capture is blocked on emulators, proof is made at the moment of capture, the capture path. **A rename of the venture is not a rename of the act.**

⚠ **Why "community & capital pool" and never "capital pool."** Capital is one kind of value among several, and that pool also holds participation, membership, labour and stewardship. Writing "capital pool" quietly reduces the cooperative to its money, which is the exact reading the mission lock exists to prevent.

---

## Never say this

**A single list. Every item restricts what we may say, which is the only direction these ever move.**

1. **Not "controlling your digital footprint."** That is privacy and data-broker vocabulary (DeleteMe, Incogni) and files us in the wrong market. We do not manage what exists about you; we prove a record is what it claims to be.
2. **Not "a research-first cooperative" as a present-tense fact.** Formation is not done and the structure is still being chosen. "Forming as" is accurate until it is not.
3. **Not "TrustOps" as a self-label.** Cite Gartner's definition as demand evidence and as the thing being extended. Our line is **trust by construction**.
4. **Not "decentralized storage is cheaper."** For our file sizes it is more expensive. This is checkable in about ninety seconds and the correction costs us the room.
5. **Not "blockchain makes storage cheap"** or any variant that implies the technology reduces cost. The technology changes *who can alter the record*, not the price.
6. **No claim that our storage layer is more operationally mature than the hyperscalers.** It is not, and saying so undermines everything true we said before it.
7. **Do not call detection vendors dishonest.** The structural argument wins without an accusation we cannot evidence, and `DECISIONS.md` already records what happened the last time a competitor claim went out ahead of the reading.
8. **Do not imply the consent and usage-tracking product exists.** Stated internally, unprompted: *"Do we have a product for this? No. It's framed out in the mobile, but it's not implemented"* [25 Jul, 77:37]. Much of the data-ownership argument rests on it, which is exactly why the limit must travel with the claim.
9. **Do not describe the formation timeline as flexibility for funders.** That framing was rejected outright. Formation is unhurried because **a mission lock has to hold for the life of the infrastructure, and the structure has to route value to the people who use and maintain the system.** Accommodating a funder is a side effect, not the reason.
10. **Do not say the incumbent standard "invented" evaluating revocation at signing time.** It did not; that model comes from RFC 3161's own Appendix B, a Standards Track document from 2001. **The real criticism is better anyway: the standard they build on names its trust preconditions, and they do not enforce them.**
11. **Do not claim we replace RFC 3161, or that timestamping authorities are broken.** They are infrastructure that predates all of this and works. **We use a different trust model, not a better implementation of the same one.**
12. **Do not repeat our own device-count claim about camera bodies with capture-time signing without checking.** The live conformance registry lists **200 products and not one camera manufacturer.** The two sources disagree and ours is the weaker one.
13. **Never say we have "no dependency"** on an issuer or a network, and never say our model asks you to trust nobody. **Name the four.**
14. **Do not describe key custody as self-custodial or decentralized today.** ⛔ **Sovereign captures are encrypted through key servers, and threshold custody is a design target rather than a shipped property.** Wallet self-custody is real and is a different thing. **ADR-011 designs sponsor key custody toward threshold custody, and it is designed rather than built.**
15. **Do not present our architecture as privacy-preserving without naming what goes on chain.** "Encrypted on device before storage" is true and is not the whole disclosure story.
16. **Do not describe what we do as archival or as preservation.** Archival science is explicit that digital records cannot be preserved, only the ability to reproduce them can be maintained. **Our anchor makes a record checkable for as long as the ledger's history survives; it does nothing to keep the file readable.**
17. **Do not use a protective verb for what the anchor does.** Publishes, makes detectable, keeps checkable. **Never protects, upholds, secures or preserves.** *(Protective verbs are correct for encryption, which really does prevent reading.)*
18. **Do not present our output as a basis for denying anything**, and never present the absence of an anchor as a risk signal or a triage criterion. **The presence of an anchor is a fact; the absence of one is an inference.**
19. **Do not imply that capture anchoring addresses identity fraud.** Anchoring answers whether the evidence has a capture record. It says nothing about who filed. **The honest and stronger framing is decoupling: it settles the first question independently so identity work can be aimed at the second.**
20. **Do not imply we do real-time communication verification today.** Voice on a call, a face in a meeting and a document at onboarding are the same trust problem in other modalities, and they are a vein rather than a product.

### Do not repeat these figures until traced to a primary source

- The **11 to 57 percent** citation hallucination range
- The **98 percent** multimodal figure
- The **96 percent** detection-bypass figure
- The **5 to 50 percent** enterprise adoption split
- The **$32M / $35M** deepfake wire fraud, stated as both, audio call, where the widely reported case differs on both
- ⛔ **The $90 billion property-and-casualty fraud figure is RETIRED, not merely untraced.** The cited source says **$45 billion**. ⭐ **Prefer reported loss adjustment expense (~$85.4B, filed with regulators) over any fraud estimate, because the estimates do not reconcile with their own stated methods.**

✅ **The $30 billion market figure is supported.**

---

## Open questions the team should not resolve on its own

Live tensions, all evidenced on tape. Surfacing them is correct; picking a side unilaterally is not.

1. **Educate versus abstract.** Three incompatible positions within four days: *"entities in need of honest and educational support"* [22 Jul], *"having to educate people to the point of understanding is almost inevitably not going to happen"* [25 Jul, 46:33], and *"let's use the term and explain how it's not a red flag"* [25 Jul, 115:45]. The dial resolves it in the product. **A deck still has to pick a register.**
2. **Reach everyone versus approach one.** *"This is mostly everyone"* [27 Jul] against *"though we are reaching everyone, we shouldn't approach everyone"* [27 Jul, 42:11]. Not a contradiction: ambition and address are different scopes. Choose per slide.
3. **Which name fronts which pitch.** Working answer: hardware is Lemma speaking [15 Aug, 26:52]; Startup World Cup is the deepfake app, **pending Eric and Kirsten** [15 Aug, 25:31].
4. **Different certification standards for services versus products?** Open [15 Aug, 19:33].
5. **How usage gets measured for creator-directed allocation.** *"There's no way traditional mechanisms would track"* it [13 Aug, 7:47]. The mechanism is not solved, and CDA language must not imply it is.
6. **What the umbrella identity is called.** ⚠ **Foundation defines `indelible.Systems` as one sibling venture of three, and three live documents have used it as the founder and umbrella identity.** **This document no longer asserts either way.** **For the Steward, recorded at `SPRINT_STATUS.md` blocker 62.**

---

## The bigger frame (the research program in one breath)

- I work on **epistemic infrastructure**: the systems through which people create, verify, value, and act on what they know.
- One operating question: **under what conditions does trust-critical infrastructure remain a public good, and under what conditions does it become a site of extraction?**
- Three threads, one program: **verification** (prove what is real), **governance** (keep the infrastructure open and non-extractive), **accountability** (measure the gap between what systems claim and what they do).
- Harms from these technologies are not inevitable. **They flow from specific design choices, and choices can be made differently.** We make the other choice buildable.
- The deepest goal: that people can hold trustworthy ground, factual and literal, over the data that shapes their futures.

---

## Usage notes for the team

1. Lead with the person's stake ("so what"), not the cryptography. Nobody wakes up wanting a provenance layer; they wake up wanting to be believed and not exploited.
2. One scary truth per conversation, maximum, and always paired with the agency line that answers it.
3. Never name the stack unprompted. Describe functions ("proves origin and integrity," "you hold your own keys"), not networks or components.
4. When in doubt, downgrade the claim. "Built and tested" not "deployed." "Can" not "will." The honesty floor is the brand.
5. These lines are starting points, not scripts. Say it in your own voice; keep the substance exact.
6. **Every unusual element gets one plain sentence saying what it is and one saying why, before any sentence that assumes it.** Constitution v3.0, Value 6, binding. **Confusion is never a sign of depth.**
7. **House style: no em dashes, American English, APA 7th for any citation.**
