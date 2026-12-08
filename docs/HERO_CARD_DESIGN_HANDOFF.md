# AMSAF cinematic Hero static-image handoff

## Approved integration strategy

The owner supplied six conceptual website designs for the cinematic Hero, now serving the main homepage `/` after final approval. Its former experimental route `/experimentos/hero` has been retired. Static WebP images replace the geometric placeholders inside its nine browser-style cards. The earlier proposal for individual HTML/CSS mini-interfaces and a Design-card prototype approval sequence is superseded by this asset-integration request. The existing scene remains the layout reference. The imagery illustrates design possibilities. These concepts have no associated claim of delivered client work, sales performance, or verified portfolio results.

The commercial homepage at `/` and professional profile at `/portfolio` retain their separate responsibilities. The owner has given final visual approval. The approved Hero was promoted to `/` on December 4, 2026, and AMSAF-016 is Done. Earlier approval and validation entries below preserve the implementation history.

## Card inventory and current content mapping

The stable identifiers below are CSS position classes and React list keys. Every slot retains its three-dot browser bar, frame, clipping, wrappers, and existing responsive rules. The artwork is rendered with `next/image`, intrinsic dimensions 1774 × 887, and the `window-art` class. Its displayed width fills the frame interior and its height follows the original **2:1 artwork ratio**. The `object-cover` utility protects against distortion if a content viewport is constrained. At the current matching ratio, the image itself has no extra crop. The transformed frame and scene edges still clip it.

| Slot          | Layer and prominence | Conceptual asset                        | Mobile below 768 px         |
| ------------- | -------------------- | --------------------------------------- | --------------------------- |
| `upper-left`  | Foreground primary   | Forma Arquitetura · `architecture.webp` | Visible first in DOM order  |
| `upper-right` | Foreground secondary | Vértice Cycling · `cycling.webp`        | Hidden                      |
| `lower-left`  | Foreground secondary | Nexo Dashboard · `dashboard.webp`       | Hidden                      |
| `lower-right` | Foreground primary   | Casa Brasa · `restaurant.webp`          | Visible second in DOM order |
| `high-left`   | Decorative depth     | Linha Furniture · `furniture.webp`      | Visible                     |
| `high-right`  | Decorative depth     | Lume Studio · `photography.webp`        | Visible                     |
| `mid-left`    | Decorative depth     | Lume Studio · `photography.webp`        | Hidden                      |
| `mid-right`   | Decorative depth     | Linha Furniture · `furniture.webp`      | Hidden                      |
| `low-center`  | Decorative depth     | Linha Furniture · `furniture.webp`      | Visible                     |

The two mobile foreground slots are **`upper-left` and `lower-right`**, displaying Forma and Casa Brasa. Tablet keeps all four foreground cards, with the same two primary prominence classes. The depth assignment alternates the images across each top-to-middle side and across the upper row. Their existing unequal perspectives, scales, blur, and opacity soften repeated assets. Five slots reuse two assets, so repeated content remains possible to recognize.

## Source assets and optimization

All original PNG files remain in the owner's Downloads folder. All six measure **1774 × 887 px**. The optimized assets live under `frontend/public/gallery/hero/`, extending the existing local gallery organization. Conversion used the already installed Sharp dependency with WebP quality 84 and effort 6, retaining the source resolution. Conversion applies no resizing, cropping, color adjustment, grayscale, blur, rotation, or perspective. Those scene effects remain in CSS. No new dependency was added.

| Concept and original PNG                              | Optimized filename  | Original bytes |  WebP bytes | Reduction |
| ----------------------------------------------------- | ------------------- | -------------: | ----------: | --------: |
| Forma · Espaços que Transformam.png                   | `architecture.webp` |      2,091,384 |     152,162 |     92.7% |
| Vértice · Vértice Cycling_ Vá Além.png                | `cycling.webp`      |      2,014,845 |     125,944 |     93.7% |
| Nexo · Nexo Dark Business Dashboard.png               | `dashboard.webp`    |      1,658,335 |      81,502 |     95.1% |
| Casa Brasa · Casa Brasa_ Sabor à Mesa.png             | `restaurant.webp`   |      2,088,521 |     151,052 |     92.8% |
| Linha · Página de Produtos Linha,Moda Minimalista.png | `furniture.webp`    |      1,696,905 |      89,840 |     94.7% |
| Lume · Lume Studio Editorial Photo Grid.png           | `photography.webp`  |      1,911,932 |      70,600 |     96.3% |
| **Total**                                             | **Six WebP assets** | **11,461,922** | **671,100** | **94.1%** |

