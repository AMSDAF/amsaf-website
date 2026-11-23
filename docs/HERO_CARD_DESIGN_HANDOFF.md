# AMSAF cinematic Hero card design handoff

## Brief for Claude

Create an **isolated prototype of the Design card body first** and submit it for owner approval. Pause after that review submission. Produce the other card bodies only after the owner approves the Design direction. Build the prototypes in a standalone design file, HTML preview, or equivalent sandbox. Use the measurements and reference states below to simulate the existing frame and scene crop in the preview. Keep all prototype work outside the existing Hero and its repository implementation.

The experimental route `/experimentos/hero` illustrates how Antônio Marcos builds websites. Replace the generic geometric imagery in the cards with miniature views of that process. The approved cinematic introduction, scene layout, card positions, layering, frames, and ambient motion are the reference for this work. The site's main headline, navigation, and actions take priority over the illustrations. This experiment is distinct from the commercial homepage at `/` and the professional profile at `/portfolio`.

## Current card inventory and proposed content

The stable identifiers below are CSS position classes and React list keys. The current artwork is inline SVG geometry. Each card has the same three-dot browser bar and an SVG artwork area with a `0 0 320 160` viewBox. The art fills the frame interior width and derives its height from the **2:1 artwork ratio**. Preserve that artwork viewport in the prototype. The proposed assignments require owner approval.

| Slot          | Layer and prominence | Current artwork                                | Proposed body                                        | Mobile below 768 px         |
| ------------- | -------------------- | ---------------------------------------------- | ---------------------------------------------------- | --------------------------- |
| `upper-left`  | Foreground primary   | Concentric circles, crosshairs, and short bars | **Design** · polished website interface              | Visible first in DOM order  |
| `upper-right` | Foreground secondary | Triangular peaks, circle, and rule             | **Structure** · website wireframe                    | Hidden                      |
| `lower-left`  | Foreground secondary | Panel with rows beside a bar chart and line    | **Development** · code editor or implementation view | Hidden                      |
| `lower-right` | Foreground primary   | Layered arches, circle, and baseline           | **Result** · completed website presentation          | Visible second in DOM order |
| `high-left`   | Decorative depth     | Reuses `upper-right` peaks                     | Color palette                                        | Visible                     |
| `high-right`  | Decorative depth     | Reuses `upper-left` circles                    | Typography                                           | Visible                     |
| `mid-left`    | Decorative depth     | Reuses `lower-right` arches                    | UI components                                        | Hidden                      |
| `mid-right`   | Decorative depth     | Reuses `lower-left` chart                      | Responsive layouts                                   | Hidden                      |
| `low-center`  | Decorative depth     | Reuses `upper-left` circles                    | Quality and accessibility checks                     | Visible                     |

The mobile pair is **`upper-left` and `lower-right`**. Placing Design and Result in those slots can keep the existing layout and visibility rules, provided the new bodies maintain the artwork viewport. The proposed slot mapping puts Design at upper left and Structure at upper right on larger screens. Treat Structure → Design → Development → Result as the conceptual process. The composition is an illustration and does not enforce that sequence spatially.

### Shared frame and projection

