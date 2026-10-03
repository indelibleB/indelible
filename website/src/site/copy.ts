// The site's words, in one place, for the Steward's review.
//
// DRAFT, 1 October 2026. Every line comes from material already written down:
//   Home        docs/foundation/GUIDING_PRINCIPLES_DRAFT.md (the root draft, not yet ruled)
//   Imagery     ../indelible.Imagery/docs/foundation/CLAIM_LAW.md and the approved Startup World Cup poster
//   Infrastructure  ../indelible.Infrastructure/docs/foundation/GUIDING_PRINCIPLES_DRAFT.md and its claim law
// Claim law binds every line: say only what is proven, label roadmap as roadmap, state limits
// before anyone asks, never pair a hardware word with a truth word. House style: no em dashes.

export const HOME = {
  hero: {
    title: 'Trustworthy ground, factual and literal.',
    lead: 'Records of your work, your land and your life that you can make, keep and check for yourself. indelible. holds the standard its endeavors build to.',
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
    Infrastructure: 'Spatial records you can check: what a model of a place was built from, and whether any of it has changed. In development.',
    Imagery: 'Deepfake prevention for insurance carriers: proof, made at capture, of where a photo came from and that it has not changed since.',
  },
}

export const INFRASTRUCTURE = {
  lead: 'A model of a place should be as checkable as a photograph of it.',
  body: [
    'Decisions about land, buildings, water and forests are made more and more from spatial data and the models built from it. When the captures behind a model, or the steps between capture and model, can change without anyone seeing, the decision rests on whoever controls the pipeline rather than on the place itself.',
    'indelible.Infrastructure is building spatial reconstruction and analysis held to indelible.\'s standard, so that anyone can see what a model was built from and whether any of it has changed since. The same capability serves an environmental path: records of land and water that the communities who live there can rely on.',
  ],
  status: {
    title: 'Where it stands',
    first: 'There is no product yet. Everything below is roadmap.',
    items: [
      { tag: 'Roadmap', line: 'Spatial reconstruction and analysis with a checkable record of its sources.' },
      { tag: 'Roadmap', line: 'An environmental remote-sensing path, for records of land and water held by the places they describe.' },
      { tag: 'Now', line: 'Presenting at the R-CON 2026 hackathon, 12 to 16 October.' },
    ],
    limit: 'A reconstruction shows what its sources captured, and nothing more. Provenance for 3D reconstruction is not new, and we do not claim it is.',
  },
  // The 3D story's captions, at their points in the scroll (2 October 2026). From this endeavor's
  // draft guiding principles (vision, problem, the limit stated before the claim, "there is no
  // product") and its claim law. The model is a real capture; the drone is a drawing, and no
  // caption says the model was made by one. No method is shown or named (R-CON rule 2).
  story: [
    { at: 0.0, title: 'A model of a place begins with captures of it.', line: 'Follow one pass.' },
    { at: 0.1, title: 'Each capture adds to the model.', line: 'This one is a real capture of a real hillside.' },
    { at: 0.42, title: 'Decisions about land, water and forests', line: 'rest more and more on models like this one.' },
    { at: 0.56, title: 'But a model can change without anyone seeing.', line: 'So can what it was built from.' },
    { at: 0.67, title: 'A model shows what its sources captured,', line: 'and nothing more.' },
    { at: 0.76, title: 'So keep a record of what each model was built from,', line: 'where anyone can check it.' },
    { at: 0.92, title: 'That is what indelible.Infrastructure is building.', line: 'There is no product yet.' },
  ],
}

export const IMAGERY = {
  lead: 'Deepfake prevention for insurance carriers.',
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
  priorities: {
    title: 'Top Priorities',
    lead: 'What is built but not yet deployed, and the limits that travel with it.',
    items: [
      { name: 'The analog hole', line: 'A real camera photographing a screen that shows generated imagery passes both checks. No system we or anyone else builds settles that case today.' },
      { name: 'Per-capture signing', line: 'Signing each capture in the phone\'s secure hardware, and checking those signatures on the public record, is written and tested, not deployed.' },
      { name: 'Self-reported details', line: 'Device grade, location and time are reported by the capture app, not independently attested.' },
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
    { at: 0.86, title: 'Where it came from, and that it has not changed since.', line: 'That is what indelible.Imagery proves. Everything else is roadmap, and says so.' },
  ],
}
