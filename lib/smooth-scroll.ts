import type Lenis from "lenis";

const MOBILE_HEADER_OFFSET = -56;

let lenisInstance: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

export function setSmoothScrollLocked(locked: boolean) {
  if (!lenisInstance) return;
  if (locked) lenisInstance.stop();
  else lenisInstance.start();
}

export function scrollToSection(id: string) {
  const element = document.getElementById(id);
  if (!element) return;

  if (!lenisInstance) {
    element.scrollIntoView({ behavior: "smooth" });
    return;
  }

  const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
  lenisInstance.scrollTo(element, {
    offset: isDesktop ? 0 : MOBILE_HEADER_OFFSET,
  });
}