- The CSS width tables describe the frame's untransformed border box. The current frame height is auto. For frame width `W`, the SVG interior is `W − 2px` wide and `(W − 2px) / 2` high. The frame height is that artwork height plus the bar height and two 1 px frame borders. The full-frame aspect ratio varies with the width and bar height.
- The foreground bar's minimum height is `clamp(1.2rem, 3vw, 2.15rem)`. The depth bar's minimum height is `0.95rem`. These minimums determine the current bar heights and include the 1 px divider (`#FFFFFF14`). The neutral bar gradient is `#363636` to `#222222`. Desktop and tablet foreground dots are red, amber, and green. Mobile foreground dots are grayscale. The depth frame is rendered through a grayscale filter at all visible widths.
- The shared frame has `overflow: hidden` and radius `clamp(0.55rem, 1.1vw, 0.95rem)` (8.8–15.2 CSS px with a 16 px root), a 1 px solid edge, and a lighter top edge. Primary foreground uses edge `#777777`, top `#A0A0A0`, and a `#FFFFFF18` halo. Secondary and depth use edge `#535353` and top `#838383`. The frame gradient runs from `#292929` to `#121212` at 64%. Foreground frames have an inset highlight, cast shadow, and halo. Depth frames suppress the shadows.
- Foreground transform order as written is `perspective(950px) translateZ(z) rotateZ(roll) rotateY(yaw) rotateX(pitch)`, with the default center origin. Primary has `z = 0` and frame opacity `1`. Secondary has `z = -32px` and frame opacity `0.77`. Foreground has no blur. The responsive slot rules supply explicit widths and insets for visible secondary cards, overriding the base `83%` width.
- Depth transform order as written is `perspective(680px) rotateZ(roll) rotateY(yaw) scale(s)`, also with the default center origin. Each depth frame applies `grayscale(1)`, its own blur, and its own opacity as specified below.

### Foreground placement by slot

The percentages in the insets are relative to the containing layer. Inset order is **top, right, bottom, left**, and angle order is **roll, yaw, pitch** in degrees. The narrow layout uses a relative stage after the headline and actions. From 768 px, the foreground stage is absolutely positioned over the whole Hero.

| Range       | Slot          | CSS width                     | CSS inset                        | Angles        |
| ----------- | ------------- | ----------------------------- | -------------------------------- | ------------- |
| Below 768   | `upper-left`  | `63%` of stage                | `0 auto auto -2%`                | −10, 12, 5    |
| Below 768   | `lower-right` | `61%` of stage                | `auto -4% 0.5rem auto`           | 9, −13, −7    |
| 768–1151    | `upper-left`  | `min(39vw, 32svh, 25rem)`     | `5% auto auto -5%`               | −8, 21, −24   |
| 768–1151    | `upper-right` | `min(26vw, 24svh, 17.5rem)`   | `9% 5% auto auto`                | −11, −25, −16 |
| 768–1151    | `lower-left`  | `min(25vw, 26svh, 17rem)`     | `auto auto 10% 7%`               | −7, 22, 8     |
| 768–1151    | `lower-right` | `min(42vw, 36svh, 27rem)`     | `auto -4% 5% auto`               | 9, −15, 16    |
| 1152–1279   | `upper-left`  | `min(31.2vw, 28.8rem)`        | `max(5.5%, 3.5vw) auto auto -6%` | 10, 17, −8    |
| 1152–1279   | `upper-right` | `min(21.85vw, 20.7rem)`       | `6.5% 5.5% auto auto`            | −14, −27, −9  |
| 1152–1279   | `lower-left`  | `min(20.7vw, 19.55rem)`       | `auto auto 17.5% 13%`            | −6, 24, 8     |
| 1152–1279   | `lower-right` | `min(34.8vw, 31.2rem)`        | `auto -3% 6.5% auto`             | 8, −16, 9     |
| 1280 and up | `upper-left`  | `min(36vw, 57.6svh, 33.2rem)` | `1.5% auto auto -3.5%`           | −6, 23, −36   |
| 1280 and up | `upper-right` | `min(25.3vw, 40.5svh, 24rem)` | `4% 3.5% auto auto`              | −7, −27, −28  |
| 1280 and up | `lower-left`  | `min(24.2vw, 39svh, 22.8rem)` | `auto auto 14% 11.5%`            | −6, 24, 8     |
| 1280 and up | `lower-right` | `min(40vw, 64svh, 36rem)`     | `auto -1.8% 6.5% auto`           | 8, −16, 25    |

The actual breakpoints are `48rem`, `72rem`, and `80rem`. Their CSS pixel equivalents here use the browser's default 16 px sizing. The mobile stage is `min(calc(100% + 2.25rem), 35rem)` wide and `clamp(13.5rem, 62vw, 20rem)` high. In the 768–1151 range, portrait changes `upper-left` and `upper-right` top to `11%` and `18%`, and `lower-left` and `lower-right` bottom to `16%` and `9%`. Landscape also caps headline sizing with `8svh`. The Hero minimum height in this range is the greater of `38rem` and `100svh` minus a header allowance of `4rem` (`4.5rem` from `64rem` / 1024 px). From 1152 px, it is the greater of `100svh` and `46rem`.

