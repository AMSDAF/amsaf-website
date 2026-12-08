// Match the finite, progressively enhanced reading chapters used by Presence.
const entranceEase = "cubic-bezier(0.38, 0, 0.28, 1)";

export function installServicesMotion(section: HTMLElement) {
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (
    preference.matches ||
    window.location.hash ||
    window.scrollY > 0 ||
    document.hidden ||
    !("IntersectionObserver" in window) ||
    typeof section.animate !== "function"
  )
    return;

  const desktop = window.matchMedia("(width >= 72rem)").matches;
  const initialWidth = window.innerWidth;
  const animations = new Set<Animation>();
  const chapters = new Map<HTMLElement, Animation[]>();
  const played = new Set<HTMLElement>();
  let observer: IntersectionObserver | undefined;
  let retired = false;

  const settle = () => {
    retired = true;
    observer?.disconnect();
    for (const animation of animations) animation.cancel();
    animations.clear();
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
  const focus = (event: FocusEvent) => {
    if (!(event.target instanceof Element)) return;
    const story = event.target.closest<HTMLElement>("[data-service]");
    if (!story) return;
    // Keyboard navigation wins over an entrance, including delayed link frames.
    for (const [target, chapter] of chapters) {
      if (target !== story && !story.contains(target)) continue;
      played.add(target);
      observer?.unobserve(target);
      chapter.forEach((animation) => {
        animation.cancel();
        animations.delete(animation);
      });
    }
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
      easing: entranceEase,
      fill: "backwards",
    });
    animation.id = id;
    animation.pause();
    animation.currentTime = 0;
    animations.add(animation);
    animation.finished.then(
      () => {
        animations.delete(animation);
        animation.cancel();
      },
      () => animations.delete(animation),
    );
    return animation;
  };

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("hashchange", settle);
  preference.addEventListener("change", changePreference);
  document.addEventListener("visibilitychange", changeVisibility);
  section.addEventListener("focusin", focus);

  void document.fonts.ready.then(() => {
    if (retired) return;
    if (window.scrollY > 0 || document.hidden || preference.matches) {
      settle();
      return;
    }
    try {
      const heading = section.querySelector<HTMLElement>(
        ".services-showcase-title",
      );
      const introduction = section.querySelector<HTMLElement>(
        ".services-showcase-introduction",
      );
      if (!heading || !introduction) return;
      const header = [
        prepare(
          heading,
          [
            {
              clipPath: "inset(0 -4% 100% -4%)",
              transform: "translateY(32px)",
            },
            { clipPath: "inset(-12% -4% -18% -4%)", transform: "none" },
          ],
          1100,
          0,
          "services-heading",
        ),
      ];
      const accent = heading.querySelector<HTMLElement>(".text-accent");
      if (accent) {
        const styles = getComputedStyle(section);
        const light = styles.getPropertyValue("--color-accent-text").trim();
        header.push(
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
            900,
            650,
            "services-accent",
          ),
        );
      }
      header.push(
        prepare(
          introduction,
          [
            {
              opacity: 0,
              transform: "translateY(20px)",
              clipPath: "inset(0 0 100% 0)",
            },
            { opacity: 1, transform: "none", clipPath: "inset(-10% 0 -15% 0)" },
          ],
          800,
          460,
          "services-introduction",
        ),
      );
      // Observe stable layout, never a heading concealed by its own reveal mask.
      chapters.set(section, header);

      const stories = section.querySelectorAll<HTMLElement>("[data-service]");
      stories.forEach((story, index) => {
        const parts = Array.from(
          story.querySelectorAll<HTMLElement>(
            ".services-showcase-headline, .services-showcase-description, .services-showcase-preview, .services-showcase-link",
          ),
        );
        const chapter: Animation[] = [];
        parts.forEach((part, partIndex) => {
          const image = part.classList.contains("services-showcase-preview");
          const headline = part.classList.contains(
            "services-showcase-headline",
          );
          const link = part.classList.contains("services-showcase-link");
          const side = index % 2 === 0 ? -1 : 1;
          const x = desktop ? (image ? -side * 44 : side * 36) : 0;
          const y = desktop ? 0 : image ? 32 : 24;
          const frames: Keyframe[] = [
            {
              opacity: 0,
              transform: `translate(${x}px, ${y}px)`,
              ...(headline && { clipPath: "inset(0 -4% 100% -4%)" }),
            },
            {
              opacity: 1,
              transform: "none",
              ...(headline && { clipPath: "inset(-12% -4% -18% -4%)" }),
            },
          ];
          const animation = prepare(
            part,
            frames,
            image ? 1000 : headline ? 900 : 750,
            desktop ? (image ? 100 : link ? 320 : partIndex * 160) : 0,
            `services-${story.dataset.service}-${image ? "image" : headline ? "headline" : link ? "link" : "description"}`,
          );
          if (desktop) chapter.push(animation);
          // On stacked layouts each part enters only when it reaches the reader.
          else {
            const trigger = headline ? part.parentElement! : part;
            chapters.set(trigger, [animation]);
          }
        });
        if (desktop) chapters.set(story, chapter);
      });

      let lastMobileStart = -Infinity;
      observer = new IntersectionObserver(
        (entries) => {
          if (retired) return;
          try {
            for (const entry of entries) {
              const target = entry.target as HTMLElement;
              if (played.has(target)) continue;
              const chapter = chapters.get(target);
              if (!chapter) continue;
              // Fast scrolling must never leave a skipped chapter hidden on return.
              if (
                !entry.isIntersecting &&
                entry.boundingClientRect.bottom < 0
              ) {
                chapter.forEach((animation) => animation.cancel());
              } else if (entry.isIntersecting) {
                if (target !== section && entry.intersectionRatio < 0.12)
                  continue;
                const now = performance.now();
                // Small, capped stagger when multiple stacked elements arrive together.
                if (!desktop && target !== section) {
                  const delay = Math.min(
                    320,
                    Math.max(0, lastMobileStart + 140 - now),
                  );
                  chapter.forEach((animation) =>
                    animation.effect?.updateTiming({ delay }),
                  );
                  lastMobileStart = now + delay;
                }
                chapter.forEach((animation) => animation.play());
              } else continue;
              played.add(target);
              observer?.unobserve(target);
            }
          } catch {
            settle();
          }
        },
        { rootMargin: "0px 0px -12% 0px", threshold: [0, 0.12] },
      );
      chapters.forEach((_, target) => observer?.observe(target));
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
    section.removeEventListener("focusin", focus);
  };
}
