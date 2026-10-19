// The site's words, in one place, for the Steward's review.
//
// DRAFT, 1 October 2026. Every line comes from material already written down:
//   Home        docs/foundation/GUIDING_PRINCIPLES_DRAFT.md (the root draft, not yet ruled)
//   Imagery     ../indelible.Imagery/docs/foundation/CLAIM_LAW.md and the approved Startup World Cup poster
//   Infrastructure  ../indelible.Infrastructure/docs/foundation/GUIDING_PRINCIPLES_DRAFT.md and its claim law
// Claim law binds every line: say only what is proven, label roadmap as roadmap, state limits
// before anyone asks, never pair a hardware word with a truth word. House style: no em dashes.

export const HOME = {
  // Boiled down from the Steward's own description of the company (review of 6 October 2026,
  // docs/products/brand/transcriptions/): who we are before what we hold ourselves to.
  hero: {
    title: 'Building alternative structures to improve how technology treats people.',
    lead: 'Records of our work, our land and our lives that we can make, keep and check for ourselves, with no single company in control, and the value flowing back to the people who create them.',
    start: 'We start where a digital record is first made, so that the decisions that rest on it later are grounded in what actually happened.',
  },
  values: {
    title: 'What we hold ourselves to',
    lead: 'indelible. is the shared standard of business and technology behind each of its endeavors. Each endeavor is its own organization, and each answers to these.',
    items: [
      { name: 'Honesty, including about ourselves', line: 'We say only what we can prove, label everything else as roadmap, and name our limits before anyone asks.' },
      { name: 'No single point of control', line: 'Nobody, ourselves included, should be able to quietly rewrite, withhold or revoke your record.' },
      { name: 'You are the author, not the subject', line: 'People hold their own records, and we build so the value those records create can flow back to them.' },
      { name: 'Choice, never force', line: 'We build the alternative and let people choose it because it holds a better standard.' },
      { name: 'Responsibility for consequences', line: 'We weigh what our work does downstream, and we do not build tools designed to harm.' },
      { name: 'Comprehension before intrigue', line: 'If something is unusual, we say plainly what it is and why. Confusion is never a sign of depth.' },
    ],
  },
  endeavors: {
    title: 'The endeavors',
    // Headers and cards speak to the records and the certainty, not to one industry (Steward, 19 October
    // 2026); the stories below still carry the wildfire and insurance cases. "Building" keeps it roadmap.
    Infrastructure: 'Building records of places, from drone surveys to 3D models, that anyone can check against the original capture.',
    Imagery: 'Deepfake prevention: proof, made at capture, of where a photo came from and that it has not changed since.',
  },
}