### Depth placement by slot

The layer fills the Hero. The angle pair is **roll, yaw**. A scale of `1` is the default. All depth slots are hidden at 1152–1279 px. Hidden slots stay mounted and use `visibility: hidden`.

| Range       | Slot         | CSS width                      | CSS inset               | Angles · scale | Blur · opacity |
| ----------- | ------------ | ------------------------------ | ----------------------- | -------------- | -------------- |
| Below 768   | `high-left`  | `clamp(6.5rem, 32vw, 8.5rem)`  | `1rem auto auto -7%`    | 12, 24 · 1     | 3 px · .43     |
| Below 768   | `high-right` | `clamp(5.75rem, 28vw, 7.5rem)` | `1.55rem -5% auto auto` | −15, −25 · 1   | 4 px · .36     |
| Below 768   | `low-center` | `clamp(6.75rem, 37vw, 10rem)`  | `auto auto 2.5rem 7%`   | −7, 18 · 1     | 5 px · .38     |
| 768–1151    | `high-left`  | `min(15vw, 18svh, 9.5rem)`     | `8% auto auto 33%`      | 12, 18 · 1     | 3 px · .43     |
| 768–1151    | `high-right` | `min(12vw, 15svh, 8rem)`       | `17% 31% auto auto`     | −10, −23 · 1   | 4 px · .37     |
| 768–1151    | `mid-left`   | `min(11vw, 13svh, 7rem)`       | `44% auto auto -1.5%`   | 7, 23 · 1      | 4 px · .35     |
| 768–1151    | `mid-right`  | `min(13vw, 16svh, 9rem)`       | `47% -2% auto auto`     | −8, −21 · 1    | 4 px · .39     |
| 768–1151    | `low-center` | `min(15vw, 18svh, 9.5rem)`     | `auto auto 9% 41%`      | 11, 17 · 1     | 3.5 px · .40   |
| 1280 and up | `high-left`  | `min(12vw, 11rem)`             | `10% auto auto 35%`     | 10, 18 · 1     | 4 px · .37     |
| 1280 and up | `high-right` | `min(12vw, 11rem)`             | `15% 27% auto auto`     | −9, −24 · .92  | 6 px · .33     |
| 1280 and up | `mid-left`   | `min(10vw, 9rem)`              | `45% auto auto 8%`      | 6, 23 · .89    | 6 px · .28     |
| 1280 and up | `mid-right`  | `min(13vw, 12rem)`             | `43% 4% auto auto`      | 8, −21 · 1     | 5 px · .34     |
| 1280 and up | `low-center` | `min(13vw, 12rem)`             | `auto auto 10% 43%`     | 12, 17 · .94   | 5 px · .36     |

At 768–1151 px in portrait, `high-left` and `high-right` tops change to `14%` and `23%`. The `low-center` bottom changes to `12%`.

## Responsive matrix

Checked against the running experiment in headless Edge 157 at default zoom, device scale factor 1, and a 16 px root. The browser used reduced motion with no card hovered or focused. **CSS → projected** means computed frame border-box size before transforms → approximate axis-aligned bounding-box size after transforms, rounded to whole CSS pixels. Figures include the browser bar and exclude shadows and filter spread. They describe the whole box before clipping or occlusion. Width alone cannot determine every value. The sampled viewport heights are explicit because the Hero uses `svh`, orientation rules, and content wrapping.

