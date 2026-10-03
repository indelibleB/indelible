# Threat model grounding: the shared adversary base

> **What this document is.** **The evidence layer beneath the venture threat models.** **It records which adversaries are established, which are scoped out by the literature, and which attacks are demonstrated rather than theoretical, with every claim resolving to a corpus node read from a primary source.**
>
> ⚠ **What this document is NOT.** **It is not a threat model.** **The threat model is 1D Security and Quality's deliverable, per the engineering playbook and per resume point 2.** **1G's stated contribution is grounding: papers and repeatable results, not assertion.** **Nothing here recommends a control, rates a risk or makes a security judgement.**
>
> **Author:** 1G Research & Dev Lead, 12 September 2026, at the Steward's direction. **Owner of what is built on it: 1D.**
> **Status:** canon, always current. **Revised in place as the corpus moves.**

---

## Why this exists, and what it supersedes

**Two threat models were written in February 2026 and live in [`docs/archive/earlyDays/security/`](../../archive/earlyDays/security/).** **`THREAT_MODEL.md`, 671 lines, STRIDE, by 1D. And `THREAT_MODEL_AND_DEVICE_ADAPTATION.md`, 70 lines, five stress-test scenarios.**

⭐ **They stay exactly where they are.** **Archival law is archive-never-delete, and archives keep the names they were written under.** **They are the record of what we believed in February and they remain readable as that.**

🚨 **They are superseded rather than moved, because both assert things current claim law forbids or that we have since disproved.** **Recorded here so the supersession is legible rather than silent:**

| What the February documents assert | What is now established |
|---|---|
| The venture is `indelible.Blob` | **Retired 15 August 2026.** The venture is `indelible.Imagery` |
| TEEPIN signs each capture as a live capability | **B2 is written, unit-tested and NOT deployed.** The signature is a session bind, stored as a String, not verified on-chain |
| *"hardware attestation + blockchain immutability + sensor forensics provides strong protection"* | **Claim law forbids pairing a hardware word with a truth word.** **Device grade is self-reported by the capture client** |
| An on-chain Protocol Registry burns compromised TEE certificate ranges | **Designed nowhere, built nowhere.** **No such registry exists in the deployed contract** |
| A steganographic LSB watermark carries the Sui digest in the file | ⛔ **We store ZERO bytes in the file.** **This directly contradicts the current architecture and is one of our strongest properties** |
| Without that watermark a file is *"legally inadmissible"* | **A legal claim we have no standing to make.** **PC-1 established that even PRNU's courtroom use is expert testimony, not a settled ruling** |
| LiDAR and motion fusion flags a re-photographed monitor as *"Low Integrity"* | **That is RF-4, which is research.** **No such detector exists.** **Sony ships the nearest thing and no independent evaluation of it exists** |

⭐⭐ **The February documents were not careless. They were written before the evidence existed.** **Recording the gap is how the honesty floor applies to our own history.**

---

## The shared adversary base

**Everything below applies to every venture.** **Per-venture documents inherit it and add only what differs.**

### A1. The possessing adversary, and this is the one that matters

**The party who holds the device is the party whose claim depends on the answer.** **In insurance the claimant owns the phone.**

🚨 **Five independent literatures scope this adversary OUT, and the corpus has now read all five.** **Vronicle declares physical attacks out of scope while correctly treating the camera operator as malicious. SynthID scopes robustness to adversaries with *"limited information and constrained compute."* The C2PA Certificate Policy checks the device only at enrollment. A quantum-IoT survey rests on physical access being *"often impractical."* Cao's CMOS sensor PUF is independent of external illumination by design.**

⭐ **Two face it directly, and neither is about imaging:** [[ruhrmair-virtual-proofs-of-reality]], whose model *"allows the prover to open, inspect and alter these objects,"* and [[remote-inspection-adversary-controlled-environments-2023]], where the room itself is the unclonable object.

**Nodes:** [[vronicle-tee-video-provenance]], [[sensopuf-2026]], [[ruhrmair-virtual-proofs-of-reality]], [[remote-inspection-adversary-controlled-environments-2023]].

### A2. Possession is authorization, and it is a property of the model rather than a bug

**Katz, EUROCRYPT 2007:** an adversary given a token *"can do no more than observe the input/output characteristics of this token."* **Choosing the inputs is not excluded.** **Goyal et al., TCC 2010, for the stateless case:** *"Pj can run M multiple times on inputs of its choice."*

