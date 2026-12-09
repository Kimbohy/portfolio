import type { Mode } from "@/context/PortfolioMode";

/** The bare URL uses the destination's own default theme. */
export function portfolioHref(
  path: string,
  mode: Mode,
  defaultMode: Mode = "dev",
) {
  return mode === defaultMode ? path : `${path}?mode=${mode}`;
}

export function sectionHash(section: string, mode: Mode) {
  return `#${section}${mode === "ml" ? "-ml" : ""}`;
}
