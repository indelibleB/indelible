# Indelible Foundational Articles 1 to 5
## Public-facing working drafts

**Status:** Working drafts, not yet publication-cleared

**Prepared:** December 1, 2026

**Editorial note:** These drafts use the current approved Indelible language and the latest product-state direction. `indelible.Imagery` and `indelible.Infrastructure` are described as pilot-build work for the Montana State Biochar Alliance project. The underlying blockchain systems and private architecture are intentionally not described.

---

# 1. Origin Is Not Truth
## What does a digital record actually prove?

**One-sentence answer:** A digital record is not the same thing as the event it represents or the claim someone makes about it, and provenance asks whether the record relied upon later can still be connected to its origin.

### Quick answers

**What does a digital record prove?** It can provide evidence about a defined record and its history, such as where the record entered a workflow or whether tested bytes match. It does not, by itself, prove that the represented event was truthful, unstaged, accurate, or sufficient for a decision.

**Is authenticity the same as truth?** No. Authenticity concerns whether a record is what it claims to be. Truth, reliability, and accuracy concern different questions about what the record represents and how it should be used.

**What is digital provenance?** Digital provenance is the inspectable relationship between a record and its origin as the record is stored, transferred, transformed, and interpreted.

**Publication-readiness:** **Draft-ready, pending product/legal review.** The conceptual claims in this article are supported by ratified Lemma sources. The Indelible wording is bounded to the current pilot-build state. This is not a legal opinion about admissibility or evidentiary weight in any jurisdiction.

When people ask whether a photograph is real, they may be asking several different questions at once. The most important first step is to separate the record from the event and from the decision that the record may influence.

Imagine a photograph of damage to a building captured for an insurance claim. The photograph is a record. The damaged building is the event or condition the record is being used to represent. The insurance claim is a statement that asks other people to rely on that record.

Now follow the record. It may pass through a phone, an application, a network, cloud storage, an insurer's claim system, an export tool, a screenshot, a resize, and a viewer. At each step, the record may be preserved, transformed, turned into a derivative, detached from its context, or replaced.

The questions are related, but they are not interchangeable:

- Did the file come from the claimed sensor?
- Did the record change after capture?
- Is the file being viewed the same record that entered the system?
- If it is a derivative, can its relationship to the original be explained?
- Does the image accurately represent the event it is being used to describe?
- Is the person using it making a claim that the record can support?

Those are not the same question. A system that answers one of them should not be described as if it answered all of them.

## A record is not the event

Those three layers can come apart. A record can be authentic as a record while being incomplete for the decision at hand. A genuine record can be presented with an exaggerated interpretation. A changed copy can be mistaken for the original. A derivative can be legitimate, but only if the workflow makes its relationship to the original visible.

The first discipline of provenance is therefore not a technology choice. It is asking which object is being checked and which claim that object is being asked to support.

## The record's next problem is continuity

Once a sensor produces a record, the record has a life after capture. The record is no longer only a moment at the sensor. It becomes an object that other systems move, store, transform, display, and interpret.

That is where a practical provenance problem begins. A later reviewer may be looking at a file that appears to be the same image, but appearance alone does not tell the reviewer whether the file is the original, an unchanged copy, a legitimate derivative, or an unexplained replacement.

That is the next question the series will follow:

> Can the record now being viewed still be connected to the record that entered the system, and can changes along the way be seen and explained?

Article 2 follows that journey in detail. Article 1 establishes why the journey matters: a decision can only be as inspectable as the relationship between the record being viewed and the record that entered the system.

There is a separate boundary worth naming briefly. A genuine, unchanged capture can still show a staged scene or a screen. Indelible does not solve that question, and it should not imply that it does. The primary product problem is what happens to the record after capture, not whether the camera can independently establish the truth of the physical scene.

## Three properties of a record

Archival science gives us a useful vocabulary.

**Authenticity** concerns the trustworthiness of a record as a record. Is it what it claims to be? Has it been tampered with or corrupted?