🚨 **A secure element that signs what it is handed, in an adversary's possession, does not violate the formal model. It is what the model grants the holder.** **This is escalation 20's mechanism, and it predates the exploit by nineteen years.**

**Nodes:** [[katz-tamper-proof-hardware-uc-2007]], [[goyal-founding-crypto-tamper-proof-tokens-2010]], [[buchanan-c2pa-android-broken-2026]].

### A3. 🚨 A gap in the literature that is exactly our deployment

**Gennaro et al., TCC 2004, model an adversary who MODIFIES the key and cannot freely invoke it.** **Katz and Goyal model one who freely INVOKES and cannot modify.** ⚠ **A rooted phone in a claimant's hands is both at once, and no paper in this corpus models both together.**

**This should be stated as an open problem in any threat model rather than assumed away.** **Node:** [[gennaro-algorithmic-tamper-proof-2004]].

### A4. What detection must be wired to

**Gennaro et al. prove algorithmic tamper-proof security is achievable if and only if the device has a self-destruct capability and hardwired public parameters from a separate untamperable source.** **Without the self-destruct,** *"any cryptographic algorithm can be completely broken by a memory tampering attack."*

⭐ **Detection alone is not a control. Detection wired to a consequence is.** **ADR-008's fail-closed ladder is our nearest equivalent and it acts at verification rather than at capture.**

### A5. The analog hole, conceded by the people selling against it

**Sony, in its own product copy:** *"A digital signature alone cannot determine whether the captured image is of an actual 3D subject, or of an image or video projected on a high-definition monitor."* **Friedman, 1993:** *"it will always be possible to lie with a photograph."*

⛔ **This is permanent and no venture's threat model may treat it as mitigable.** **Nodes:** [[sony-camera-authenticity-3d-depth]], [[friedman-trustworthy-digital-camera-1993]].

### A6. Our own two exposures, stated first

*   🚨 **The verifier discloses to TWO observers.** **A direct `getObject` naming the capture to a public RPC, then a blob fetch by ID to the public Walrus aggregator, correlatable within one verification.** Node: [[our-verifier-network-exposure]].
*   🚨 **What we publish on chain is permanent and unstrippable.** **The standard `Capture` path publishes GPS, motion data, device key and a stable `creator` address.** ✅ **Sovereign mode, the default, publishes materially less. `creator` survives both.** Node: [[world-privacy-forum-c2pa-review-2025]].

---

## Per-venture documents

**Each inherits the base above and adds only what differs.** ⚠ **All four are scaffolds pending 1D. None contains a control recommendation.**

| document | venture | what differs from the base |
|---|---|---|
| [`THREAT_MODEL_IMAGERY.md`](THREAT_MODEL_IMAGERY.md) | **`indelible.Imagery`** | **The claimant is the adversary and owns the device.** Claim-photo exposure conditions, the reach tier's PRNU limits, intake-portal stripping |
| [`THREAT_MODEL_INFRASTRUCTURE.md`](THREAT_MODEL_INFRASTRUCTURE.md) | **`indelible.Infrastructure`** | **Spatial and reconstruction.** A rendered viewpoint no sensor recorded; environmental remote sensing |
| [`THREAT_MODEL_SYSTEMS.md`](THREAT_MODEL_SYSTEMS.md) | **`indelible.Systems`** | **AI coordination and constraint.** Embodied agents, unsigned sensor input as a command channel, evaluation that does not survive the test signal |
| [`THREAT_MODEL_LEMMA_OPEN.md`](THREAT_MODEL_LEMMA_OPEN.md) | **Lemma open research** | **Anything relevant to the shared infrastructure and not tied to a named venture.** Sensor roots, formal foundations, standards and policy |

**`indelible.Infrastructure` replaced `omniSplat` by Steward ruling on 11 September 2026. ✅ Propagated into foundation on 17 September 2026** by S0 at the weekly roll, together with the correction that **Lemma holds guiding principles rather than "constitutional standards."** **Blocker 33 is closed.** *(This line read "is NOT yet propagated into foundation" until 17 September. **It went stale the moment the propagation it described was completed, and it was corrected by S0 on explicit Steward authorization rather than on S0's own authority**, because canon belongs to its owners and an easy line is exactly where that rule would otherwise start eroding.)*
