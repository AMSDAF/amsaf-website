import { expect, test, type Locator, type Page } from "@playwright/test";

const shortcutKeys = "ArrowLeft ArrowRight Home End";

async function openCarousel(page: Page, width = 375) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto("/#presenca-digital");
  await page.evaluate(() => document.fonts.ready);
  const section = page.locator("#presenca-digital");
  const track = section.getByRole("list");
  await expect(track).toHaveAttribute("aria-keyshortcuts", shortcutKeys);
  await section.scrollIntoViewIfNeeded();
  return { section, track };
}

async function expectPosition(page: Page, track: Locator, index: number) {
  const section = page.locator("#presenca-digital");
  await expect(section.locator(".digital-presence-position > span")).toHaveText(
    `${String(index + 1).padStart(2, "0")} / 04`,
  );
  await expect(
    section.locator(".digital-presence-segments .bg-accent"),
  ).toHaveCount(1);
  await expect(
    section.locator(".digital-presence-segments > span").nth(index),
  ).toHaveClass("bg-accent");
  await expect
    .poll(() =>
      track.evaluate((el, index) => {
        const track = el as HTMLElement;
        const card = track.children[index].getBoundingClientRect();
        const padding = parseFloat(
          getComputedStyle(track).scrollPaddingInlineStart,
        );
        const offset = Math.max(
          0,
          Math.min(
            track.scrollWidth - track.clientWidth,
            card.left -
              track.getBoundingClientRect().left +
              track.scrollLeft -
              padding,
          ),
        );
        return Math.abs(track.scrollLeft - offset);
      }, index),
    )
    .toBeLessThan(1);
}