**Reliability** concerns the trustworthiness of a record as a statement of fact. Can it stand for the facts it is being used to describe?

**Accuracy** concerns the correctness of the content.

A record can be authentic without being reliable. It can be reliably created but still contain an inaccurate measurement. It can be accurate in one respect while being incomplete for the decision someone wants to make.

This is why the phrase “verified image” requires a follow-up question: verified for what?

## What an exact-byte check can establish

A cryptographic hash is an equality test over bytes.

A system calculates a digest from a defined record. Later, a verifier calculates the digest again over the file being checked. If the values match, the files match for the property being tested. If they do not match, the checked object differs from the recorded object, or the verifier is checking a different object.

The hash does not know whether the image is true. It has no opinion about the scene, the photographer, the claimant, or the institution using the image. It tells us whether the file being checked matches the file that was recorded.

That is valuable. It is also bounded.

## Where Indelible fits

The approved public position is that trust should be designed into the function of the tool rather than borrowed from the reputation of the organization providing it.

`indelible.Imagery` is deepfake prevention for insurance carriers, with a focus on establishing provenance at the moment of capture. It is currently in pilot-build stage. The related `indelible.Infrastructure` work is also in pilot build for the Montana State Biochar Alliance project, where spatial and environmental records introduce additional questions about measurement, processing, and custody.

The claim is not that a capture system proves everything about the world. The narrower contribution is to make the origin and integrity of a record more inspectable.

That does not establish that a scene was unstaged. It does not establish that a claimant was honest. It does not establish that the record is accurate for every purpose. Those questions still belong to procedure, context, corroboration, and human or institutional judgment.

## The better question

Instead of asking only whether a file is real, ask:

1. Where did this record enter the system?
2. Did the bytes change after that point?
3. What procedure created it?
4. What facts is it being used to represent?
5. What remains outside the proof?

A trustworthy system should make those distinctions easier to see, not blur them together.

## How the next four articles follow

Article 1 names the problem. The next four articles follow the same record toward a decision:

1. **A Record Has a Life After Capture** follows the record through the systems and handoffs it encounters after the sensor produces it.
2. **How Do We Know This Is the Same Record?** asks how a reviewer connects the file on screen to the record that entered the system.
3. **What Happens When a Record Is Transformed?** distinguishes unchanged copies from legitimate derivatives and unexplained replacements.
4. **Where Does Trust Move?** maps the people, devices, systems, and institutions that make the record's history and interpretation possible.

The series therefore moves from the meaning of a record, to its journey, to its identity, to its transformations, and finally to the trust relationships around it.

**Workshop prompt:** Give participants a fictional claim photograph, the event it depicts, and the statement someone wants to make about it. Ask them to separate the record, the represented event, and the claim. Then ask which parts concern origin, integrity, reliability, and accuracy. Save the detailed sensor-to-viewer chain for Article 2.

## Claim-level source review

| Draft claim or section | Evidence basis | Status | Review result |
|---|---|---|---|
| Authenticity, reliability, and accuracy are distinct properties | `duranti-reliability-authenticity-1995`; `interpares-authenticity-reliability-duranti` | `ratified` | Supported. The article uses the definitions as concepts, not as a claim that the product establishes reliability or accuracy. |
| An authentic record may still be unreliable or inaccurate | `duranti-reliability-authenticity-1995`; `interpares-authenticity-reliability-duranti` | `ratified` | Supported. The source expressly distinguishes authenticity from reliability and warns that sealing or time-stamping does not make a record reliable. |
| A hash comparison checks whether two files match for the tested bytes | `fre-902-13-14`, via `evidentiary-standing-hash-and-ledger` | `ratified` | Supported with a scope limitation. The source says matching hash values make it highly improbable that the original and copy are not identical. The article does not call this a truth test. |
| An exact-byte match does not establish what the original depicts | `fre-902-13-14`; `vermont-12-vsa-1913` | `ratified` | Supported. FRE 902(14) is limited to authentication, and Vermont expressly excludes truthfulness, validity, and legal status of contents from its presumption. |
| A genuine capture can depict a staged scene or a screen | Approved threat-model boundary | House limitation | Kept only as a brief limitation. It is not presented as Indelible's primary problem or solution. |
| `indelible.Imagery` is deepfake prevention for insurance carriers and is in pilot-build stage | Current approved language and user-confirmed product state | Project-approved | Safe for this draft. Final public copy still requires product-owner review. |
| `indelible.Infrastructure` is in pilot build for the Montana State Biochar Alliance project | Current user-confirmed product state | Project-approved | Safe for this draft. Do not expand this into a claim of deployment, accuracy, or validated field performance. |

