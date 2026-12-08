import { expect, test, type Page } from "@playwright/test";

const trackSelector = ".digital-presence-arguments";
const positionSelector = ".digital-presence-position";
type MotionWindow = Window & { mobileEffects?: Animation[] };
async function prepare(page: Page, reduced = false, anchor = false) {
  await page.setViewportSize({ width: 375, height: 900 });
  await page.emulateMedia({
    reducedMotion: reduced ? "reduce" : "no-preference",
  });
  await page.addInitScript(() => {
    const original = Element.prototype.animate;
    (window as MotionWindow).mobileEffects = [];
    Element.prototype.animate = function (
      ...args: Parameters<typeof original>
    ) {
      const effect = original.apply(this, args);
      (window as MotionWindow).mobileEffects!.push(effect);
      return effect;
    };
  });
  await page.goto(anchor ? "/#presenca-digital" : "/");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator(trackSelector)).toHaveAttribute(
    "aria-keyshortcuts",
    /ArrowRight/,
  );
  if (!reduced && !anchor)
    await expect.poll(() => effects(page)).toHaveLength(11);
}
async function effects(page: Page) {
  return page.evaluate(() =>
    (window as MotionWindow)
      .mobileEffects!.filter((a) => a.id.startsWith("presence-"))
      .map((a) => ({
        id: a.id,
        state: a.playState,
        start: Number(a.startTime),
        timing: a.effect!.getTiming(),
        frames: (a.effect as KeyframeEffect).getKeyframes(),
      })),
  );
}
async function enter(page: Page) {
  await page.evaluate(() =>
    window.scrollTo({
      top:
        document
          .querySelector(".digital-presence-introduction")!
          .getBoundingClientRect().top +
        scrollY -
        60,
      behavior: "instant",
    }),
  );
}
async function swipe(page: Page, forward: boolean, vertical = false) {
  const box = await page.locator(trackSelector).boundingBox();
  const session = await page.context().newCDPSession(page);
  const startX = forward ? 310 : 55;
  const y = box!.y + 95;
  await session.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x: startX, y }],
  });
  for (let step = 1; step <= 14; step++) {
    await session.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [
        {
          x: vertical ? startX : startX + ((forward ? -255 : 255) * step) / 14,
          y: vertical ? y - (150 * step) / 14 : y,
        },
      ],
    });
    await page.waitForTimeout(24);
  }
  await page.waitForTimeout(80);
  await session.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await session.detach();
}
test.use({ hasTouch: true, isMobile: true });

test("mobile track and controls complete the once-only approved introduction", async ({
  page,
}) => {
  await prepare(page);
  await enter(page);
  await expect
    .poll(async () =>
      (await effects(page)).every((a) => a.state === "finished"),
    )
    .toBe(true);
  const samples = await effects(page);
  const heading = samples.find((a) => a.id === "presence-heading")!;
  const track = samples.find((a) => a.id === "presence-mobile-track")!;
  const controls = samples.find((a) => a.id === "presence-mobile-control-1")!;
  expect(heading.timing.duration).toBe(1100);
  expect(
    samples.find((a) => a.id === "presence-paragraph")!.timing,
  ).toMatchObject({ duration: 800, delay: 360 });
  expect(samples.find((a) => a.id === "presence-accent")!.timing).toMatchObject(
    { duration: 900, delay: 650 },
  );
  expect(track.timing.duration).toBe(900);
  expect(
    track.start + Number(track.timing.delay) - heading.start,
  ).toBeGreaterThanOrEqual(630);
  expect(
    controls.start +
      Number(controls.timing.delay) -
      track.start -
      Number(track.timing.delay),
  ).toBeGreaterThanOrEqual(580);
  expect(controls.timing.duration).toBe(420);
  const parts = samples.filter((a) =>
    a.id.startsWith("presence-mobile-control-"),
  );
  expect(parts).toHaveLength(7);
  const initialDelay = Number(parts[0].timing.delay);
  expect(
    parts.map((a) => Math.round(Number(a.timing.delay) - initialDelay)),
  ).toEqual([0, 180, 360, 540, 760, 940, 1120]);
  await expect(page.locator("[data-presence-counter-part]")).toHaveText([
    "01",
    "/",
    "04",
  ]);
  const layout = await page.locator(trackSelector).evaluate((el) => ({
    left: el.scrollLeft,
    next: el.children[1].getBoundingClientRect().left,
    opacity: getComputedStyle(el).opacity,
    overflow: document.documentElement.scrollWidth > innerWidth,
  }));
  expect(layout).toMatchObject({ left: 0, opacity: "1", overflow: false });
  expect(layout.next).toBeLessThan(375);
  const starts = samples.map((a) => a.start);
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await enter(page);
  await page.locator(trackSelector).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(positionSelector)).toContainText("02 / 04");
  expect((await effects(page)).map((a) => a.start)).toEqual(starts);
});