The retained resolution exceeds the largest untransformed card body, 574 × 287 CSS px at the 576 px maximum frame width, and supports that body at approximately 3× device pixel ratio. The scene's projection can increase the axis-aligned bounding box. `next/image` provides device-appropriate derivatives via the existing default optimizer and quality setting. Foreground `sizes` values track the scene's viewport, height, and maximum-width caps. Depth cards share one conservative `sizes` value covering the largest depth box in each breakpoint range, so repeated images select identical derivative URLs and the browser can reuse requests.

All card images load eagerly with low fetch priority, since the scene can enter above the fold during its introduction. Low priority leaves room for the page's text and fonts. Eager loading can also request hidden slots. The six compressed sources and responsive derivatives bound that cost. No PNG source is included in production, and the intrinsic dimensions reserve the body height before decoding. The motion controller remains independent of image loading. A slow network can still leave a frame temporarily empty when the entrance begins.

## Replacement with real project screenshots

The `assets`, `previews`, and `distantWindows` records in `frontend/src/app/(home)/_components/hero/hero-scene.tsx` centralize file paths, positions, prominence, and responsive source sizing. To replace a concept later, provide an approved, optimized 2:1 screenshot and update its file path there. Retain the intrinsic width/height ratio and existing sizing rules. Verify rights and approved project claims before presenting any replacement as delivered work. Review compression, crop, mobile readability, payload, and layout stability for the replacement. A source with a different ratio needs a prepared 2:1 export or an explicitly reviewed crop before integration.

### Shared frame and projection

- The CSS width tables describe the frame's untransformed border box. The current frame height is auto. For frame width `W`, the image interior is `W − 2px` wide and `(W − 2px) / 2` high. The frame height is that artwork height plus the bar height and two 1 px frame borders. The full-frame aspect ratio varies with the width and bar height.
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

The following November 14 baseline was checked against the running experiment in headless Edge 157 at default zoom, device scale factor 1, and a 16 px root. The browser used reduced motion with no card hovered or focused. **CSS → projected** means computed frame border-box size before transforms → approximate axis-aligned bounding-box size after transforms, rounded to whole CSS pixels. Figures include the browser bar and exclude shadows and filter spread. They describe the whole box before clipping or occlusion. Width alone cannot determine every value. The sampled viewport heights are explicit because the Hero uses `svh`, orientation rules, and content wrapping.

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
- **Reduced motion and interruption.** Reduced motion skips the intro and drift and removes hover/focus transforms and frame transitions. The existing hover/focus border and opacity response remains where applicable. The same visible cards and artwork must work in the resting scene. Focus, pointer/touch input, scroll, a preference change, or resize during the active introduction can settle it early. Fragment or restored-scroll visits skip it, and the initial CSS masking fails open if hydration is unavailable. Static artwork must remain understandable without the introduction.
- **Stacking and input.** The Hero isolates its stacking context. Depth is painted before foreground at the card layer, while central content has `z-index: 1` and the sticky header has `z-index: 2` outside the scene. Card transforms form local stacking contexts. The foreground frame uses a 220 ms transition for transform, border color, and opacity. The preserved CSS selectors for fine-pointer hover and focus change the border to `#AAA`, set opacity to `1`, and apply `translateY(-0.25rem) scale(1.025)` when motion is enabled. The retained mobile focus-within rule gives the outer card `z-index: 1`. Depth is `aria-hidden` and pointer-inert. At 768 px and above the foreground layer is pointer-transparent, with pointer input restored on its cards. All card layers are now decorative and contain no focusable descendants. The focus CSS remains in place but card frames no longer enter keyboard traversal. Wrapper ownership of these effects stays the same. An artwork child cannot use its own stacking order to escape the frame or Hero clip.
- **Playback cost.** Avoid body animation, autoplay, heavy SVG filters or masks, backdrop blur, large paint surfaces, layout changes, and JavaScript driven per-frame updates. Do not add `will-change` to every body or edit the wrappers' transform, translate, rotate, opacity, filters, z-index, or pointer rules. Avoid late-loading assets that would replace a blank panel after entry or change the panel's height.