### Ratified sources for publication

- `duranti-reliability-authenticity-1995`, Duranti, L. (1995), *Reliability and authenticity: The concepts and their implications*.
- `interpares-authenticity-reliability-duranti`, Duranti, L. (2007), *It is all about trust: The reliability, accuracy and authenticity of digital records*.
- `fre-902-13-14`, Judicial Conference of the United States, Advisory Committee on Evidence Rules (2017), *Federal Rules of Evidence 902(13) and 902(14), with the 2017 Advisory Committee Note*.
- `vermont-12-vsa-1913`, Vermont General Assembly (2024), *Blockchain enabling; 12 V.S.A. § 1913, blockchain technology*.

### Claims deliberately excluded

This article does not claim that Indelible proves truth, proves that a scene was unstaged, identifies a dishonest claimant, guarantees measurement accuracy, establishes legal admissibility, eliminates human or institutional judgment, or removes all trust dependencies. It does not disclose private blockchain architecture.

**Publication gate:** **Draft-ready, pending product/legal review.** Before publication, confirm the current pilot wording, run a final citation-key check against `CITATIONS.md`, and have a qualified reviewer approve any sentence that could be read as a legal or insurance-process claim.

---



# 2. A Record Has a Life After Capture
## What happens after a photo is taken?

**One-sentence answer:** Capture is only the beginning of a record's life. Afterward, the record moves through devices, applications, networks, storage, exports, and institutions, and each transition can affect what a later reviewer can verify.

### Quick answers

**What happens to a digital record after capture?** It may be copied, transferred, stored, displayed, resized, converted, annotated, or replaced as it moves through devices, applications, networks, and institutions.

**Why does a digital record's lifecycle matter?** Each handoff can preserve the record, create a derivative, detach context, or make later verification harder. A trustworthy workflow makes those transitions visible and explainable.

**Is every post-capture change an attack?** No. Most changes are ordinary workflow operations. The provenance question is whether the change and its relationship to the earlier record can be identified.

A photograph does not travel through the world as a single, untouched object. It may be captured by a sensor, processed by a device, passed through an application, uploaded to storage, copied into a claim system, exported for review, and displayed on a screen.

At every step, something may happen to the record. It may remain the same. It may become a derivative. Its metadata may be separated. Its context may be lost. A replacement may be presented as if it were the original.

The point is not that every transition is an attack. Most are ordinary operations. A phone creates a file. A platform creates a smaller version. An insurer moves material between systems. A reviewer opens an attachment. The provenance question is whether those operations remain visible and explainable.

## Follow one record toward a decision

Consider a fictional insurance claim photograph.

1. A sensor captures an image.
2. The device creates and stores a file.
3. An application prepares the file for upload.
4. A network transfers it.
5. A storage system retains it.
6. A claim platform copies or transforms it.
7. An adjuster or investigator views it.
8. An institution makes a decision using it.

The important question changes as the record moves. At capture, the question is where the record came from. During transfer and storage, the question is whether it changed. During processing, the question is whether the new object is an original, a copy, or a derivative. During review, the question is whether the person making the decision can see that history.

A trustworthy workflow does not need to pretend that no transformations occurred. It needs to distinguish preservation from transformation and documented transformation from unexplained replacement.