for (const reducedMotion of ["reduce", "no-preference"] as const) {
  test(`keyboard navigation, focus and position feedback with ${reducedMotion}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion });
    const { section, track } = await openCarousel(page);
    await track.focus();
    const scrollY = await page.evaluate(() => window.scrollY);
    await expectPosition(page, track, 0);
    for (const index of [1, 2, 3]) {
      await track.press("ArrowRight");
      await expectPosition(page, track, index);
      await expect(section.getByRole("status")).toContainText(
        `Argumento ${index + 1} de 4:`,
      );
      await expect(track).toBeFocused();
    }
    await track.press("ArrowRight");
    await expectPosition(page, track, 3);
    for (const index of [2, 1, 0]) {
      await track.press("ArrowLeft");
      await expectPosition(page, track, index);
      await expect(section.getByRole("status")).toContainText(
        `Argumento ${index + 1} de 4:`,
      );
    }
    await track.press("ArrowLeft");
    await expectPosition(page, track, 0);
    await track.press("End");
    await expectPosition(page, track, 3);
    await track.press("Home");
    await expectPosition(page, track, 0);
    expect(await page.evaluate(() => window.scrollY)).toBe(scrollY);
    await track.press("ArrowDown");
    await expect
      .poll(() => page.evaluate(() => window.scrollY))
      .toBeGreaterThan(scrollY);
    await expectPosition(page, track, 0);
    await track.press("Tab");
    await expect(track).not.toBeFocused();
  });
}

test("native scrolling synchronizes, snaps and preserves the active card through resize", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const { section, track } = await openCarousel(page);
  for (const index of [1, 2, 3, 2, 1, 0]) {
    await track.evaluate((el, index) => {
      const padding = parseFloat(getComputedStyle(el).scrollPaddingInlineStart);
      const card = el.children[index].getBoundingClientRect();
      el.scrollTo({
        left:
          el.scrollLeft +
          card.left -
          el.getBoundingClientRect().left -
          padding +
          35,
        behavior: "instant",
      });
    }, index);
    await expectPosition(page, track, index);
  }
  await track.focus();
  await track.press("ArrowRight");
  await track.press("ArrowRight");
  await expectPosition(page, track, 2);
  for (const viewport of [
    { width: 667, height: 375 },
    { width: 667, height: 700 },
    { width: 320, height: 800 },
    { width: 375, height: 900 },
  ]) {
    await page.setViewportSize(viewport);
    await expectPosition(page, track, 2);
    await expect(track).toBeFocused();
    expect(
      await page.evaluate(() => matchMedia("(orientation: landscape)").matches),
    ).toBe(viewport.width > viewport.height);
    if (viewport.width === 667 && viewport.height === 375) {
      if (process.env.AMSAF_CAPTURE_QA === "1") {
        await page.screenshot({
          path: "../docs/qa/amsaf-040-motion-r02-2026-12-07/orientation-667x375.png",
          animations: "disabled",
          style: "nextjs-portal { display: none; }",
        });
      }
      await expectPosition(page, track, 2);
    }
  }
  for (const width of [768, 820, 912, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await expect(track).not.toHaveAttribute("aria-keyshortcuts", shortcutKeys);
    await expect(section.locator(".digital-presence-position")).toBeHidden();
    expect(await track.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
      true,
    );
  }
  await page.setViewportSize({ width: 375, height: 900 });
  await expect(track).toHaveAttribute("aria-keyshortcuts", shortcutKeys);
  await expectPosition(page, track, 2);
  await track.focus();
  await track.press("ArrowRight");
  await expectPosition(page, track, 3);
  await page.setViewportSize({ width: 320, height: 700 });
  await expectPosition(page, track, 3);
});

test("rapid key sequences and live reduced motion use native scrolling", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = EventTarget.prototype.addEventListener;
    EventTarget.prototype.addEventListener = function (
      type,
      listener,
      options,
    ) {
      if (type !== "scrollend") original.call(this, type, listener, options);
    };
  });
  const { section, track } = await openCarousel(page);
  await track.focus();
  await track.press("ArrowRight");
  await track.press("ArrowRight");
  await track.press("ArrowRight");
  await expectPosition(page, track, 3);
  await expect(section.getByRole("status")).toContainText("Argumento 4 de 4:");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.evaluate(() => {
    const original = HTMLElement.prototype.scrollTo;
    const scrollBehaviors: (ScrollBehavior | undefined)[] = [];
    (
      window as Window & { scrollBehaviors?: (ScrollBehavior | undefined)[] }
    ).scrollBehaviors = scrollBehaviors;
    HTMLElement.prototype.scrollTo = function (
      this: HTMLElement,
      options: ScrollToOptions | number,
      y?: number,
    ) {
      if (typeof options === "object") {
        scrollBehaviors.push(options.behavior);
        Reflect.apply(original, this, [options]);
      } else Reflect.apply(original, this, [options, y ?? 0]);
    } as typeof original;
  });
  await track.press("Home");
  await expectPosition(page, track, 0);
  expect(
    await page.evaluate(
      () => (window as Window & { scrollBehaviors?: string[] }).scrollBehaviors,
    ),
  ).toEqual(["instant"]);
});

test("touch swipes navigate both ways without blocking vertical page gestures", async ({
  browser,
}) => {
  const context = await browser.newContext({
    isMobile: true,
    hasTouch: true,
    viewport: { width: 375, height: 900 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const { section, track } = await openCarousel(page);
  const session = await context.newCDPSession(page);
  async function swipe(horizontal: boolean, forward: boolean) {
    const box = (await track.boundingBox())!;
    const y = Math.min(700, Math.max(150, box.y + 100));
    const start = horizontal
      ? { x: forward ? 310 : 65, y }
      : { x: 185, y: Math.min(750, box.y + 200) };
    const end = horizontal
      ? { x: forward ? 65 : 310, y }
      : { x: 185, y: start.y - 200 };
    await session.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [start],
    });
    for (let step = 1; step <= 14; step++) {
      await session.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [
          {
            x: start.x + ((end.x - start.x) * step) / 14,
            y: start.y + ((end.y - start.y) * step) / 14,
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
  }
  for (const index of [1, 2, 3]) {
    await swipe(true, true);
    await expectPosition(page, track, index);
    await expect(section.getByRole("status")).toContainText(
      `Argumento ${index + 1} de 4:`,
    );
  }
  for (const index of [2, 1, 0]) {
    await swipe(true, false);
    await expectPosition(page, track, index);
  }
  const before = await page.evaluate(() => window.scrollY);
  await swipe(false, true);
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(before + 50);
  await expectPosition(page, track, 0);
  await context.close();
});
