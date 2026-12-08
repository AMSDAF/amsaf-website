const entranceEase = "cubic-bezier(0.38, 0, 0.28, 1)";

/** A finite reading chapter. Default/server styles never depend on JavaScript. */
export function installPresenceMotion(
  section: HTMLElement,
  track: HTMLElement,
  onSettled?: () => void,
) {
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (
    preference.matches ||
    window.location.hash ||
    window.scrollY > 0 ||
    document.hidden ||
    !("IntersectionObserver" in window) ||
    typeof section.animate !== "function"
  ) {
    onSettled?.();
    return;
  }
  const heading = section.querySelector<HTMLElement>("h2");
  const paragraph = section.querySelector<HTMLElement>(
    ".digital-presence-introduction p",
  );
  const introductionTarget = section.querySelector<HTMLElement>(
    ".digital-presence-introduction",
  );
  if (!heading || !introductionTarget) {
    onSettled?.();
    return;
  }
  const cards = Array.from(track.children) as HTMLElement[];
  const grid = window.matchMedia("(width >= 48rem)").matches;
  const columns = window.matchMedia("(width >= 80rem)").matches ? 4 : 2;
  const groups = grid
    ? columns === 4
      ? [cards]
      : [cards.slice(0, 2), cards.slice(2)]
    : [];
  const mobilePosition = !grid
    ? section.querySelector<HTMLElement>(".digital-presence-position")
    : null;
  const targets = [
    introductionTarget,
    ...groups.map((group) => group[0]),
    ...(!grid ? [track, ...(mobilePosition ? [mobilePosition] : [])] : []),
  ];
  const eligible = new Set<HTMLElement>();
  const played = new Set<HTMLElement>();
  let hasScrolled = false;
  let begin: ((target: HTMLElement) => void) | undefined;
  const animations = new Set<Animation>();
  let retired = false;
  let headingStarted: number | undefined;
  let mobileTrackStarted: number | undefined;
  let observer: IntersectionObserver | undefined;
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
    // Prepare before reading-area entry, so visible text never flashes away on activation.
    animation.pause();
    animation.currentTime = 0;
    animations.add(animation);
    animation.finished.then(
      () => {
        animations.delete(animation);
        if (!animations.size) onSettled?.();
      },
      () => animations.delete(animation),
    );
    return animation;
  };
  const settle = () => {
    retired = true;
    observer?.disconnect();
    window.removeEventListener("scroll", firstScroll);
    for (const animation of animations) animation.cancel();
    animations.clear();
    onSettled?.();
  };
  const wheel = (event: WheelEvent) => {
    // Ordinary vertical browsing must not erase the chapter as cards pass the pointer.
    if (!grid && Math.abs(event.deltaX) > Math.abs(event.deltaY)) settle();
  };
  const initialWidth = window.innerWidth;
  const resize = () => {
    // Mobile browser chrome changes height during scrolling; wrapping depends on width.
    if (window.innerWidth !== initialWidth) settle();
  };
  const changePreference = () => {
    if (preference.matches) settle();
  };
  const changeVisibility = () => {
    if (document.hidden) settle();
  };
  const firstScroll = () => {
    if (window.scrollY <= 0) return;
    hasScrolled = true;
    window.removeEventListener("scroll", firstScroll);
    targets.forEach((target) => {
      if (eligible.has(target)) begin?.(target);
    });
  };
  // One passive intent gate; a tall first viewport must not spend the chapter during the Hero.
  window.addEventListener("scroll", firstScroll, { passive: true });
  track.addEventListener("pointerdown", settle, { passive: true });
  track.addEventListener("wheel", wheel, { passive: true });
  track.addEventListener("keydown", settle);
  track.addEventListener("focusin", settle);
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("hashchange", settle);
  preference.addEventListener("change", changePreference);
  document.addEventListener("visibilitychange", changeVisibility);

  void document.fonts.ready.then(
    () => {
      if (
        retired ||
        window.scrollY > 0 ||
        preference.matches ||
        document.hidden
      ) {
        onSettled?.();
        return;
      }
      try {
        const introduction = [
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
            "presence-heading",
          ),
        ];
        const accent = heading.querySelector<HTMLElement>(".text-accent");
        if (accent) {
          const styles = getComputedStyle(section);
          const light = styles.getPropertyValue("--color-accent-text").trim();
          introduction.push(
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
              "presence-accent",
            ),
          );
        }
        if (paragraph)
          introduction.push(
            prepare(
              paragraph,
              [
                {
                  opacity: 0,
                  transform: "translateY(20px)",
                  clipPath: "inset(0 0 100% 0)",
                },
                {
                  opacity: 1,
                  transform: "none",
                  clipPath: "inset(-10% 0 -15% 0)",
                },
              ],
              800,
              360,
              "presence-paragraph",
            ),
          );
        const rows = groups.map((group) =>
          group.map((card, index) =>
            prepare(
              card,
              [
                {
                  opacity: 0,
                  transform: "translateY(40px)",
                  clipPath: "inset(0 0 30% 0 round 10px)",
                },
                {
                  opacity: 1,
                  transform: "none",
                  clipPath: "inset(0 0 0 0 round 10px)",
                },
              ],
              900,
              index * 200,
              `presence-card-${cards.indexOf(card) + 1}`,
            ),
          ),
        );
        const mobileTrack = !grid
          ? prepare(
              track,
              [
                {
                  opacity: 0,
                  transform: "translateY(40px)",
                  clipPath: "inset(0 0 30% 0)",
                },
                { opacity: 1, transform: "none", clipPath: "inset(0 0 0 0)" },
              ],
              900,
              0,
              "presence-mobile-track",
            )
          : null;
        // Whole bars appear in reading order, then current / total; no horizontal growth.
        const mobileControls = Array.from(
          mobilePosition?.querySelectorAll<HTMLElement>(
            ".digital-presence-segments > span, [data-presence-counter-part]",
          ) ?? [],
        ).map((part, index) => ({
          delay: index < 4 ? index * 180 : 760 + (index - 4) * 180,
          animation: prepare(
            part,
            [{ opacity: 0 }, { opacity: 1 }],
            420,
            0,
            `presence-mobile-control-${index + 1}`,
          ),
        }));
        begin = (target) => {
          if (retired || played.has(target)) return;
          played.add(target);
          observer?.unobserve(target);
          try {
            if (target === introductionTarget) {
              headingStarted = performance.now();
              introduction.forEach((animation) => animation.play());
            } else if (target === track && mobileTrack) {
              const now = performance.now();
              const delay = Math.max(
                0,
                (headingStarted ?? now - 650) + 650 - now,
              );
              mobileTrackStarted = now + delay;
              mobileTrack.effect?.updateTiming({ delay });
              mobileTrack.play();
            } else if (target === mobilePosition && mobileControls.length) {
              const now = performance.now();
              const delay = Math.max(
                0,
                (mobileTrackStarted ?? now - 600) + 600 - now,
              );
              mobileControls.forEach((part) => {
                part.animation.effect?.updateTiming({
                  delay: delay + part.delay,
                });
                part.animation.play();
              });
            } else {
              const row = groups.findIndex((group) => group[0] === target);
              headingStarted ??= performance.now() - 650;
              const delay = Math.max(
                0,
                headingStarted + 650 + row * 440 - performance.now(),
              );
              rows[row]?.forEach((animation, index) => {
                animation.effect?.updateTiming({ delay: delay + index * 200 });
                animation.play();
              });
            }
          } catch {
            settle();
          }
        };
        observer = new IntersectionObserver(
          (entries) => {
            if (retired) return;
            for (const entry of entries) {
              const target = entry.target as HTMLElement;
              if (entry.isIntersecting) eligible.add(target);
              else eligible.delete(target);
              if (hasScrolled && entry.isIntersecting) begin?.(target);
            }
          },
          {
            rootMargin: `0px 0px -${Math.round(window.innerHeight * 0.22)}px 0px`,
            threshold: 0.15,
          },
        );
        targets.forEach((target) => observer?.observe(target));
      } catch {
        // A failed enhancement always restores the complete server-rendered content.
        settle();
      }
    },
    () => {
      /* Font failure leaves default content intact. */
      onSettled?.();
    },
  );

  return () => {
    settle();
    window.removeEventListener("scroll", firstScroll);
    track.removeEventListener("pointerdown", settle);
    track.removeEventListener("wheel", wheel);
    track.removeEventListener("keydown", settle);
    track.removeEventListener("focusin", settle);
    window.removeEventListener("resize", resize);
    window.removeEventListener("hashchange", settle);
    preference.removeEventListener("change", changePreference);
    document.removeEventListener("visibilitychange", changeVisibility);
  };
}