## Visual identity and artwork guidelines

AMSAF uses a dark neutral foundation with a lowercase `amsaf.` wordmark and a blue dot. Approved brand colors include canvas `#0D0D0D`, surface `#141416`, primary text `#F4F5F1`, muted text `#9D9F9A`, accent `#3973FF`, and small accent text `#6E98FF`. The approved type families are Bricolage Grotesque for display, Instrument Sans for interface and body, and JetBrains Mono for labels. The Hero experiment itself uses a `#060606` canvas with neutral radial highlights `#1B1B1B` and `#161616`, neutral browser frames, and a blue accent on “único.” Use the existing art direction and restrained geometric shapes. Treat a mock site's own color choices as part of the proposal and show how they sit against that scene. For any text intended to read as site content, use Brazilian Portuguese. Any mock site or checks should read as illustrative. Use verified and approved material for any real project, result, claim, or price.

- **Safe content areas.** Design edge-to-edge backgrounds and put the key motif toward the interior. In `upper-left`, keep the key motif away from the left edge and check the lower-right overlap area. In `lower-right`, keep it away from the right edge. Use the center of the body for a quick read, especially on the depth cards. Preserve the 2:1 body so taller art does not move bottom-anchored cards or fill the headline area. Avoid placing essential detail at rounded corners, next to the bar, or under overlapping cards.
- **How to measure safety.** There is no fixed safe padding in artwork units. In a preview, apply the applicable frame and transforms, then capture the whole scene at 100% zoom and overlay the actual transformed artwork corners, Hero bounds, and occluding layers. Use computed frame width and height for layout and `getBoundingClientRect()` for approximate projected extents. Use corner coordinates or screenshot masks to find the actual visible polygon after clipping and overlap. Repeat in portrait and short landscape, at both extremes of drift, in hover and focus, and with reduced motion. Mark the common usable area in the isolated artboard and validate the smallest rendition on a physical phone when available.
- **Typography and complexity.** Judge text at the projected viewing size, especially the height-capped landscape tablet variants and 320 px mobile. Use a single recognizable focal element per body, large silhouettes and robust strokes, and short labels only where they remain legible in a 100% capture. Omit dense text, miniature editor chrome, and fine patterns that shimmer in motion. Depth motifs must survive grayscale, 3–6 px blur, and the listed opacities. Use luminance and image composition to retain recognizable site silhouettes through the effect treatment. Keep website-navigation, editor controls, and checklist affordances visually subordinate and illustrative.
- **Contrast.** Check meaningful foreground text at 4.5:1 in the final composited resting view. Use the project's 3:1 threshold for genuinely large text and required visual cues where applicable. Test the actual fills through secondary-frame opacity and over the scene at the relevant sizes. Avoid relying on hue alone for any status or distinction. Depth text is optional decoration and carries no information users need.
- **Assets and performance.** Use the static WebP pipeline and responsive Next.js rendering described above. Keep additions free of runtime dependencies, animation timers, and image-driven layout shifts. Compare actual transferred derivative bytes and request counts in a fresh browser context. The source-file total is distinct from a visitor's transferred payload. There is no recorded numeric per-card frame-time budget. Check entry and drift on the same device and conditions when reviewing future replacements.
- **Accessibility and implementation.** Both card layers use `aria-hidden="true"`, images have `alt=""`, and foreground frames have no `role="img"`, image announcements, or tab stops. Their mock controls remain pixels in decorative screenshots. Heading, copy, and actionable links provide the accessible page content. The existing fine-pointer hover treatment still operates on the frame. All styling, motion, and stacking belong to the existing scene wrappers.

## Integration acceptance and review

