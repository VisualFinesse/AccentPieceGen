import type { AccentElement } from "../types.js";

export function enforceOpacity(elements: AccentElement[]): AccentElement[] {
  return elements.map((element) => ({
    ...element,
    style: {
      ...element.style,
      opacity: Math.min(0.55, element.style.opacity),
    },
  }));
}
