export function preferredScrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
}

export function scrollToSection(id: string) {
  let decoded = id;
  try {
    decoded = decodeURIComponent(id);
  } catch {
    /* Keep malformed external hashes harmless. */
  }
  document
    .getElementById(decoded)
    ?.scrollIntoView({ behavior: preferredScrollBehavior(), block: "start" });
}
