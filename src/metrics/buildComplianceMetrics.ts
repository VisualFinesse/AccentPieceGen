import type { AccentElement, AccentMetrics, Canvas } from "../types.js";
import { footprintRatio, aggregateFootprints } from "./footprint.js";

export function buildComplianceMetrics(canvas: Canvas, elements: AccentElement[]): AccentMetrics {
  const perElementFootprint = elements.map((element) => ({
    elementId: element.id,
    ratio: footprintRatio(canvas, element.bbox.width, element.bbox.height),
  }));

  const maxOpacity = elements.reduce((max, element) => Math.max(max, element.style.opacity), 0);

  return {
    maxOpacity,
    perElementFootprint,
    combinedFootprintRatio: aggregateFootprints(perElementFootprint),
    vocabularyRefs: {
      colorTokens: [],
      shapeLanguage: [],
    },
  };
}