export const INFRASTRUCTURE = {
  // From the R-CON 2026 deck and white paper (indelible.Infrastructure, docs/products/rcon/, 8 October
  // 2026) and the team's answers of 6 October. The lead and the opening paragraph speak to the record,
  // not one industry (Steward, 19 October 2026); the stories carry the wildfire case. Words: no "splat", "blockchain", "hash", "analysis", "tamper-proof",
  // "digital twin"; nothing "protects" what only makes change visible; general technology terms, never
  // a network's name. Claim law: no production system, a prototype nearing beta testing, everything
  // else roadmap; no method described (R-CON rule 2); insurance is Imagery's. No case is cited: none
  // of the deck's cases (the Camp Fire, the LA fires, the Maryland crash model) is ratified yet.
  lead: 'Records of places that anyone can check against the original capture.',
  body: [
    'Decisions about land, infrastructure and the environment run on records of places, and every one is a comparison: what is there now, against what was there before. Today the before is a file in a folder, and files are easier than ever to edit, re-date or swap, with nothing to show it.',
    'indelible.Infrastructure is building a record that is more than a file: each capture signed and fingerprinted the moment it is taken, each 3D model pointing back to exactly the captures that built it, and both anchored on a public record no single party controls, so anyone holding a copy can check it without trusting us.',
  ],
  // The general story, over the hillside (deck slides 2, 3 and 7), general throughout (Steward, 19 October 2026).
  story: [
    { at: 0.0, title: 'Decisions about land, infrastructure and the environment run on records of places: inspection photos, drone surveys, 3D models.' },
    { at: 0.1, title: 'A 3D model of a place is built from many captures.' },
    { at: 0.42, title: 'Every decision is a comparison: what is there now, against what was there before.' },
    { at: 0.49, title: 'If you cannot check the before, you cannot trust the after.' },
    { at: 0.56, title: 'And a record of a place can be edited, re-dated or swapped, with nothing in the file to show it.' },
    { at: 0.76, title: 'indelible.Infrastructure is building records of places that anyone can check, from the moment of capture.' },
    { at: 0.92, title: 'Document the place. Then anyone can compare.' },
  ],
  // The use case (the deck's wildfire scenario and its three illustrations; Steward, 9 October 2026).
  useCase: {
    // General first, then one example, so a reader can picture their own use (Steward, 19 October 2026).
    tag: 'An example use case',
    title: 'Was the clearance done before the fire?',
    lead: 'A utility keeps a record that the brush along its power line was cleared before fire season. After a fire, two images of the same stretch of line disagree. This is how the record would settle which one is the original capture, once built.',
    steps: [
      { n: '01', name: 'Capture', line: 'A drone surveys the cleared line. Each photo is signed and fingerprinted the moment it is taken.', image: '/infrastructure/how-capture.webp', alt: 'A drone over a power line between trees, the cleared ground beneath it, and the photo it took.' },
      { n: '02', name: 'Record', line: 'When, where and on which device, set at capture, and kept with every 3D model built from it.', image: '/infrastructure/how-record.webp', alt: 'The photo inside a cube, with a clock, a map pin and a camera around it.' },
      { n: '03', name: 'Anyone checks', line: 'After a fire, the auditor checks the image they were sent against its record. Equal means it is the original capture, unchanged.', image: '/infrastructure/how-check.webp', alt: 'A browser showing two files with matching images and matching fingerprints, an equals sign between them.' },
    ],
    story: [
      { at: 0.0, title: 'For example: a utility clears the brush along a power line before fire season.' },
      { at: 0.14, title: 'Capture.', line: 'A drone surveys the cleared line. Each photo is signed and fingerprinted the moment it is taken.' },
      { at: 0.38, title: 'Record.', line: 'When, where and on which device, set at capture, and kept with every 3D model built from it.' },
      { at: 0.62, title: 'After a fire, anyone checks.', line: 'The auditor checks the image they were sent against its record. Equal means it is the original capture, unchanged.' },
    ],
  },
  // Said before anyone asks (deck slide 7's limit and appendix A2; white paper, "Honest limits").
  limits: {
    title: 'What it does not settle',
    items: [
      { name: 'What reached the sensor', line: 'A record can show which capture is the original and that it has not changed. It cannot show the scene was real: a camera pointed at a convincing screen, or a position from a forged satellite signal, is recorded faithfully. No record settles that, ours included.' },
      { name: 'What the image shows', line: 'Whether the brush was cleared stays the investigator\'s call. The record settles which image carries the weight.' },
      { name: 'Comparisons between unlike captures', line: 'A before and an after compare well only when they were captured comparably, and a baseline loses value as it ages.' },
    ],
  },
  // Laid out as indelible.Imagery's is (Steward, 19 October 2026); MRV spelled out for a first-time reader.
  recognition: {
    title: 'Recognition',
    items: [
      { name: 'R-CON 2026 Builders Hackathon, Reality Capture Network', line: 'First place, for wildfire resilience and for measurement, reporting and verification of rare earth minerals.' },
    ],
  },
  status: {
    title: 'Where it stands',
    first: 'There is no production system yet. The pieces are built; connecting them is the work.',
    items: [
      { tag: 'Researched', line: '3D reconstruction from ordinary drone photos and video, developed across two funded research phases.' },
      { tag: 'Prototype', line: 'The capture record, signed at capture, for photos and video. Nearing beta testing.' },
      { tag: 'Next', line: 'One pipeline, end to end: capture, 3D model and record.' },
      { tag: 'Roadmap', line: 'The same record for minerals, construction and carbon.' },
    ],
  },
}

