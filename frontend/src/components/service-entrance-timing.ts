// Shared rhythm for service-page entrances. Interactions and ambient cycles
// retain their own timing; section delays preserve each editorial sequence.
export const serviceEntranceTiming = {
  easing: "cubic-bezier(0.38, 0, 0.28, 1)",
  heading: 540,
  accent: 420,
  copy: 420,
  item: 440,
  frame: 520,
  rule: 300,
  ruleFade: 240,
  label: 320,
  action: 380,
  stagger: 60,
  afterHeading: 240,
} as const;