## Why the endpoint is not enough

The file on a reviewer's screen is an endpoint, not automatically an origin. Its appearance may be consistent with the original while its bytes, metadata, or provenance relationship are different.

That does not make the endpoint fraudulent. It means the endpoint needs a relationship to the earlier record if the decision depends on origin and integrity.

This is also why a storage provider, application, or platform cannot be treated as the entire provenance story. Each may be one part of the path. The record's history is distributed across the handoffs.

## Where Indelible fits

`indelible.Imagery` is exploring capture provenance and record continuity for insurance carriers in pilot-build stage. The related `indelible.Infrastructure` work is in pilot build for the Montana State Biochar Alliance project.

The bounded contribution is not control over every system a record may enter. It is an effort to make the origin and integrity relationship more inspectable as a record begins its journey. The pilot build does not establish continuity across every external application, platform, storage provider, or institutional process.

## The next question

Once we can describe a record's journey, we need a way to ask whether the object at the end is still the object that entered the system. That is the subject of Article 3.

**Workshop prompt:** Map the lifecycle of one fictional claim image. Mark the sensor, device, application, network, storage system, transformation, viewer, and decision. At each handoff, identify what could be preserved, changed, detached, or replaced.

**Publication status:** **Architecture-ready, pending claim-level source review.** Use the lifecycle as a conceptual model unless a specific external workflow is cited from a ratified source.

---

# 3. How Do We Know This Is the Same Record?
## Connecting the file on screen to the record that entered the system

**One-sentence answer:** To say that a file is the same record requires a defined object, a defined comparison, and a visible relationship between the object being checked and the object that was recorded.

### Quick answers

**How can you tell whether a file is the same record?** Define the object being checked, compare the relevant property such as exact bytes, and verify the relationship between that object and the recorded origin.

**Does a matching hash prove that an image is true?** No. A matching hash can show that the tested files match for the defined bytes. It does not prove what the image depicts, whether the scene was staged, or whether the interpretation is accurate.

**What is the difference between a copy and a derivative?** An unchanged copy matches the defined original for the tested bytes. A derivative is a new object created by a transformation and should have a visible relationship to the original.

“Is this the same image?” sounds simple until a record has moved through several systems.

The image may look the same while the file has been resized. The bytes may differ while the transformation is legitimate. A copy may match exactly while the context around it has been lost. A file may have the right name while having been replaced.

The first step is to stop treating visual familiarity as proof of identity.

## Four objects that people often confuse

A workflow may contain:

- **The recorded object:** the file or defined record created at the point of capture.
- **An unchanged copy:** a byte-for-byte match to the recorded object.
- **A derivative:** a new object created through a documented transformation.
- **A replacement:** an object presented in place of the recorded object without a visible relationship explaining the change.

These objects may look similar. They do not carry the same evidence.

A derivative is not automatically bad. Cropping, resizing, format conversion, redaction, and annotation can be legitimate. The problem is not change itself. The problem is invisible change or a new object being mistaken for the old one.

## What a hash can answer

A cryptographic hash creates a value from defined bytes. A verifier can calculate the value again over a file and compare the results.

If the values match, the files match for the property being tested. If they do not match, the checked object differs from the recorded object, or the comparison is being made against a different object.

That is a strong and useful statement. It is not a statement about the truth of the scene, the honesty of the person who made the record, or the accuracy of the interpretation placed on it.

The comparison must also name the object. “The image was verified” is incomplete. Was the original file verified? A derivative? A manifest? A rendered view? The answer changes the meaning of the result.

## Identity is more than a filename

A filename is a label. A timestamp in a user interface is a label. A platform's claim that a file is original is a claim made by the platform. A useful provenance process identifies what was recorded, how it is connected to the object being checked, and what changed between them.

This is why identity and integrity should be discussed together but not collapsed into one word. Integrity asks whether the defined object changed. Identity asks whether the object being checked is the object the workflow says it is.

## Where Indelible fits