export const IMAGERY = {
  lead: 'Deepfake prevention, from the moment a photo is taken.',
  body: [
    'Two things break at once when anyone can fabricate a convincing photo for free: fake evidence passes as real, and real evidence is dismissed as fake.',
    'indelible.Imagery proves two things about a photo, made at the moment it is taken: where it came from, and that it has not changed since. Everything else is roadmap, and says so.',
    'Prevention here means a fabricated image cannot pass as a genuine capture. It does not stop anyone lying about what a genuine photo shows.',
  ],
  // Laid out after the Startup World Cup solution slide and its poster illustrations (Steward,
  // 2 October 2026): the headline is the slide's own, the images are the poster's, web copies in
  // public/imagery/.
  steps: {
    title: 'How it works',
    headline: 'Made at capture.',
    subhead: 'Not inferred afterward.',
    items: [
      { n: '01', name: 'Capture', line: 'Take the photo as usual, on a real phone. Software pretending to be a phone is refused.', image: '/imagery/how-capture.webp', alt: 'A phone in front of the outline of a house, a photo on its screen.' },
      { n: '02', name: 'Fingerprint', line: 'A fingerprint of the exact file goes on a public record no single party controls.', image: '/imagery/how-fingerprint.webp', alt: 'The photo inside a cube, a fingerprint on its surface.' },
      { n: '03', name: 'Anyone checks', line: 'Recompute it in any browser. Equal means unchanged. One changed pixel fails.', image: '/imagery/how-anyone-checks.webp', alt: 'A browser showing the photo on the phone and the photo as a file, with matching fingerprints and an equals sign between them.' },
    ],
    // The same three steps as one insurance claim, in 3D (Steward, 2 October 2026): who acts at each
    // step, the policyholder and then the carrier. Nothing says we file or process claims, and the
    // last line keeps the prevention limit from the body above.
    story: [
      { at: 0.0, title: 'Damage at home, and a claim to file.', line: 'The policyholder photographs it right there, on their own phone.' },
      { at: 0.2, title: 'Capture.', line: 'A real phone, used as usual. Software pretending to be a phone is refused.' },
      { at: 0.4, title: 'Fingerprint.', line: 'In that moment, a fingerprint of the exact photo goes on a public record no single party controls.' },
      { at: 0.62, title: 'The carrier checks.', line: 'It recomputes the fingerprint of the photo it received. Equal means it is the photo that was taken.' },
      { at: 0.86, title: 'Where it came from, and that it has not changed since.', line: 'Not what it shows: that is still for the claim to establish.' },
    ],
  },
  // Two results, said once and plainly (Steward, 19 October 2026: not boisterous). Both 2026, both
  // indelible.Imagery's entries; names as the Steward gave them.
  recognition: {
    title: 'Recognition',
    items: [
      { name: 'MSU Venture Competition, 2026', line: 'Second place, Social Impact.' },
      { name: 'UM Startup Challenge, 2026', line: 'Most Innovative.' },
    ],
  },
  priorities: {
    title: 'Top Priorities',
    // Per-capture signing and self-reported details left the band on 9 October 2026 (Steward): both are
    // to be fixed in the prototypes before any showing or beta test. Imagery's claim law still lists them.
    lead: 'The limits that travel with it, said before anyone asks.',
    items: [
      { name: 'The analog hole', line: 'A real camera photographing a screen that shows generated imagery passes both checks. No system we or anyone else builds settles that case today.' },
      { name: 'Checking is not private yet', line: 'A default check reveals the record to one provider and the file to another.' },
    ],
  },
  // The 3D story's captions, at their points in the scroll (2 October 2026). From the body and
  // steps above, which follow this endeavor's claim law: only origin and integrity, made at
  // capture; nothing about signing in hardware, which is not deployed; one changed pixel fails.
  story: [
    { at: 0.0, title: 'Two photos. One was taken, one was generated.', line: 'Side by side, nobody can tell which.' },
    { at: 0.13, title: 'When anyone can fabricate a convincing photo for free,', line: 'fake evidence passes as real, and real evidence is dismissed as fake.' },
    { at: 0.26, title: 'Capture.', line: 'The photo is taken as usual, on a real phone. Software pretending to be a phone is refused.' },
    { at: 0.4, title: 'Fingerprint.', line: 'A fingerprint of the exact file goes on a public record no single party controls.' },
    { at: 0.54, title: 'Anyone checks.', line: 'Recompute it in any browser. Equal means unchanged.' },
    { at: 0.64, title: 'The generated one was never captured.', line: 'There is no record for it to match.' },
    { at: 0.72, title: 'Change one pixel,', line: 'and the whole fingerprint changes. It no longer matches.' },
    { at: 0.86, title: 'Where it came from, and that it has not changed since.', line: 'That is what indelible.Imagery proves.' },
  ],
}