| Viewport (px) | Layout           | Hero height (approx.) | `upper-left`      | `upper-right`     | `lower-left`      | `lower-right`     |
| ------------- | ---------------- | --------------------: | ----------------- | ----------------- | ----------------- | ----------------- |
| 320 × 568     | Mobile           |                   713 | 202×121 → 217×153 | Hidden            | Hidden            | 195×118 → 203×146 |
| 375 × 812     | Mobile           |                   621 | 236×138 → 254×176 | Hidden            | Hidden            | 229×135 → 238×167 |
| 768 × 1024    | Portrait tablet  |                   960 | 300×174 → 288×200 | 200×124 → 208×144 | 192×120 → 191×135 | 323×185 → 349×224 |
| 820 × 1180    | Portrait tablet  |                  1116 | 320×186 → 308×213 | 213×132 → 222×154 | 205×128 → 204×144 | 344×198 → 372×239 |
| 912 × 1368    | Portrait tablet  |                  1304 | 356×206 → 344×237 | 237×147 → 247×171 | 228×142 → 227×160 | 383×220 → 414×266 |
| 1024 × 768    | Landscape tablet |                   696 | 246×155 → 235×175 | 184×124 → 194×142 | 200×132 → 200×146 | 276×170 → 301×202 |
| 1280 × 800    | Wide desktop     |                   800 | 461×266 → 460×265 | 324×197 → 338×199 | 310×190 → 303×210 | 512×291 → 558×332 |
| 1440 × 900    | Wide desktop     |                   900 | 518×295 → 520×294 | 364×218 → 379×221 | 348×210 → 340×232 | 576×323 → 627×371 |

| Viewport (px) | `high-left`       | `high-right`      | `mid-left`      | `mid-right`       | `low-center`      |
| ------------- | ----------------- | ----------------- | --------------- | ----------------- | ----------------- |
| 320 × 568     | 104×68 → 107×87   | 92×62 → 97×82     | Hidden          | Hidden            | 118×75 → 121×89   |
| 375 × 812     | 120×76 → 123×97   | 105×69 → 110×91   | Hidden          | Hidden            | 139×86 → 142×101  |
| 768 × 1024    | 115×74 → 123×95   | 92×62 → 94×76     | 84×58 → 84×68   | 100×66 → 102×79   | 115×74 → 122×94   |
| 820 × 1180    | 123×78 → 131×100  | 98×65 → 101×80    | 90×61 → 90×71   | 107×70 → 108×83   | 123×78 → 130×99   |
| 912 × 1368    | 137×85 → 145×110  | 109×71 → 112×87   | 100×66 → 100×77 | 119×76 → 120×90   | 137×85 → 145×108  |
| 1024 × 768    | 138×85 → 147×111  | 115×74 → 117×91   | 100×66 → 99×77  | 123×78 → 125×93   | 138×85 → 146×109  |
| 1280 × 800    | 154×93 → 160×117  | 154×93 → 141×105  | 128×80 → 112×82 | 166×99 → 168×120  | 166×99 → 166×123  |
| 1440 × 900    | 173×103 → 180×130 | 173×103 → 159×116 | 144×88 → 126×91 | 187×110 → 189×133 | 187×110 → 186×136 |

The Hero clips at its section edge with `overflow: clip`. The mobile stage itself allows overflow into the surrounding Hero. At the sampled resting states, the bounding boxes extend beyond the Hero as follows. Values are approximate projected pixels beyond the edge, measured from bounding boxes. Use them as evidence of the crop direction and extent. A rotated quadrilateral loses a different amount of artwork at different points along that edge, so these values cannot be used as artwork padding.

| Viewport (px) | Foreground left · right cut (`upper-left` · `lower-right`) | Depth left · right cut               |
| ------------- | ---------------------------------------------------------- | ------------------------------------ |
| 320 × 568     | 16 · 20                                                    | 26 · 20 (`high-left` · `high-right`) |
| 375 × 812     | 19 · 24                                                    | 30 · 23 (`high-left` · `high-right`) |
| 768 × 1024    | 39 · 47                                                    | 13 · 18 (`mid-left` · `mid-right`)   |
| 820 × 1180    | 43 · 50                                                    | 13 · 19 (`mid-left` · `mid-right`)   |
| 912 × 1368    | 50 · 57                                                    | 15 · 21 (`mid-left` · `mid-right`)   |
| 1024 × 768    | 50 · 56                                                    | 17 · 23 (`mid-left` · `mid-right`)   |
| 1280 × 800    | 49 · 49                                                    | None at rest                         |
| 1440 × 900    | 58 · 56                                                    | None at rest                         |