- Verify all nine slot-to-asset assignments and all six optimized files.
- Compare frame geometry, transformations, visibility, blur, opacity, copy, and action targets with the placeholder baseline at 320, 375, 768, 820, 912, 1024, 1280, and 1440 px.
- Check the retained depth-hidden range from 1152 to 1279 px, reduced motion, entrance completion and interruption, and ambient drift.
- Confirm decoded images retain a 2:1 body, frame boundaries clip consistently, and images introduce no horizontal overflow or layout shift.
- Check that decorative cards are absent from keyboard traversal and the accessibility tree, and that both Hero CTAs remain reachable and unobstructed.
- Capture the eight requested viewport widths for the owner's manual visual review. Evaluate the brighter Forma background, Casa Brasa photography, orange Vértice accents, and blue Nexo charts against the central text. Record any proposed effect adjustment before changing the approved CSS.
- Keep AMSAF-016 open until the owner completes visual review. Technical checks establish implementation behavior and cannot substitute for the owner's visual approval.

## December 4 integration validation

Validation used the current local working tree and Next.js 16.4.6 on December 4, 2026. Pre-existing edits in `frontend/package.json` and `frontend/package-lock.json` were retained. The application changes are confined to the Hero scene component and its six local assets. `hero.css`, the intro controller, scene positioning, frame styling, navigation, copy, and CTAs match the preceding implementation.

### Technical checks

- `npm run lint`, `npm test` (eight tests), `npm run build`, and `npm run typecheck` passed.
- The first `npm run test:e2e` attempt could not launch because the expected Playwright Chromium headless-shell binary was absent. The same two existing tests passed in installed Microsoft Edge using `npx playwright test --config .next/hero-review.playwright.config.ts`. The temporary ignored configuration imports the original test setup, keeps the development/Strict Mode test server, and selects `channel: "msedge"`. It adds no application dependency or permanent test configuration.
- The test runner reported the existing Vite warning about ESM syntax in the CommonJS-loaded `vitest.config.ts`, and a console-color environment warning during E2E. The checks completed successfully with the Edge fallback.

### Production browser review

Headless Edge **158.0.4370.45**, default zoom, device scale factor 1. Each viewport used a fresh browser context. Reduced-motion captures show the resting composition without selecting a random drift phase. The screenshot files are full-page captures, so their image heights can exceed the viewport height. Screenshots were inspected for image content, crop, hierarchy, and central copy legibility.

| Viewport   | Visible foreground      | Visible depth                     | Encoded image-body bytes | Capture                                                          |
| ---------- | ----------------------- | --------------------------------- | -----------------------: | ---------------------------------------------------------------- |
| 320 × 568  | upper-left, lower-right | high-left, high-right, low-center |                   19,790 | [hero-320x568.png](qa/hero-assets-2026-12-04/hero-320x568.png)   |
| 375 × 812  | upper-left, lower-right | high-left, high-right, low-center |                   20,330 | [hero-375x812.png](qa/hero-assets-2026-12-04/hero-375x812.png)   |
| 768 × 1024 | All four                | All five                          |                   35,498 | [hero-768x1024.png](qa/hero-assets-2026-12-04/hero-768x1024.png) |
| 820 × 1180 | All four                | All five                          |                   35,498 | [hero-820x1180.png](qa/hero-assets-2026-12-04/hero-820x1180.png) |
| 912 × 1368 | All four                | All five                          |                   35,498 | [hero-912x1368.png](qa/hero-assets-2026-12-04/hero-912x1368.png) |
| 1024 × 768 | All four                | All five                          |                   30,862 | [hero-1024x768.png](qa/hero-assets-2026-12-04/hero-1024x768.png) |
| 1280 × 800 | All four                | All five                          |                   67,396 | [hero-1280x800.png](qa/hero-assets-2026-12-04/hero-1280x800.png) |
| 1440 × 900 | All four                | All five                          |                   67,396 | [hero-1440x900.png](qa/hero-assets-2026-12-04/hero-1440x900.png) |

