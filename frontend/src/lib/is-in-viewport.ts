// Entrances prepared after hydration must never hide content that has already
// been painted on screen.
export function isInViewport(element: Element): boolean {
  const { top, bottom } = element.getBoundingClientRect();
  return top < window.innerHeight && bottom > 0;
}