test("touch during entrance restores all content and traverses four cards in both directions", async ({
  page,
}) => {
  await prepare(page);
  await enter(page);
  await page.waitForTimeout(700);
  for (const index of [2, 3, 4]) {
    await swipe(page, true);
    await expect(page.locator(positionSelector)).toContainText(
      `0${index} / 04`,
    );
    await expect(page.locator(positionSelector)).toHaveAttribute(
      "data-navigation-direction",
      "forward",
    );
  }
  for (const index of [3, 2, 1]) {
    await swipe(page, false);
    await expect(page.locator(positionSelector)).toContainText(
      `0${index} / 04`,
    );
    await expect(page.locator(positionSelector)).toHaveAttribute(
      "data-navigation-direction",
      "backward",
    );
  }
  expect(
    (await effects(page)).every(
      (a) => a.state === "idle" || a.state === "finished",
    ),
  ).toBe(true);
  await expect(page.locator(trackSelector)).toHaveCSS("opacity", "1");
  const before = await page.evaluate(() => scrollY);
  await swipe(page, true, true);
  await expect
    .poll(() => page.evaluate(() => scrollY))
    .toBeGreaterThan(before + 50);
});

test("forward retains committed animation; backward mirrors only its origin, including rapid reversal", async ({
  page,
}) => {
  await prepare(page, false, true);
  await page.locator(trackSelector).focus();
  for (const key of [
    "ArrowRight",
    "ArrowRight",
    "ArrowRight",
    "ArrowLeft",
    "ArrowLeft",
    "ArrowLeft",
  ]) {
    const forward = key === "ArrowRight";
    const before = await page.locator(positionSelector).innerText();
    await page.keyboard.press(key);
    await expect(page.locator(positionSelector)).not.toHaveText(before);
    const sample = await page
      .locator(".digital-presence-segments .bg-accent")
      .evaluate((el) => {
        const a = el
          .getAnimations()
          .find(
            (a) =>
              (a as CSSAnimation).animationName === "presence-segment-arrival",
          )!;
        a.pause();
        a.currentTime = 240;
        const style = getComputedStyle(el);
        return {
          duration: style.animationDuration,
          easing: style.animationTimingFunction,
          origin: parseFloat(style.transformOrigin),
          width: el.getBoundingClientRect().width,
          scale: style.transform,
          frames: (a.effect as KeyframeEffect)
            .getKeyframes()
            .map((f) => f.transform),
        };
      });
    expect(sample.duration).toBe("0.48s");
    expect(sample.easing).toBe("cubic-bezier(0.38, 0, 0.28, 1)");
    expect(sample.frames).toEqual(["scaleX(0.2)", "none"]);
    expect(sample.scale).toBe("matrix(0.786729, 0, 0, 1, 0, 0)");
    if (forward) expect(sample.origin).toBe(0);
    else expect(sample.origin).toBeGreaterThan(sample.width);
    await page.waitForTimeout(500);
  }
  await page.keyboard.press("End");
  await expect(page.locator(positionSelector)).toContainText("02 / 04");
  await page.keyboard.press("Home");
  await expect(page.locator(positionSelector)).toContainText("01 / 04");
  await expect(page.locator(positionSelector)).toHaveAttribute(
    "data-navigation-direction",
    "backward",
  );
  await page.keyboard.press("End");
  await expect(page.locator(positionSelector)).toContainText("04 / 04");
  await expect(page.locator(positionSelector)).toHaveAttribute(
    "data-navigation-direction",
    "forward",
  );
  await expect(page.locator(trackSelector)).toBeFocused();
});

test("reduced motion and direct anchors retain settled content and positional feedback", async ({
  page,
}) => {
  await prepare(page, true);
  await enter(page);
  expect(await effects(page)).toEqual([]);
  await expect(page.locator(trackSelector)).toHaveCSS("opacity", "1");
  await page.locator(trackSelector).focus();
  await page.keyboard.press("End");
  await expect(page.locator(positionSelector)).toContainText("04 / 04");
  await page.keyboard.press("Home");
  await expect(page.locator(positionSelector)).toContainText("01 / 04");
  await expect(page.locator(".digital-presence-segments .bg-accent")).toHaveCSS(
    "animation-name",
    "none",
  );
  await expect(page.locator(".digital-presence-segments .bg-accent")).toHaveCSS(
    "transition-duration",
    "0.08s",
  );
});

test("a gesture reversed before release follows actual card changes", async ({
  page,
}) => {
  await prepare(page, false, true);
  const box = await page.locator(trackSelector).boundingBox();
  const session = await page.context().newCDPSession(page);
  const y = box!.y + 95;
  await session.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x: 310, y }],
  });
  for (let step = 1; step <= 14; step++) {
    await session.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: 310 - (255 * step) / 14, y }],
    });
    await page.waitForTimeout(24);
  }
  await expect(page.locator(positionSelector)).toContainText("02 / 04");
  await expect(page.locator(positionSelector)).toHaveAttribute(
    "data-navigation-direction",
    "forward",
  );
  for (let step = 1; step <= 14; step++) {
    await session.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: 55 + (255 * step) / 14, y }],
    });
    await page.waitForTimeout(24);
  }
  await expect(page.locator(positionSelector)).toContainText("01 / 04");
  await expect(page.locator(positionSelector)).toHaveAttribute(
    "data-navigation-direction",
    "backward",
  );
  await page.waitForTimeout(80);
  await session.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await page.waitForTimeout(500);
  await expect(page.locator(positionSelector)).toContainText("01 / 04");
  await expect(
    page.locator(".digital-presence-segments .bg-accent"),
  ).toHaveCount(1);
  await session.detach();
});
