import { expect, test } from "@playwright/test";

const widths = [320, 375, 768, 820, 912, 1024, 1280, 1440];
const captureDir = "../docs/qa/amsaf-040-motion-r02-2026-12-07";
const titles = [
  "Seja encontrado.",
  "Transmita confiança.",
  "Mostre seu valor.",
  "Gere oportunidades.",
];
const descriptions = [
  "Quando alguém procura pelo que você oferece, seu negócio precisa estar entre as possibilidades que essa pessoa encontra.",
  "Uma presença digital profissional ajuda seus clientes a conhecerem seu trabalho e perceberem sua qualidade antes mesmo do primeiro contato.",
  "Seus diferenciais, sua história e a qualidade dos seus serviços merecem uma apresentação que reflita a identidade da sua empresa.",
  "Facilite o acesso às informações que seus clientes precisam para tomar uma decisão e dar o próximo passo.",
];

for (const width of widths) {
  test(`approved static argument cards at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const section = page.locator("#presenca-digital");
    const list = section.getByRole("list");
    const cards = list.getByRole("listitem");
    await expect(section.getByRole("heading", { level: 2 })).toHaveText(
      "A qualidade do seu negócio merece ser percebida.",
    );
    await expect(
      section.locator(".digital-presence-introduction p"),
    ).toHaveText(
      "A internet pode ser mais um caminho para que novos clientes conheçam e valorizem seu trabalho.",
    );
    await expect(section.getByRole("heading", { level: 3 })).toHaveText(titles);
    await expect(section.locator("h2 .text-accent")).toHaveText("percebida.");
    await expect(section.locator("h2 .text-accent")).toHaveCSS(
      "color",
      "rgb(57, 115, 255)",
    );
    await expect(cards.locator("p")).toHaveText(descriptions);
    await expect(section.locator("svg, img, a, button, input")).toHaveCount(0);
    await expect(page.getByRole("main")).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(list).toHaveAccessibleName(
      "Argumentos sobre presença digital",
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
    const geometry = await section.evaluate((el) => {
      const list = el.querySelector("ul")!;
      const bounds = (node: Element) => {
        const rect = node.getBoundingClientRect();
        return {
          top: rect.top,
          bottom: rect.bottom,
          left: rect.left,
          right: rect.right,
          width: rect.width,
          height: rect.height,
        };
      };
      return {
        overflow:
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth,
        scrollable: list.scrollWidth > list.clientWidth,
        fonts: Array.from(document.fonts)
          .filter((font) => font.status === "loaded")
          .map((font) => font.family.toLowerCase()),
        cards: Array.from(list.children).map((node) => ({
          ...bounds(node),
          textBottom: bounds(node.querySelector("p")!).bottom,
          headingTop: bounds(node.querySelector("h3")!).top,
          headingLeft: bounds(node.querySelector("h3")!).left,
          descriptionTop: bounds(node.querySelector("p")!).top,
          descriptionLeft: bounds(node.querySelector("p")!).left,
          headingLines: (() => {
            const range = document.createRange();
            range.selectNodeContents(node.querySelector("h3")!);
            return new Set(
              Array.from(range.getClientRects()).map((rect) => rect.top),
            ).size;
          })(),
          animation: getComputedStyle(node).animationName,
          transition: getComputedStyle(node).transitionDuration,
          cursor: getComputedStyle(node).cursor,
        })),
      };
    });
    expect(geometry.overflow).toBe(false);
    for (const family of ["bricolage", "instrument", "jetbrains"])
      expect(geometry.fonts.some((font) => font.includes(family))).toBe(true);
    for (const card of geometry.cards) {
      expect(card.textBottom).toBeLessThan(card.bottom);
      expect(card.headingLeft).toBeCloseTo(card.descriptionLeft, 1);
      expect(card.animation).toBe("none");
      expect(
        card.transition.split(",").every((value) => value.trim() === "0.08s"),
      ).toBe(true);
      expect(card.cursor).not.toBe("pointer");
    }
    if (width < 768) {
      expect(geometry.scrollable).toBe(true);
      expect(geometry.cards[0].right).toBeLessThan(width);
      expect(geometry.cards[1].left).toBeLessThan(width - 12);
      for (const card of geometry.cards)
        expect(card.height).toBeCloseTo(geometry.cards[0].height, 1);
      await expect(section.locator(".digital-presence-position")).toBeVisible();
    } else if (width < 1280) {
      expect(geometry.scrollable).toBe(false);
      for (const offset of [0, 2]) {
        expect(geometry.cards[offset].top).toBeCloseTo(
          geometry.cards[offset + 1].top,
          1,
        );
        expect(geometry.cards[offset].height).toBeCloseTo(
          geometry.cards[offset + 1].height,
          1,
        );
      }
      expect(geometry.cards[2].top).toBeGreaterThan(geometry.cards[0].bottom);
      await expect(section.locator(".digital-presence-position")).toBeHidden();
    } else {
      expect(geometry.scrollable).toBe(false);
      for (const card of geometry.cards) {
        expect(card.top).toBeCloseTo(geometry.cards[0].top, 1);
        expect(card.headingLines).toBe(1);
        expect(card.headingTop).toBeCloseTo(geometry.cards[0].headingTop, 1);
        expect(card.descriptionTop).toBeCloseTo(
          geometry.cards[0].descriptionTop,
          1,
        );
        expect(card.height).toBeCloseTo(geometry.cards[0].height, 1);
      }
    }
    if (process.env.AMSAF_CAPTURE_QA === "1") {
      await section.screenshot({
        path: `${captureDir}/section-${width}.png`,
        animations: "disabled",
        style: "nextjs-portal { display: none; }",
      });
    }
    if ([375, 820, 1440].includes(width)) {
      const sectionHeight = await section.evaluate(
        (el) => el.getBoundingClientRect().height,
      );
      await page.setViewportSize({
        width,
        height: Math.ceil(sectionHeight + 360),
      });
      await page.evaluate(async () => {
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);
        const section = document.getElementById("presenca-digital")!;
        window.scrollTo({
          top: window.scrollY + section.getBoundingClientRect().top - 280,
          behavior: "instant",
        });
      });
      if (process.env.AMSAF_CAPTURE_QA === "1") {
        await page.screenshot({
          path: `${captureDir}/hero-transition-${width}.png`,
          animations: "disabled",
          style: "nextjs-portal { display: none; }",
        });
      }
    }
    await list.focus();
    await expect(list).toBeFocused();
    if (width < 768) {
      await list.press("ArrowRight");
      await expect
        .poll(() => list.evaluate((el) => el.scrollLeft))
        .toBeGreaterThan(0);
      await list.evaluate((el) =>
        el.scrollTo({ left: el.scrollWidth, behavior: "instant" }),
      );
      await expect
        .poll(() =>
          cards.last().evaluate((el) => el.getBoundingClientRect().right),
        )
        .toBeLessThanOrEqual(width);
      if (process.env.AMSAF_CAPTURE_QA === "1") {
        await section.screenshot({
          path: `${captureDir}/mobile-last-${width}.png`,
          animations: "disabled",
          style: "nextjs-portal { display: none; }",
        });
      }
    }
  });
}

for (const width of [375, 820, 1440]) {
  test(`all argument content without JavaScript at ${width}px`, async ({
    browser,
  }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width, height: 1000 },
    });
    const page = await context.newPage();
    await page.goto("/");
    const section = page.locator("#presenca-digital");
    await expect(section.getByRole("heading", { level: 3 })).toHaveText(titles);
    await expect(section.getByRole("listitem").locator("p")).toHaveText(
      descriptions,
    );
    if (width < 768) {
      for (const card of await section.getByRole("listitem").all()) {
        await card.scrollIntoViewIfNeeded();
        await expect
          .poll(() =>
            card.evaluate((el) => {
              const rect = el.getBoundingClientRect();
              return rect.left >= -1 && rect.right <= window.innerWidth + 1;
            }),
          )
          .toBe(true);
        await expect(card.locator("p")).toBeVisible();
      }
    }
    await context.close();
  });
}

test("review alias reuses the same section", async ({ page }) => {
  await page.goto("/");
  const home = await page
    .locator("#presenca-digital")
    .evaluate((el) => el.outerHTML);
  await page.goto("/experimentos/presenca-digital");
  expect(
    await page.locator("#presenca-digital").evaluate((el) => el.outerHTML),
  ).toBe(home);
});
