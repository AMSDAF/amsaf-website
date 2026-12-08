/** One stationary light field for the desktop composition, after its entrance. */
export function installPresenceLight(section: HTMLElement, track: HTMLElement) {
  if (!("IntersectionObserver" in window)) return;
  const desktop = window.matchMedia(
    "(width >= 80rem) and (hover: hover) and (pointer: fine)",
  );
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let ready = false;
  let visible = false;
  let disposed = false;
  const update = () =>
    section.toggleAttribute(
      "data-light-running",
      ready &&
        visible &&
        desktop.matches &&
        !reduced.matches &&
        !document.hidden,
    );
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  observer.observe(track);
  desktop.addEventListener("change", update);
  reduced.addEventListener("change", update);
  document.addEventListener("visibilitychange", update);
  return {
    start() {
      if (disposed || ready) return;
      ready = true;
      section.setAttribute("data-light-ready", "");
      update();
    },
    cleanup() {
      disposed = true;
      observer.disconnect();
      desktop.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      section.removeAttribute("data-light-ready");
      section.removeAttribute("data-light-running");
    },
  };
}