The public contribution being explored by `indelible.Imagery` is a more inspectable relationship between a record's origin and its stored form. The venture is in pilot-build stage for insurance. This does not mean a hash proves what a file depicts, or that a matching file proves a truthful scene.

The related `indelible.Infrastructure` work is in pilot build for the Montana State Biochar Alliance project. It raises the same continuity questions for spatial and environmental records, where processing and reconstruction may create additional objects and relationships.

## The next question

If legitimate workflows create new objects, what should happen when a record is resized, screenshotted, re-encoded, or otherwise transformed? Article 4 follows that problem.

**Workshop prompt:** Give participants an original, an unchanged copy, a derivative, and an unexplained replacement. Ask them to identify which relationships are visible, which are missing, and which questions a byte comparison can answer.

**Publication status:** **Draft-ready, pending product and legal review.** Ratified support includes `duranti-reliability-authenticity-1995`, `interpares-authenticity-reliability-duranti`, `fre-902-13-14`, and `vermont-12-vsa-1913`. Do not present this as a universal admissibility claim.

---

# 4. What Happens When a Record Is Transformed?
## Metadata, screenshots, re-encoding, and the difference between continuity and lineage

**One-sentence answer:** A transformed file may preserve what a person sees while breaking exact-byte continuity or the visible relationship to the original, so the workflow must distinguish a legitimate derivative from an unexplained replacement.

### Quick answers

**What happens when a digital record is transformed?** The new file may preserve visual content while becoming a different byte object. The workflow should identify the transformation and preserve the relationship to the original where that relationship matters.

**Does a screenshot preserve the original record?** Usually not as an exact-byte object. It may preserve some visible content while creating a new file and losing or separating metadata and provenance context.

**Is metadata the same as provenance?** No. Metadata can support provenance, but it may be removed, rewritten, detached, or ignored. Provenance also requires an explainable relationship between records and their transformations.

Digital systems transform records constantly. Images are resized for upload. Files are converted into different formats. Platforms recompress media. A person takes a screenshot. An application exports a preview. A reviewer receives only the latest version.

These operations may be ordinary and legitimate. They still change the object.

## Three kinds of continuity

**Visual continuity** means that a person sees substantially the same content.

**Byte continuity** means that the exact stored bytes remain the same.

**Provenance continuity** means that the file being reviewed can still be connected to its origin and to the transformations that produced it.

A screenshot may preserve visual continuity while breaking byte continuity and provenance continuity. A resized image may represent the same subject while being a new file. A file conversion may be necessary for a workflow while requiring a documented relationship to the original.

The phrase “nothing changed” is therefore incomplete. Nothing changed visually may be true while the bytes and provenance relationship changed.

## Metadata is not the whole record

Metadata can carry useful information about capture, processing, or authorship. But metadata can be removed, rewritten, detached, or ignored by a receiving system. A provenance relationship that depends entirely on a field surviving every transfer may fail when the workflow treats that field as optional.

This does not make metadata useless. It means metadata is one part of a continuity design. A workflow must say what it needs to preserve and how a verifier reconnects the derivative to the original.

## Exact equality and transformation lineage are different

An exact-byte check is strict. It can show whether the file being checked matches the defined file that was recorded. It does not by itself explain a legitimate resize or crop.

Transformation lineage answers a different question: what happened between the original and the derivative? A mature workflow may need both an unchanged original and a documented chain of derivatives.

A system should not treat a derivative as a failed original without explaining the difference. It should also not treat a derivative as the original simply because it looks similar.

## Where Indelible fits

The pilot-build work associated with `indelible.Imagery` explores how origin and integrity can remain more inspectable for a defined stored record. It does not claim to survive arbitrary transformation or to solve every derivative-lineage problem.

The related `indelible.Infrastructure` work is in pilot build for the Montana State Biochar Alliance project. Its spatial and environmental context makes transformation, processing, and reconstruction questions especially important, but pilot build is not the same as validated field performance.