All requested widths passed comparison with a fresh pre-integration placeholder baseline. For each visible card, frame sizes and projected bounds matched within 0.1 CSS px. Visibility, perspective transforms, filters, and opacity matched exactly. The nine asset mappings, 2:1 image bodies, both CTAs' center hit targets and keyboard focus, unchanged headline/copy, empty decorative alternatives, and absence of card tab stops were verified. The measured document had no horizontal overflow, no image-layout shift (CLS 0 in these samples), no PNG requests, and no uncaught page errors. Each context requested six distinct Next.js image derivatives, with repeated depth slots reusing the same selected URLs. The table counts encoded image response bodies, excluding headers, other page resources, and differences at other device pixel ratios.

Additional boundary checks at 1152 × 800 and 1279 × 800 retained the existing hidden depth layer. The primary mobile pair remains Forma and Casa Brasa. At 320 × 568, scrolling is needed to see the complete pair, consistent with the preceding layout. Smaller screenshot text is decorative and is not expected to remain readable at card scale. Existing edge cuts can remove parts of the conceptual brands and copy, while the architecture, cycling, dashboard, and restaurant imagery remains distinguishable.

With normal motion at 375 × 812 and 1440 × 900, the production page passed through `brand → scene → settled`, and foreground drift continued after settlement. The existing E2E tests additionally verified fresh-load/reload playback under development Strict Mode and early settlement on resize. Reduced motion left every card static at all sampled widths. These checks cover the existing motion behavior and sampled geometry. They do not establish a device-wide frame-rate budget or physical iPhone/Safari approval.

### Visual review and pending decision

Forma introduces the strongest light surface, and Casa Brasa carries warm photographic contrast. Vértice's orange and Nexo's blue remain inside the secondary foreground cards. The inspected captures leave the central headline and CTAs unobstructed and legible. All existing CSS effects were retained for the owner's review. Any later request to soften the imagery should be evaluated as a minimal image-only CSS treatment in the relevant slot, with the source assets preserved. No such adjustment is part of this integration.

AMSAF-016 remains **open, awaiting manual visual approval**. The implementation adds no delivered-client-project claims. The six original PNGs remain in Downloads. No scope expansion was needed. The only validation adaptation was use of installed Edge for the missing default Chromium binary.

## Final brightness refinement and closure readiness — December 4

**Status. Ready for final approval and closure of AMSAF-016.** The owner approved the desktop composition and image integration, then requested these final brightness adjustments. The final implementation retains the initial suggested coefficients after reviewing all eight viewport captures. These are CSS channel multipliers, so perceived brightness depends on the image, opacity, background, and display.

| Content                         | Slots                                  | Final image filter         |
| ------------------------------- | -------------------------------------- | -------------------------- |
| Forma Arquitetura               | `upper-left`                           | `brightness(0.9)`          |
| Linha Furniture                 | `high-left`, `mid-right`, `low-center` | `brightness(0.65)`         |
| Vértice, Nexo, Casa Brasa, Lume | Remaining five slots                   | No additional image filter |

Two scoped rules in `frontend/src/app/(home)/_components/hero/hero.css` apply the filters to `.window-art`. Existing blur and grayscale remain on the ancestor `.window-frame`, with the same opacity. The rules follow the current slot mapping. If a future replacement changes the artwork in those slots, review whether their brightness coefficients still apply. Source-image hashes and the scene configuration were verified unchanged during this refinement. The adjustment adds no image files, dependencies, or JavaScript behavior. It preserves all frame treatments, positioning, dimensions, perspective, entrance timing, ambient motion, copy, type, and CTAs.

### Final validation evidence

Production review used headless Edge 158.0.4370.45 at default zoom and device scale factor 1. A fresh baseline was captured before the CSS edit. All eight samples passed checks for the exact expected image filters, foreground mapping, visibility, unchanged outer grayscale/blur and opacity, unchanged perspective, and stable frame geometry. Visible projected bounds matched the preceding composition within 0.1 CSS px. There was no horizontal document overflow, no measured layout shift (CLS 0), and no uncaught page error. Both CTAs retained unobstructed hit targets and keyboard focus. Screenshots were inspected for legibility and hierarchy. The central headline remains the dominant reading element, and the furniture images are more subdued.

