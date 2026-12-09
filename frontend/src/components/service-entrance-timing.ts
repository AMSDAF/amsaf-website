// Match the homepage Services/Presence entrance rhythm. Interactions and
// ambient cycles retain their own timing; editorial sequences may overlap.
export const serviceEntranceTiming = {
  easing: "cubic-bezier(0.38, 0, 0.28, 1)",
  heading: 1100,
  accent: 900,
  accentDelay: 650,
  copy: 800,
  item: 900,
  frame: 1000,
  rule: 500,
  ruleFade: 350,
  label: 600,
  action: 750,
  stagger: 160,
  afterHeading: 460,
} as const;
