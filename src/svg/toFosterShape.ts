import type { Shape } from "foster-ts-shapes";
import type { AccentElement } from "../types.js";

/**
 * Convert an AccentElement to the foster-ts-shapes Shape discriminated union.
 *
 * All shape geometry is delegated to foster-ts-shapes — this module never
 * emits SVG or computes points itself. `scale` from the element transform is
 * folded into the shape's size, since the shape engine positions and sizes
 * shapes directly rather than via a transform stack.
 *
 * `line` has no shape-engine equivalent and is rendered as a thin rectangle,
 * keeping every accent on the same rendering path.
 */
export function toFosterShape(element: AccentElement, index: number): Shape {
  const { x, y, rotation, scale } = element.transform;
  const size = element.bbox.width * scale;

  const base = {
    x,
    y,
    rotation,
    fill: element.style.fill,
    stroke: element.style.stroke,
    strokeWidth: element.style.strokeWidth,
    opacity: element.style.opacity,
    extraAttrs: {
      "data-accent-id": element.id,
      "data-strategy": element.strategy,
      "data-role": element.role,
      "data-shape": element.shape,
      "data-index": String(index),
    },
  };

  switch (element.shape) {
    case "circle":
      return { ...base, type: "circle", size };
    case "square":
    case "rect":
      return { ...base, type: "square", size };
    case "rectangle":
      return { ...base, type: "rectangle", width: size, height: element.bbox.height * scale };
    case "triangle":
      return { ...base, type: "triangle", size };
    case "octagon":
      return { ...base, type: "octagon", size };
    case "polygon":
      return { ...base, type: "polygon", sides: 6, size };
    case "blob":
      return { ...base, type: "blob", size };
    case "oval":
      return { ...base, type: "oval", width: size, height: Math.max(1, size * 0.6) };
    case "trapezoid":
      return {
        ...base,
        type: "trapezoid",
        topWidth: Math.max(1, size * 0.65),
        bottomWidth: size,
        height: size,
      };
    case "line":
      // A line is a degenerate rectangle: full length, stroke-width thickness.
      return {
        ...base,
        type: "rectangle",
        width: size,
        height: Math.max(1, element.style.strokeWidth ?? 1),
        fill: element.style.stroke ?? element.style.fill,
      };
  }
}