- The sampled Hero edge leaves the foreground secondary boxes and `low-center` inside the section, along with both high depth boxes from 768 px. The sampled boxes had no top or bottom Hero-edge cuts. Foreground cards can cover depth artwork, and the later-painted `lower-right` can overlap `upper-left` on mobile. The rounded frame clips interior art at its corners in every layout.
- “Visible” in the tables means CSS-visible within the scene. At 320 × 568, the resting `upper-left` frame starts about 516 px down the viewport, and `lower-right` starts about 607 px down. Scroll to review Result at this height. At 375 × 812 those cards start about 405 px and 496 px down. The short 320 px case also places `low-center` below the initial fold. No horizontal document overflow was observed at the sampled sizes.
- The gap in depth visibility was checked at 1151 × 800 (five depth cards), 1152 × 800 and 1279 × 800 (none), and 1280 × 800 (five). Height matters within a breakpoint. At 820 × 600, the foreground CSS widths are 192, 144, 156, and 216 px in slot order. At 820 × 1180, they are approximately 320, 213, 205, and 344 px.

## Animation and layering constraints

The existing hierarchy is **scene layer → positioned card → entrance wrapper → frame → browser bar and artwork**. In CSS, the corresponding nodes are `.project-windows` or `.distant-windows`, `.project-window` or `.distant-window`, `.window-entrance`, `.window-frame`, then `.window-bar` and `.window-art`. Keep new content inside the artwork viewport.

- **Cinematic entrance.** With motion enabled, the real wordmark types for 850 ms (blue dot at 700 ms), then flies to the header over 850 ms. The scene starts at 1,370 ms and settles at 2,820 ms from the start of the wordmark sequence. Depth wrappers enter 150–220 ms after scene start, each over 1,000 ms, from translated positions, scale `0.86`, and opacity `0.12`. Foreground wrappers translate and fade from opacity `0.12` without entrance scaling. Delays and durations by slot are `upper-left` 350/950 ms, `upper-right` 375/920 ms, `lower-left` 405/900 ms, and `lower-right` 365/980 ms. Wrappers settle at their underlying position and opacity. The headline and actions start entering 450 ms into the scene. The starfield is temporary. Keep the body ready at first paint with stable dimensions through all phases.
- **Ambient drift.** On the positioned card, CSS animates the individual `translate` and `rotate` properties around the fixed perspective transform. Each card has an eased cycle and negative phase offset, so drift is already in progress during entry. Foreground periods are 6.6 s, 7.9 s, 7.2 s, and 6.1 s in slot order, with base movement up to 4 px horizontally, 10 px vertically, and 0.95° in roll from center before strength scaling. Foreground strength is `0.8` on mobile, `0.65` in the tablet range, and `1` from 1152 px. Active depth periods range from 13 to 17 s, with smaller offsets and base roll `0.2deg`. Depth strength uses the default `0.75` on mobile, `0.65` on tablet, and `1` from 1280 px. The separation of entrance and drift lets the content move with its frame without restarting when the intro ends.
- **Parallax.** The inspected experiment has no pointer-, scroll-, or device-orientation-driven card translation. Apparent depth comes from perspective, stagger, unequal drift, scale, blur, and opacity. The scroll listener updates the sticky header surface, and scrolling during intro settles the sequence. Keep any mock UI static.
- **Reduced motion and interruption.** Reduced motion skips the intro and drift and removes hover/focus transforms and frame transitions. The existing hover/focus border and opacity response remains where applicable. The same visible cards and artwork must work in the resting scene. Focus, pointer/touch input, scroll, a preference change, or resize during the active introduction can settle it early. Fragment or restored-scroll visits skip it, and the initial CSS masking fails open if hydration is unavailable. Prototype artwork should never rely on an animation having played.
- **Stacking and input.** The Hero isolates its stacking context. Depth is painted before foreground at the card layer, while central content has `z-index: 1` and the sticky header has `z-index: 2` outside the scene. Card transforms form local stacking contexts. The foreground frame uses a 220 ms transition for transform, border color, and opacity. Fine-pointer hover or keyboard focus changes the border to `#AAA`, sets opacity to `1`, and applies `translateY(-0.25rem) scale(1.025)` when motion is enabled. The focused mobile outer card gets `z-index: 1`. Depth is `aria-hidden` and pointer-inert. At 768 px and above the foreground layer is pointer-transparent, with pointer input restored on its cards. Preserve the wrapper ownership of all of these effects. An artwork child cannot use its own stacking order to escape the frame or Hero clip.
- **Playback cost.** Avoid body animation, autoplay, heavy SVG filters or masks, backdrop blur, large paint surfaces, layout changes, and JavaScript driven per-frame updates. Do not add `will-change` to every body or edit the wrappers' transform, translate, rotate, opacity, filters, z-index, or pointer rules. Avoid late-loading assets that would replace a blank panel after entry or change the panel's height.