| Viewport   | Foreground distribution                | Final capture                                         |
| ---------- | -------------------------------------- | ----------------------------------------------------- |
| 320 × 568  | Forma + Casa Brasa                     | [320 px](qa/hero-final-2026-12-04/hero-320x568.png)   |
| 375 × 812  | Forma + Casa Brasa                     | [375 px](qa/hero-final-2026-12-04/hero-375x812.png)   |
| 768 × 1024 | All four, Forma and Casa Brasa primary | [768 px](qa/hero-final-2026-12-04/hero-768x1024.png)  |
| 820 × 1180 | All four, Forma and Casa Brasa primary | [820 px](qa/hero-final-2026-12-04/hero-820x1180.png)  |
| 912 × 1368 | All four, Forma and Casa Brasa primary | [912 px](qa/hero-final-2026-12-04/hero-912x1368.png)  |
| 1024 × 768 | All four, Forma and Casa Brasa primary | [1024 px](qa/hero-final-2026-12-04/hero-1024x768.png) |
| 1280 × 800 | All four                               | [1280 px](qa/hero-final-2026-12-04/hero-1280x800.png) |
| 1440 × 900 | All four                               | [1440 px](qa/hero-final-2026-12-04/hero-1440x900.png) |

Reduced motion left the cards static at all eight widths. Normal-motion production checks at 375, 820, and 1440 px observed `brand → scene → settled` and continuing ambient drift. The existing automated introduction tests cover fresh loads, reload, and resize interruption in development Strict Mode.

`npm run lint`, `npm test` (eight tests), `npm run build`, and `npm run typecheck` passed. The two existing Playwright tests passed with `npx playwright test --config .next/hero-review.playwright.config.ts`, using installed Edge because the default Playwright Chromium binary is unavailable. This ignored temporary config must be recreated after a production build clears `.next`. Prettier checks for the changed CSS and handoff, and `git diff --check`, passed for the refinement. The backlog and design system retain their pre-existing whole-file formatting differences. The existing Vite module-format and console-color warnings remain.

No remaining implementation issue was identified within the requested scope. Final captures use emulated viewport sizes in Edge. Physical mobile devices, Safari/WebKit, and Firefox were not revalidated during this refinement. Final owner approval of the adjusted result is the remaining closure step. The existing 320 px below-fold card area and intentional scene-edge crops remain part of the approved layout.

## Homepage promotion and AMSAF-016 completion — December 4

**Status. Done.** Following the owner's final visual approval and promotion request, the approved Hero now renders at `/`. The existing route was `/experimentos/hero`; `/experimento` did not exist in this checkout. Both URLs now return HTTP 404. The actual experiment page was removed after initial integration checks passed. The previous homepage Hero markup and illustrative browser preview were replaced. Historical documentation, screenshots, separate design/galaxy labs, and their shared dependencies are retained.

### Implementation and reuse

- `frontend/src/app/(home)/_components/hero/` owns the moved scene, CSS, entrance controller, and header surface, plus the extracted `HomeHero` content composition. The old implementation is moved into this route-local folder and reused once. The six WebP assets and their URLs, responsive sizes, nine-card distribution, approved brightness coefficients, transforms, drift, and entrance timing retain their approved settings.
- `frontend/src/app/(home)/page.tsx` renders `HomeHero` before the same six content sections. Its title, description, inherited indexing policy, service prices, project content, and contact destinations are preserved.
- The homepage layout passes the existing commercial header through `HeroHeaderSurface`. An optional `headerContent` slot in `CommercialLayout` and `SiteShell` allows this composition to reuse the normal footer and single main landmark. Other callers keep the default header. `HeroScene` is now a labelled section inside that main, avoiding nested main landmarks and duplicate `main-content` IDs. The general `components/hero.tsx` remains in use by contact, portfolio, project details, and the 404.
- A resize observer measures the header-plus-scene background area, including the existing mobile minimum height. It sets `--hero-background-height` so the radial highlights keep their approved size after the longer homepage content is added. It does not alter card geometry or animation. Background repetition is disabled. Scoped scroll margins of 4rem, increasing to 4.5rem at 64rem, keep the homepage section anchors clear of the approved sticky header.
- The seeded star generator remains shared with the retained galaxy renderer. The unused historical galaxy preset remains beside the former experiment location, with no routable page there. The motion CSS keeps its existing class names to preserve the selectors and timings.

