import { serviceEntranceTiming as timing } from "@/components/service-entrance-timing";

/** A one-time entrance. Default/server styles never depend on JavaScript. */
export function installProjectsMotion(
  section: HTMLElement,
  track: HTMLElement,
) {
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const heading = section.querySelector<HTMLElement>("h2");
  const description = section.querySelector<HTMLElement>("h2 + p");
  const header = heading?.parentElement;
  if (
    !heading ||
    !description ||
    !header ||
    preference.matches ||
    window.location.hash ||
    window.scrollY > 0 ||
    document.hidden ||
    !("IntersectionObserver" in window) ||
    typeof section.animate !== "function"
  )
    return;

  const initialWidth = window.innerWidth;
  // Groups start when their stationary container reaches the reading area.
  const groups = new Map<Element, Animation[]>();
  let observer: IntersectionObserver | undefined;
  let headerStarted: number | undefined;
  let retired = false;

  const settle = () => {
    retired = true;
    observer?.disconnect();
    groups.forEach((group) => group.forEach((animation) => animation.cancel()));
    groups.clear();
  };
  const resize = () => {
    if (window.innerWidth !== initialWidth) settle();
  };
  const changePreference = () => {
    if (preference.matches) settle();
  };
  const changeVisibility = () => {
    if (document.hidden) settle();
  };
  const prepare = (
    target: HTMLElement,
    frames: Keyframe[],
    duration: number,
    delay: number,
    id: string,
  ) => {
    const animation = target.animate(frames, {
      duration,
      delay,
      easing: timing.easing,
      fill: "backwards",
    });
    animation.id = `projects-${id}`;
    animation.pause();
    animation.currentTime = 0;
    animation.finished.catch(() => {});
    return animation;
  };

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("hashchange", settle);
  preference.addEventListener("change", changePreference);
  document.addEventListener("visibilitychange", changeVisibility);
  // Keyboard use and carousel navigation win over the entrance.
  section.addEventListener("focusin", settle);
  track.addEventListener("scroll", settle, { passive: true });

  void document.fonts.ready.then(() => {
    if (retired) return;
    if (window.scrollY > 0) {
      settle();
      return;
    }
    try {
      const styles = getComputedStyle(section);
      const light = styles.getPropertyValue("--color-accent-text").trim();
      const accent = heading.querySelector<HTMLElement>(".text-accent");
      const opening = [
        prepare(
          heading,
          [
            {
              clipPath: "inset(0 -4% 100% -4%)",
              transform: "translateY(32px)",
            },
            { clipPath: "inset(-12% -4% -18% -4%)", transform: "none" },
          ],
          timing.heading,
          0,
          "heading",
        ),
        prepare(
          description,
          [
            {
              opacity: 0,
              transform: "translateY(20px)",
              clipPath: "inset(0 0 100% 0)",
            },
            { opacity: 1, transform: "none", clipPath: "inset(-10% 0 -15% 0)" },
          ],
          timing.copy,
          timing.afterHeading,
          "description",
        ),
      ];
      if (accent)
        opening.push(
          prepare(
            accent,
            [
              { opacity: 0, color: light },
              { opacity: 1, color: light, offset: 0.6 },
              {
                opacity: 1,
                color: styles.getPropertyValue("--color-accent").trim(),
              },
            ],
            timing.accent,
            timing.accentDelay,
            "accent",
          ),
        );
      groups.set(header, opening);

      // Cards beyond the visible edge stay static for the carousel to reveal.
      const edge = track.getBoundingClientRect().right;
      const cards = (Array.from(track.children) as HTMLElement[]).filter(
        (card) => card.getBoundingClientRect().left < edge,
      );
      const collection = cards.map((card, index) =>
        prepare(
          card,
          [
            { opacity: 0, transform: "translateY(24px)" },
            { opacity: 1, transform: "none" },
          ],
          timing.item,
          index * timing.stagger,
          `card-${index + 1}`,
        ),
      );
      const navigation = track.nextElementSibling;
      if (navigation instanceof HTMLElement)
        collection.push(
          prepare(
            navigation,
            [{ opacity: 0 }, { opacity: 1 }],
            timing.label,
            cards.length * timing.stagger,
            "navigation",
          ),
        );
      groups.set(track, collection);

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const target = entry.target;
            const visible =
              entry.isIntersecting && entry.intersectionRatio >= 0.12;
            const passed =
              !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
            const group = groups.get(target);
            if (!group || !(visible || passed)) continue;
            observer?.unobserve(target);
            // Fast scrolling must never leave skipped content hidden on return.
            if (passed) {
              group.forEach((animation) => animation.cancel());
              continue;
            }
            const now = performance.now();
            if (target === header) headerStarted = now;
            else if (headerStarted !== undefined) {
              // The cards follow the description when both arrive together.
              const wait = headerStarted + timing.afterHeading + 220 - now;
              if (wait > 0)
                group.forEach((animation) =>
                  animation.effect?.updateTiming({
                    delay:
                      Number(animation.effect.getTiming().delay ?? 0) + wait,
                  }),
                );
            }
            group.forEach((animation) => animation.play());
          }
        },
        { rootMargin: "0px 0px -12% 0px", threshold: [0, 0.12] },
      );
      groups.forEach((_, target) => observer?.observe(target));
    } catch {
      settle();
    }
  }, settle);

  return () => {
    settle();
    window.removeEventListener("resize", resize);
    window.removeEventListener("hashchange", settle);
    preference.removeEventListener("change", changePreference);
    document.removeEventListener("visibilitychange", changeVisibility);
    section.removeEventListener("focusin", settle);
    track.removeEventListener("scroll", settle);
  };
}
