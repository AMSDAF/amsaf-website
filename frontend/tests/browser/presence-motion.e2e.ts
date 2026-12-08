import { expect, test, type Page } from "@playwright/test";

type Sample = {
  id: string;
  delay: number;
  duration: number;
  state: string;
  frames: { opacity?: string; transform?: string; clipPath?: string }[];
};
async function samples(page: Page): Promise<Sample[]> {
  return page.evaluate(
    () =>
      (
        window as Window & { presenceAnimations?: Animation[] }
      ).presenceAnimations
        ?.filter((a) => a.id.startsWith("presence-"))
        .map((a) => ({
          id: a.id,
          delay: Number(a.effect!.getTiming().delay),
          duration: Number(a.effect!.getTiming().duration),
          state: a.playState,
          frames: (a.effect as KeyframeEffect).getKeyframes().map((frame) => ({
            opacity: frame.opacity as string | undefined,
            transform: frame.transform as string | undefined,
            clipPath: frame.clipPath as string | undefined,
          })),
        })) ?? [],
  );
}
async function prepare(
  page: Page,
  width = 1440,
  reducedMotion: "reduce" | "no-preference" = "no-preference",
  hash = "",
  height = 900,
) {
  await page.setViewportSize({ width, height });
  await page.emulateMedia({ reducedMotion });
  await page.addInitScript(() => {
    const original = Element.prototype.animate;
    const animations: Animation[] = [];
    (
      window as Window & { presenceAnimations?: Animation[] }
    ).presenceAnimations = animations;
    Element.prototype.animate = function (
      ...args: Parameters<typeof original>
    ) {
      const result = original.apply(this, args);
      animations.push(result);
      return result;
    };
  });
  await page.goto("/" + hash);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(3100); // Approved Hero has a 2.82s first-visit sequence.
}
async function enter(page: Page) {
  await page.evaluate(() =>
    window.scrollTo({
      top:
        document.querySelector("#presenca-digital")!.getBoundingClientRect()
          .top +
        scrollY -
        35,
      behavior: "instant",
    }),
  );
}
for (const width of [320, 375, 768, 820, 912, 1024, 1280, 1440]) {
  test(`coordinated masked entrance and no replay at ${width}`, async ({
    page,
  }) => {
    await prepare(page, width);
    await enter(page);
    await expect
      .poll(async () => (await samples(page)).length)
      .toBeGreaterThanOrEqual(3);
    const section = page.locator("#presenca-digital");
    await page.evaluate(() =>
      document
        .querySelector(".digital-presence-arguments")!
        .scrollIntoView({ block: "center", behavior: "instant" }),
    );
    await page.waitForTimeout(2400);
    const observed = await samples(page);
    expect(observed.find((a) => a.id === "presence-heading")?.duration).toBe(
      1100,
    );
    expect(observed.find((a) => a.id === "presence-accent")?.duration).toBe(
      900,
    );
    const headingSample = observed.find((a) => a.id === "presence-heading")!;
    expect(headingSample.frames[0].clipPath).toContain("100%");
    expect(observed.find((a) => a.id === "presence-accent")?.delay).toBe(650);
    expect(observed.find((a) => a.id === "presence-paragraph")?.delay).toBe(
      360,
    );
    const cards = observed.filter((a) => a.id.startsWith("presence-card"));
    expect(cards).toHaveLength(width < 768 ? 0 : 4);
    for (const card of cards) {
      const index = Number(card.id.split("-").at(-1)) - 1;
      expect(Number(card.frames[0].opacity)).toBe(0);
      expect(card.frames[0].transform).toBe("translateY(40px)");
      if (index % (width >= 1280 ? 4 : 2) > 0) {
        const previous = cards.find((a) => a.id === `presence-card-${index}`)!;
        expect(card.delay - previous.delay).toBeCloseTo(200, 0);
      }
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    expect(
      await section
        .locator("h2")
        .evaluate((el) => getComputedStyle(el).transform),
    ).toBe("none");
    const count = observed.length;
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await enter(page);
    await page.waitForTimeout(900);
    expect(await samples(page)).toHaveLength(count);
  });
}

test("slow traversal, fast reverse, no layout shifts, bounded hover", async ({
  page,
}) => {
  await prepare(page);
  await page.evaluate(() => {
    const shifts: number[] = [];
    (window as Window & { presenceShifts?: number[] }).presenceShifts = shifts;
    new PerformanceObserver((list) =>
      list
        .getEntries()
        .forEach((entry) =>
          shifts.push((entry as PerformanceEntry & { value: number }).value),
        ),
    ).observe({ type: "layout-shift" });
  });
  const top = await page
    .locator("#presenca-digital")
    .evaluate((el) => el.getBoundingClientRect().top + scrollY);
  for (let y = 0; y < top + 400; y += 90) {
    await page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y);
    await page.waitForTimeout(45);
  }
  await page.waitForTimeout(2400);
  const count = (await samples(page)).length;
  expect(count).toBe(7);
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await enter(page);
  await page.waitForTimeout(900);
  expect(await samples(page)).toHaveLength(count);
  expect(
    await page.evaluate(
      () => (window as Window & { presenceShifts?: number[] }).presenceShifts,
    ),
  ).toEqual([]);
  const card = page.locator(".digital-presence-card").first();
  const before = await card.boundingBox();
  await card.hover();
  await page.waitForTimeout(350);
  expect(await card.boundingBox()).toEqual(before);
  expect(await card.evaluate((el) => getComputedStyle(el).cursor)).toBe("auto");
  expect(
    await card.evaluate((el) => getComputedStyle(el).backgroundColor),
  ).toBe("rgb(31, 31, 33)");
});

