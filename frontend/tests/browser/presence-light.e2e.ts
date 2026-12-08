import { expect, test } from "@playwright/test";

const track = ".digital-presence-arguments";
const section = "#presenca-digital";

test("shared light starts after entrance, changes only intensity and pauses outside view", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator(track)).toHaveAttribute("tabindex", "0");
  // Wait for the client installer without scrolling or consuming the entrance.
  await expect
    .poll(() =>
      page.locator(section).evaluate((el) =>
        el
          .querySelector("h2")!
          .getAnimations()
          .some((a) => a.id === "presence-heading"),
      ),
    )
    .toBe(true);
  await expect(page.locator(section)).not.toHaveAttribute("data-light-ready");
  await page
    .locator(section)
    .evaluate((el) =>
      scrollTo({
        top: el.getBoundingClientRect().top + scrollY - 30,
        behavior: "instant",
      }),
    );
  await expect(page.locator(section)).toHaveAttribute("data-light-running", "");
  expect(
    await page.locator(section).evaluate((el) =>
      el
        .getAnimations({ subtree: true })
        .filter((a) => a.id.startsWith("presence-"))
        .every((a) => a.playState === "finished"),
    ),
  ).toBe(true);
  const cards = await page
    .locator(".digital-presence-card")
    .evaluateAll((cards) =>
      cards.map((c) => ({
        rect: c.getBoundingClientRect().toJSON(),
        transform: getComputedStyle(c).transform,
        translate: getComputedStyle(c).translate,
        background: getComputedStyle(c).backgroundColor,
      })),
    );
  expect(
    cards.every(
      (c) =>
        c.transform === "none" &&
        c.translate === "none" &&
        c.background === "rgb(20, 20, 22)",
    ),
  ).toBe(true);
  const light = await page.locator(track).evaluate((el) => {
    const animation = el
      .getAnimations({ subtree: true })
      .find(
        (a) => (a as CSSAnimation).animationName === "presence-shared-light",
      )!;
    const frames = (animation.effect as KeyframeEffect).getKeyframes();
    animation.pause();
    const samples = [1500, 7600].map((time) => {
      animation.currentTime = time;
      const style = getComputedStyle(el, "::before");
      return {
        opacity: Number(style.opacity),
        position: style.backgroundPosition,
        filter: style.filter,
        transform: style.transform,
      };
    });
    animation.play();
    return {
      samples,
      duration: animation.effect!.getTiming().duration,
      frames: frames.map((f) => ({
        opacity: Number(f.opacity),
        transform: f.transform,
        translate: f.translate,
      })),
    };
  });
  expect(light.duration).toBe(16000);
  expect(light.samples[1].opacity).toBeGreaterThan(
    light.samples[0].opacity + 0.5,
  );
  expect(light.samples[0].position).toBe(light.samples[1].position);
  expect(
    light.samples.every(
      (s) => s.filter === "blur(18px)" && s.transform === "none",
    ),
  ).toBe(true);
  expect(
    light.frames.every(
      (f) => f.transform === undefined && f.translate === undefined,
    ),
  ).toBe(true);
  expect(
    await page
      .locator(".digital-presence-card")
      .evaluateAll((cards) =>
        cards.map((c) => c.getBoundingClientRect().toJSON()),
      ),
  ).toEqual(cards.map((c) => c.rect));
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await expect(page.locator(section)).not.toHaveAttribute("data-light-running");
  await expect
    .poll(() =>
      page
        .locator(track)
        .evaluate((el) => getComputedStyle(el, "::before").animationPlayState),
    )
    .toBe("paused");
  await page
    .locator(track)
    .evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
  await expect(page.locator(section)).toHaveAttribute("data-light-running", "");
  expect(
    await page
      .locator(track)
      .evaluate(
        (el) =>
          el
            .getAnimations({ subtree: true })
            .filter(
              (a) =>
                (a as CSSAnimation).animationName === "presence-shared-light",
            ).length,
      ),
  ).toBe(1);
});

test("live reduced motion and tablet/mobile disable light without affecting native navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/#presenca-digital");
  await expect(page.locator(section)).toHaveAttribute("data-light-running", "");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(section)).not.toHaveAttribute("data-light-running");
  await expect
    .poll(() =>
      page
        .locator(track)
        .evaluate((el) => getComputedStyle(el, "::before").animationName),
    )
    .toBe("none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator(section)).toHaveAttribute("data-light-running", "");
  for (const width of [820, 375]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(page.locator(section)).not.toHaveAttribute(
      "data-light-running",
    );
    expect(
      await page
        .locator(track)
        .evaluate((el) => getComputedStyle(el, "::before").content),
    ).toBe("none");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
    ).toBe(false);
  }
  const list = page.locator(track);
  await expect(list).toHaveAttribute("aria-keyshortcuts", /ArrowRight/);
  await list.focus();
  await page.keyboard.press("End");
  await expect(page.locator(".digital-presence-position")).toContainText(
    "04 / 04",
  );
  await page.keyboard.press("Home");
  await expect(page.locator(".digital-presence-position")).toContainText(
    "01 / 04",
  );
  await expect(list).toBeFocused();
});