## Visual identity and artwork guidelines

AMSAF uses a dark neutral foundation with a lowercase `amsaf.` wordmark and a blue dot. Approved brand colors include canvas `#0D0D0D`, surface `#141416`, primary text `#F4F5F1`, muted text `#9D9F9A`, accent `#3973FF`, and small accent text `#6E98FF`. The approved type families are Bricolage Grotesque for display, Instrument Sans for interface and body, and JetBrains Mono for labels. The Hero experiment itself uses a `#060606` canvas with neutral radial highlights `#1B1B1B` and `#161616`, neutral browser frames, and a blue accent on “único.” Use the existing art direction and restrained geometric shapes. Treat a mock site's own color choices as part of the proposal and show how they sit against that scene. For any text intended to read as site content, use Brazilian Portuguese. Any mock site or checks should read as illustrative. Use verified and approved material for any real project, result, claim, or price.

- **Safe content areas.** Design edge-to-edge backgrounds and put the key motif toward the interior. In `upper-left`, keep the key motif away from the left edge and check the lower-right overlap area. In `lower-right`, keep it away from the right edge. Use the center of the body for a quick read, especially on the depth cards. Preserve the 2:1 body so taller art does not move bottom-anchored cards or fill the headline area. Avoid placing essential detail at rounded corners, next to the bar, or under overlapping cards.
- **How to measure safety.** There is no fixed safe padding in artwork units. In a preview, apply the applicable frame and transforms, then capture the whole scene at 100% zoom and overlay the actual transformed artwork corners, Hero bounds, and occluding layers. Use computed frame width and height for layout and `getBoundingClientRect()` for approximate projected extents. Use corner coordinates or screenshot masks to find the actual visible polygon after clipping and overlap. Repeat in portrait and short landscape, at both extremes of drift, in hover and focus, and with reduced motion. Mark the common usable area in the isolated artboard and validate the smallest rendition on a physical phone when available.
- **Typography and complexity.** Judge text at the projected viewing size, especially the height-capped landscape tablet variants and 320 px mobile. Use a single recognizable focal element per body, large silhouettes and robust strokes, and short labels only where they remain legible in a 100% capture. Omit dense text, miniature editor chrome, and fine patterns that shimmer in motion. Depth motifs must survive grayscale, 3–6 px blur, and the listed opacities. Use silhouettes and luminance differences to communicate swatches, typography, components, viewport outlines, and checks. Keep website-navigation, editor controls, and checklist affordances visually subordinate and illustrative.
- **Contrast.** Check meaningful foreground text at 4.5:1 in the final composited resting view. Use the project's 3:1 threshold for genuinely large text and required visual cues where applicable. Test the actual fills through secondary-frame opacity and over the scene at the relevant sizes. Avoid relying on hue alone for any status or distinction. Depth text is optional decoration and carries no information users need.
- **Assets and performance.** Use static inline SVG for compact geometric art, or static CSS and HTML with reserved dimensions. Provide local, optimized WebP or AVIF for any approved photographic asset and size it against the largest actual painted rendition and target device pixel ratio. Compare compressed bytes, decoded dimensions, and node counts against the existing inline-SVG baseline. The project has no recorded numeric per-card payload or frame-time budget. For this prototype, target zero added runtime dependencies, timers, network font requests, and layout shifts attributable to card bodies. Report added asset bytes, requests, and DOM/SVG node counts, and compare entrance and drift traces against the baseline on the same device and throttle conditions. Flag any sustained increase in paint or dropped frames for review before approving more cards.
- **Accessibility and implementation.** The rendered foreground frame is one focusable `role="img"` per visible card, with an existing Portuguese accessible name. Supply a concise `pt-BR` replacement name for each proposed foreground illustration for future integration. Keep descendants non-focusable and SVG decorative details out of the reading order. Use illustrations of buttons and links without real controls, click handlers, keyboard stops, or tooltips. Depth stays decorative. Any information needed to understand the offer belongs in accessible page content. The future integration point is the route-local React art entry inside `.window-art`, or an equivalent static body that preserves its dimensions. The page/header and motion controller own the existing behavior. Prototype using scoped CSS and static markup. Document any asset or font requirements for the future implementer.

