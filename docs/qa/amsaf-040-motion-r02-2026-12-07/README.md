# AMSAF-040 — Approved Motion Revision 02 QA

The owner manually reviewed and visually approved this implementation and authorized its scoped local commit. AMSAF-040 remains **In progress until final QA**. No push, deployment or additional motion refinement is authorized.

- [Implementation and owner approval](../../AMSAF-040-MOTION-R02.md)
- [Eight resting compositions](viewport-review.png) and [pixel comparison](static-comparison.json)
- Complete normal-speed entrances: [desktop](entrance-1440-normal/normal-speed.mp4), [tablet](entrance-820-normal/normal-speed.mp4), [mobile](entrance-375-normal/normal-speed.mp4). Matching reduced-motion directories retain the same journey.
- Actual native touch journeys through every card in both directions: [normal](carousel-normal/normal-speed.mp4) and [reduced motion](carousel-reduced/normal-speed.mp4).
- [Recorded live stage separation](live-stage-summary.json), [isolated performance samples](performance.json), [independent Impeccable review](impeccable-review.md), and [verification/approval record](verification.json).
- The CLI entrance and hover entry/exit directories contain their original frame PNGs, filmstrips, HTML viewers and reports. The CLI-only helper page jump and Hero drift suppression are documented measurement conditions, not production behavior.

The frame manifests identify the original compositor JPEG sequence used to encode each video. Raw JPEGs remain local in the ignored review directory; the committed MP4s, selected PNG frames and filmstrips are the portable final evidence. Timestamps preserve normal elapsed time; they are not a smoothness certification.

Recorded validation covers 44 distinct Edge browser cases across the final runs, eight unit tests, lint/type/build checks and all eight established widths. The isolated observer-failure fixture was corrected and passed its retest; its history is explained in the implementation record.

**Remaining limitations:** physical iOS/Android devices, Safari/Firefox, real assistive-technology announcement quality and sustained low-end-device profiling remain unverified. Local frame-pacing gaps are documented. Owner visual approval does not close final QA or certify constant frame pacing.