for (const mode of ["reduce", "anchor"] as const) {
  test(`${mode} starts settled and fully readable`, async ({ page }) => {
    await prepare(
      page,
      375,
      mode === "reduce" ? "reduce" : "no-preference",
      mode === "anchor" ? "#presenca-digital" : "",
    );
    await enter(page);
    await page.waitForTimeout(100);
    expect(await samples(page)).toHaveLength(0);
    expect(await page.locator(".digital-presence-card").count()).toBe(4);
    expect(
      await page
        .locator(".digital-presence-introduction h2")
        .evaluate((el) => getComputedStyle(el).opacity),
    ).toBe("1");
  });
}
for (const interruption of [
  "resize",
  "reduce",
  "anchor",
  "carousel",
] as const) {
  test(`${interruption} settles in-flight entrance without replay`, async ({
    page,
  }) => {
    await prepare(page, 375);
    await enter(page);
    await expect
      .poll(async () =>
        (await samples(page)).some((a) => a.state === "running"),
      )
      .toBe(true);
    if (interruption === "resize")
      await page.setViewportSize({ width: 820, height: 900 });
    if (interruption === "reduce")
      await page.emulateMedia({ reducedMotion: "reduce" });
    if (interruption === "anchor")
      await page.evaluate(() => (location.hash = "presenca-digital"));
    const track = page.locator(".digital-presence-arguments");
    if (interruption === "carousel") {
      await track.focus();
      await track.press("ArrowRight");
      await expect(
        page.locator(".digital-presence-position > span"),
      ).toHaveText("02 / 04");
      await track.press("End");
      await expect(
        page.locator(".digital-presence-position > span"),
      ).toHaveText("04 / 04");
      await track.press("Home");
      await expect(
        page.locator(".digital-presence-position > span"),
      ).toHaveText("01 / 04");
      await expect(track).toBeFocused();
    }
    await expect
      .poll(
        async () =>
          (await samples(page)).filter((a) => a.state === "running").length,
      )
      .toBe(0);
    const count = (await samples(page)).length;
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await enter(page);
    await page.waitForTimeout(900);
    expect(await samples(page)).toHaveLength(count);
  });
}

test("mobile pointer during entrance preserves native scrolling and color feedback", async ({
  page,
}) => {
  await prepare(page, 375);
  await enter(page);
  await expect
    .poll(async () => (await samples(page)).length)
    .toBeGreaterThan(0);
  const track = page.locator(".digital-presence-arguments");
  await track.dispatchEvent("pointerdown", { pointerType: "touch" });
  await track.evaluate((el) =>
    el.scrollTo({ left: el.scrollWidth, behavior: "instant" }),
  );
  await expect(page.locator(".digital-presence-position > span")).toHaveText(
    "04 / 04",
  );
  await expect
    .poll(
      async () =>
        (await samples(page)).filter((a) => a.state === "running").length,
    )
    .toBe(0);
  expect(
    await page
      .locator(".digital-presence-segments > span")
      .first()
      .evaluate((el) => getComputedStyle(el).transitionDuration),
  ).toBe("0.3s");
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(
    await page
      .locator(".digital-presence-segments > span")
      .first()
      .evaluate((el) => getComputedStyle(el).transitionDuration),
  ).toBe("0.08s");
});

test("carousel input before entry retires motion and remains usable afterwards", async ({
  page,
}) => {
  await prepare(page, 375, "no-preference", "", 640);
  const track = page.locator(".digital-presence-arguments");
  await track.focus();
  await track.press("End");
  await expect(page.locator(".digital-presence-position > span")).toHaveText(
    "04 / 04",
  );
  await enter(page);
  await page.waitForTimeout(900);
  expect((await samples(page)).every((a) => a.state === "idle")).toBe(true);
  expect(
    await page
      .locator("#presenca-digital h2")
      .evaluate((el) => getComputedStyle(el).clipPath),
  ).toBe("none");
  await track.press("Home");
  await expect(page.locator(".digital-presence-position > span")).toHaveText(
    "01 / 04",
  );
});