## Designer deliverables and approval

**First review**

1. Submit one editable, isolated **Design** artwork prototype for the proposed `upper-left` slot. Include the flat 2:1 body and preview it inside the existing frame treatment with simulated projection and crop.
2. Include at-scale views at 320 × 568 (scroll the scene far enough to show the cards), 375 × 812, 820 × 600, 820 × 1180, and 1440 × 900. Annotate the area that must stay visible, the intended focal element, type and color choices, and the proposed Portuguese accessible name. Include a reduced-motion still and describe any assets and the anticipated payload.
3. Stop and request owner approval of the Design card and proposed slot mapping before producing the remaining bodies.

**After approval**

Provide the other three foreground and five depth bodies as isolated, editable prototypes. Supply an export or static markup for each, an asset manifest with format, dimensions, compressed size and usage rights where relevant, a slot map, and `pt-BR` foreground image names. Include a composite review at the eight viewport samples and the 1152–1279 px depth-hidden state. Show the depth art in the existing grayscale, blur, and opacity treatment. A static crop and layer preview is sufficient for design review. The future implementer can verify motion in the application after separate integration approval.

**Acceptance criteria**

- [ ] The Design card is reviewed and approved first. The owner approves the proposed assignments before the remaining bodies proceed.
- [ ] Every body fits the 2:1 artwork viewport and respects the existing browser bar, frame, and rounded clipping. The prototypes are isolated from the approved Hero.
- [ ] Design and Result are recognizable in the two existing mobile slots. The four foreground roles are visually distinguishable where visible. The five depth motifs remain subordinate and recognizable by shape in the actual effect treatment.
- [ ] At-scale reviews cover all requested widths and a short landscape viewport. Cropping and overlap leave the focal artwork usable without competing with the headline or actions. The reduced-motion still communicates the same content.
- [ ] Foreground names, decorative depth semantics, legibility, contrast, and asset specifications are documented. The mock UIs add no interaction targets, extra tab stops, or motion. Asset cost and any exceptions are reviewable before integration.

## Verification and source notes

The current behavior was checked against `HeroScene` in `frontend/src/app/experimentos/hero/hero-scene.tsx`, the route's `hero.css`, `hero-intro.ts`, `hero-header-surface.tsx`, and `page.tsx`. The existing visual identity and approval scope come from the project's M2 visual specification and Experimental Hero notes. This is a design handoff under the open AMSAF-016 interaction scope. At 375 × 812 in Edge, the five visible cards drifted with motion enabled and became static with reduced motion. Keyboard traversal reached only the two visible foreground cards among the card slots. Geometry and interaction observations apply to the sampled Edge configuration. Cross-browser and physical-device artwork review belongs to the prototype stage.