The underlying implementation and private blockchain systems are not part of this public explanation.

## The next question

Every continuity design creates dependencies. Who operates capture, storage, transformation, verification, and the decision process? Article 5 asks where trust moves across that system.

**Workshop prompt:** Move a fictional image through a resize, screenshot, export, and format conversion. Record what remains visually, what remains byte-for-byte, and whether the relationship to the original remains visible.

**Publication status:** **Architecture-ready, held for source ratification.** Final publication requires ratified standards and durability sources for any external claims about particular provenance formats or transport behavior.

---

# 5. Where Does Trust Move?
## The people, devices, systems, and decisions around a record

**One-sentence answer:** Provenance does not eliminate trust. It changes where trust is placed, and a defensible system makes those dependencies visible instead of hiding them behind a technology label.

### Quick answers

**Does provenance eliminate trust?** No. Provenance can make some dependencies and changes more visible, but people, devices, software, institutions, procedures, and infrastructure still matter.

**Where does trust reside in a digital record system?** Trust may be distributed across capture, storage, transfer, transformation, verification, interpretation, and the institution that acts on the result.

**What does “blockchain verified” prove?** The phrase is incomplete without defining what was recorded, what was checked, which file or object was checked, what dependencies surround it, and who decides what the result means.

A record does not verify itself in isolation. Someone designs the capture process. A device produces an output. An application handles it. A storage system retains it. A verifier checks it. An institution decides what the result means.

Each step may be technically sound and still depend on people, policies, software, devices, or infrastructure.

## A trust map for one record

For the fictional insurance photograph, ask:

- Who controls the sensor and capture process?
- What does the device record?
- Which application prepares the file?
- Who operates the transfer and storage path?
- What happens when a derivative is created?
- Who can verify the relationship between the file and its origin?
- Who interprets the result?
- Who makes the final claim or payment decision?

The answers form a trust topology. Some dependencies may be visible and testable. Some may be replaceable. Some may remain open questions. None should be erased by saying that a system is “trustless.”

## What a technical proof can and cannot carry

A technical check can make a defined relationship visible. It may show that two objects match, that a change occurred, or that a record has a documented connection to an earlier object.

It does not decide whether the event was important, whether the procedure was adequate, whether the measurement was accurate, or whether an institution should act. Those are questions of context, procedure, expertise, and judgment.

The point of a provenance system is not to make those questions disappear. It is to prevent a system from quietly claiming that its answer to one question settles all of them.

## Why technology labels are not enough

“Blockchain verified” does not tell a reader what was recorded, who controls the surrounding workflow, where the underlying file lives, what changes remain visible, or who interprets the result.

The public explanation should begin with the record and the decision, not with the name of an infrastructure category. A technology may support a trust design, but the category name is not the design.

## Where Indelible fits

Indelible is exploring infrastructure that makes the origin and integrity of records more inspectable. `indelible.Imagery` and `indelible.Infrastructure` are in pilot-build stage for the Montana State Biochar Alliance project. Other ventures have no working prototypes.

The underlying blockchain systems, stack composition, implementation details, vendor names, contracts, addresses, and deployment details remain private research and development. The public claim is conceptual and bounded: make the record's relationship to its origin more checkable, state the remaining dependencies, and do not present the result as a replacement for institutional process.

## The series continues

The next articles can now examine more specific questions without losing the spine. Detection can be discussed as a downstream response. Sensors can be discussed as the point where an input enters the system. Spatial reconstruction can be discussed as a chain of measured and inferred objects. Chain of custody can be discussed as the human and institutional side of the same lifecycle.

Trust did not disappear. The goal is to make its location easier to see.

**Workshop prompt:** Build a trust map for the fictional record. Mark each dependency as visible, hidden, replaceable, or unresolved. Then ask which dependency the proposed verification actually reduces and which dependencies remain.

**Publication status:** **Architecture-ready, pending claim-level source and product review.** Do not include private stack details or claims of universal decentralization, privacy, permanence, or trustlessness.
