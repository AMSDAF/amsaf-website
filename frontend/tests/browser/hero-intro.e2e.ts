import { expect, test, type Page } from "@playwright/test";

const route = "/";
const markSelector = "header .text-wordmark:not(dialog *) > span";

async function trackIntro(page: Page) {
  await page.addInitScript(() => {
    const phases: string[] = [];
    new MutationObserver((records) => {
      for (const record of records) {
        if (
          record.target instanceof HTMLElement &&
          record.target.matches(".hero-experiment-page")
        ) {
          phases.push(record.target.dataset.intro ?? "settled");
        }
      }
      document.documentElement?.setAttribute(
        "data-test-intro-phases",
        phases.join(" "),
      );
    }).observe(document, {
      subtree: true,
      attributes: true,
      attributeFilter: ["data-intro"],
    });
  });
}

test("plays once per load in the Next.js development App Router (Strict Mode)", async ({
  page,
}) => {
  await trackIntro(page);
  const mark = page.locator(markSelector);
  const phases = page.locator("html");

  for (const load of [
    () => page.goto(route, { waitUntil: "commit" }),
    () => page.reload({ waitUntil: "commit" }),
  ]) {
    const response = await load();
    expect(response?.status()).toBe(200);
    await expect(phases).toHaveAttribute("data-test-intro-phases", "brand");
    await expect(mark).toHaveCount(1);
    expect(await mark.evaluate((el) => getComputedStyle(el).clipPath)).not.toBe(
      "none",
    );
    await expect(phases).toHaveAttribute(
      "data-test-intro-phases",
      "brand scene settled",
    );
    await expect(mark).toHaveCSS("transform", "none");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }

  await page.setViewportSize({ width: 375, height: 812 });
  await expect(phases).toHaveAttribute(
    "data-test-intro-phases",
    "brand scene settled",
  );
  await expect(mark).toHaveCSS("transform", "none");
});

test("settles on resize during playback without starting again", async ({
  page,
}) => {
  await trackIntro(page);
  await page.goto(route, { waitUntil: "commit" });
  const phases = page.locator("html");
  await expect(phases).toHaveAttribute("data-test-intro-phases", "brand");
  await page.setViewportSize({ width: 820, height: 1180 });
  await expect(phases).toHaveAttribute(
    "data-test-intro-phases",
    "brand settled",
  );
  await page.setViewportSize({ width: 375, height: 812 });
  await expect(page.locator(markSelector)).toHaveCSS("transform", "none");
  await expect(phases).toHaveAttribute(
    "data-test-intro-phases",
    "brand settled",
  );
});

test("keeps the homepage landmarks, content sections and anchor destinations", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(route);
  await expect(page.getByRole("main")).toHaveCount(1);
  await expect(page.getByRole("banner")).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(page.locator(".project-window")).toHaveCount(4);
  await expect(page.locator(".distant-window")).toHaveCount(5);
  expect(
    await page
      .locator("main > section[id]")
      .evaluateAll((sections) => sections.map((section) => section.id)),
  ).toEqual([
    "presenca-digital",
    "servicos",
    "trabalhos",
    "como-funciona",
    "sobre",
    "contato",
  ]);
  await expect(page).toHaveTitle(
    "Criação de sites para empresas e profissionais | AMSAF",
  );
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex, nofollow",
  );

  for (const [label, id] of [
    ["Ver serviços", "servicos"],
    ["Ver trabalhos", "trabalhos"],
  ]) {
    await page
      .locator(".actions")
      .getByRole("link", { name: label, exact: true })
      .click();
    await expect(page).toHaveURL(new RegExp("#" + id + "$"));
    const targetTop = await page
      .locator("#" + id)
      .evaluate((el) => el.getBoundingClientRect().top);
    const headerBottom = await page
      .locator("header")
      .evaluate((el) => el.getBoundingClientRect().bottom);
    expect(targetTop).toBeGreaterThanOrEqual(headerBottom - 1);
    await page.goto(route);
  }

  for (const retired of ["/experimento", "/experimentos/hero"]) {
    const response = await page.goto(retired);
    expect(response?.status()).toBe(404);
  }
});