test("native touch can interrupt a running heading entrance", async ({
  browser,
}) => {
  const context = await browser.newContext({
    isMobile: true,
    hasTouch: true,
    viewport: { width: 375, height: 900 },
  });
  const page = await context.newPage();
  await prepare(page, 375);
  await enter(page);
  await expect
    .poll(async () => (await samples(page)).some((a) => a.state === "running"))
    .toBe(true);
  const box = (await page
    .locator(".digital-presence-arguments")
    .boundingBox())!;
  const y = Math.min(740, box.y + 100),
    session = await context.newCDPSession(page);
  await session.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x: 310, y }],
  });
  for (let i = 1; i <= 14; i++) {
    await session.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: 310 - (245 * i) / 14, y }],
    });
    await page.waitForTimeout(24);
  }
  await page.waitForTimeout(80);
  await session.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await expect(page.locator(".digital-presence-position > span")).toHaveText(
    "02 / 04",
  );
  expect(
    (await samples(page)).filter((a) => a.id.startsWith("presence-card")),
  ).toHaveLength(0);
  expect(
    (await samples(page)).filter((a) => a.state === "running"),
  ).toHaveLength(0);
  await context.close();
});

test("ordinary vertical wheel over cards preserves the coordinated sequence", async ({
  page,
}) => {
  await prepare(page);
  await enter(page);
  await expect
    .poll(async () => (await samples(page)).some((a) => a.state === "running"))
    .toBe(true);
  await page
    .locator(".digital-presence-arguments")
    .dispatchEvent("wheel", { deltaY: 120, deltaX: 0 });
  expect((await samples(page)).some((a) => a.state === "running")).toBe(true);
  await page.waitForTimeout(2400);
  expect(
    await page
      .locator(".digital-presence-card")
      .last()
      .evaluate((el) => getComputedStyle(el).opacity),
  ).toBe("1");
});

test("height-only resize during mobile browsing preserves heading motion", async ({
  page,
}) => {
  await prepare(page, 375);
  await enter(page);
  await expect
    .poll(async () => (await samples(page)).some((a) => a.state === "running"))
    .toBe(true);
  await page.setViewportSize({ width: 375, height: 850 });
  expect((await samples(page)).some((a) => a.state === "running")).toBe(true);
});

test("native active-segment feedback has a perceptible finite fill and reduced alternative", async ({
  page,
}) => {
  await prepare(page, 375, "no-preference", "#presenca-digital");
  const track = page.locator(".digital-presence-arguments");
  await track.focus();
  await track.press("ArrowRight");
  await expect(page.locator(".digital-presence-position > span")).toHaveText(
    "02 / 04",
  );
  const active = page.locator(".digital-presence-segments > span").nth(1);
  expect(
    await active.evaluate((el) => getComputedStyle(el).animationDuration),
  ).toBe("0.48s");
  await page.waitForTimeout(600);
  expect(await active.evaluate((el) => getComputedStyle(el).transform)).toBe(
    "none",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(
    await active.evaluate((el) => getComputedStyle(el).animationName),
  ).toBe("none");
});

for (const failure of ["missing observer", "failed observer"] as const) {
  test(`${failure} preserves complete content and carousel enhancement`, async ({
    page,
  }) => {
    await page.addInitScript((failure) => {
      if (failure === "missing observer")
        Reflect.deleteProperty(window, "IntersectionObserver");
      else {
        const NativeObserver = window.IntersectionObserver;
        window.IntersectionObserver = class extends NativeObserver {
          constructor(
            callback: IntersectionObserverCallback,
            options?: IntersectionObserverInit,
          ) {
            if (options?.threshold === 0.15)
              throw new Error("Unavailable section observation");
            super(callback, options);
          }
        };
      }
    }, failure);
    await prepare(page, 375);
    await enter(page);
    expect(
      await page
        .locator("#presenca-digital h2")
        .evaluate((el) => getComputedStyle(el).clipPath),
    ).toBe("none");
    for (const card of await page.locator(".digital-presence-card").all())
      expect(await card.evaluate((el) => getComputedStyle(el).opacity)).toBe(
        "1",
      );
    const track = page.locator(".digital-presence-arguments");
    await track.focus();
    await track.press("End");
    await expect(page.locator(".digital-presence-position > span")).toHaveText(
      "04 / 04",
    );
  });
}

test("a tall mobile first viewport preserves the chapter until browsing starts", async ({
  page,
}) => {
  await prepare(page, 375, "no-preference", "", 1000);
  expect(
    (await samples(page)).filter(
      (a) => a.state === "running" || a.state === "finished",
    ),
  ).toHaveLength(0);
  await enter(page);
  await expect
    .poll(async () => (await samples(page)).some((a) => a.state === "running"))
    .toBe(true);
});