### Validation and captures

Lint, eight automated unit tests, production build, and standalone typecheck passed. The Playwright introduction tests now target `/`, and the test server readiness URL also targets the homepage. All three E2E tests passed in installed Edge using the temporary ignored config `.next/hero-review.playwright.config.ts`. The third test covers the single main/banner/H1, retained section inventory, homepage metadata, Hero CTA anchors with header clearance, and retired-route 404s. The default bundled Chromium is still absent. No application dependency or permanent browser override was added.

Production review used headless Edge 158.0.4370.45, default zoom and DPR 1. Each final viewport capture used a fresh context with reduced motion. All six following sections matched the preceding homepage's outer HTML and dimensions exactly, and the footer HTML, title, description, and robots metadata matched. Every visible card's bounds matched the approved experiment within 0.1 CSS px, with the same perspective, blur, grayscale, opacity, brightness, and visibility. The reviewed composition retained its hierarchy. Screenshot comparison shows only minor raster rounding differences. At 1024 px, a reused browser session had retained a larger responsive image derivative; comparison with the approved fresh-context final-review capture instead differed by at most one RGB level. The source assets and responsive sizing configuration are unchanged.

| Viewport   | Foreground distribution | Final homepage capture                              |
| ---------- | ----------------------- | --------------------------------------------------- |
| 320 × 568  | Forma + Casa Brasa      | [320 px](qa/homepage-2026-12-04/home-320x568.png)   |
| 375 × 812  | Forma + Casa Brasa      | [375 px](qa/homepage-2026-12-04/home-375x812.png)   |
| 768 × 1024 | All four                | [768 px](qa/homepage-2026-12-04/home-768x1024.png)  |
| 820 × 1180 | All four                | [820 px](qa/homepage-2026-12-04/home-820x1180.png)  |
| 912 × 1368 | All four                | [912 px](qa/homepage-2026-12-04/home-912x1368.png)  |
| 1024 × 768 | All four                | [1024 px](qa/homepage-2026-12-04/home-1024x768.png) |
| 1280 × 800 | All four                | [1280 px](qa/homepage-2026-12-04/home-1280x800.png) |
| 1440 × 900 | All four                | [1440 px](qa/homepage-2026-12-04/home-1440x900.png) |

All eight widths passed horizontal-overflow checks, skip-link focus transfer, Hero CTA focus, and direct navigation to `servicos`, `trabalhos`, `como-funciona`, and `sobre` with header clearance. Reduced motion kept the cards static. The final eight contexts measured CLS 0. One preliminary cold-load 768 px sample measured approximately 0.006; later checks were stable, and the final decoded geometry matched the baseline. No card or image dimension change was introduced to address that transient observation.

Normal-motion production checks at 375, 820, and 1440 px observed `brand → scene → settled` and continuing ambient drift. The E2E tests checked replay on fresh loads/reload and immediate settlement on resize. Touch-enabled emulation at 375 and 820 px checked menu open, Escape, focus return, scroll lock, dismissal through navigation, and a service-page round trip back to `/#servicos`. Desktop navigation passed at 1280 px. The seven other public pages returned HTTP 200 with one main/H1 and no horizontal overflow at 320 and 1280 px. Both retired URLs returned 404.

The checks used a local production build. Physical devices, Safari/WebKit, Firefox, Cloudflare deployment, and a complete new axe audit were outside this validation pass. No remaining implementation blocker was found for this promotion. Existing Vite configuration-format and console-color warnings remain. No commit, push, dependency addition, source-image edit, or remote deployment was performed.

**Historical next-task reference (superseded by the approved 2026-12-04 restructuring).** The promotion originally pointed to AMSAF-017 — Validate Cloudflare and public configuration. That task is now in Publication, after visual completeness, functionality and QA. The next actionable task is AMSAF-040, after completed AMSAF-039. This does not reopen AMSAF-016, change Hero approval, start publication work or authorize public indexing.
