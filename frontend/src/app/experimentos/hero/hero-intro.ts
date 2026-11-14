const typingDuration = 850;
const flightDuration = 850;
const sceneStart = 1370;
const sceneDuration = 1450;
const fontWait = 750;

export function playHeroIntro(surface: HTMLElement) {
  const page = surface.closest<HTMLElement>(".hero-experiment-page");
  if (page?.dataset.intro !== "pending") return;

  // Target the real header glyphs, leaving the link's layout and hit area intact.
  const mark = surface.querySelector<HTMLElement>(
    "header .text-wordmark:not(dialog *) > span",
  );
  const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  const animations: Animation[] = [];
  const timers: number[] = [];
  let stopped = false;

  function stop() {
    stopped = true;
    timers.forEach(window.clearTimeout);
    animations.forEach((animation) => animation.cancel());
    motion.removeEventListener("change", finish);
    window.removeEventListener("resize", finish);
    window.removeEventListener("scroll", finish);
    page?.removeEventListener("focusin", finish);
    page?.removeEventListener("pointerdown", finish, true);
  }

  function finish() {
    if (stopped) return;
    stop();
    page?.removeAttribute("data-intro");
  }

  if (
    !mark?.animate ||
    !motion.matches ||
    window.scrollY ||
    location.hash ||
    page.matches(":focus-within")
  ) {
    finish();
    return;
  }

  motion.addEventListener("change", finish);
  window.addEventListener("scroll", finish, { passive: true });
  page.addEventListener("focusin", finish);
  page.addEventListener("pointerdown", finish, true);

  // On a slow load, show the page instead of starting the sequence late.
  const fontDeadline = window.setTimeout(finish, fontWait);
  timers.push(fontDeadline);
  void document.fonts.ready
    .then(() => {
      if (stopped) return;
      window.clearTimeout(fontDeadline);

      // Once the CSS fallback shows the page, never hide it again for a late intro.
      if (!page.isConnected || getComputedStyle(mark).opacity !== "0") {
        finish();
        return;
      }

      const box = mark.getBoundingClientRect();
      const viewportWidth = document.documentElement.clientWidth;
      const scale = Math.min(4, (viewportWidth * 0.64) / box.width);
      const x = (viewportWidth - box.width) / 2 - box.left;
      const y = (window.innerHeight - box.height) / 2 - box.top;
      const centered = `translate(${x}px, ${y}px) scale(${scale})`;

      // Measure text ranges so each step reveals one glyph without changing its
      // kerning, splitting the logo, or drawing a second copy for the flight.
      const letters = mark.firstChild;
      if (!(letters instanceof Text) || !letters.length || !box.width) {
        finish();
        return;
      }
      const range = document.createRange();
      range.setStart(letters, 0);
      const typing = Array.from({ length: letters.length }, (_, index) => {
        range.setEnd(letters, index + 1);
        const remaining = box.right - range.getBoundingClientRect().right;
        return {
          clipPath: `inset(-25% ${remaining}px -25% -25%)`,
          offset: (index * 140) / typingDuration,
          easing: "steps(1, end)",
        };
      });
      const fullMark = "inset(-25% -25% -25% -25%)";

      const flight = mark.animate(
        [
          { transform: centered, offset: 0 },
          {
            transform: centered,
            offset: typingDuration / (typingDuration + flightDuration),
            easing: "cubic-bezier(0.38, 0, 0.28, 1)",
          },
          { transform: "none", offset: 1 },
        ],
        { duration: typingDuration + flightDuration, fill: "both" },
      );
      animations.push(flight);
      const reveal = mark.animate(
        [
          ...typing,
          { clipPath: fullMark, offset: 700 / typingDuration },
          { clipPath: fullMark },
        ],
        { duration: typingDuration, fill: "backwards" },
      );
      animations.push(reveal);
      page.dataset.intro = "brand";
      // Measure after fonts and any initial resize; once in flight, a resize
      // invalidates those coordinates, so settle directly in the live layout.
      window.addEventListener("resize", finish);
      timers.push(
        window.setTimeout(() => (page.dataset.intro = "scene"), sceneStart),
      );
      flight.onfinish = () => flight.cancel();
      timers.push(window.setTimeout(finish, sceneStart + sceneDuration));
    })
    .catch(finish);

  return () => {
    if (stopped) return;
    // Strict Mode cleans up the first effect before the font promise resolves.
    // Leave a pending intro available for the next setup, without replaying one that started.
    if (page.dataset.intro === "pending") stop();
    else finish();
  };
}
