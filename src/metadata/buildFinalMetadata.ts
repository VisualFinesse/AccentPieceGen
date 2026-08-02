import type { AccentMetadata, AccentMetrics, AccentResult } from "../types.js";

export function buildFinalMetadata(
  base: AccentMetadata,
  metrics: AccentMetrics,
  vocabularyValid: boolean,
): AccentResult["metadata"] {
  return {
    ...base,
    metrics,
    compliance: {
      subordinate:
        metrics.maxOpacity <= 0.55 &&
        metrics.combinedFootprintRatio <= 0.35 &&
        metrics.perElementFootprint.every((item) => item.ratio <= 0.18),
      strategyValid: true,
      vocabularyValid,
    },
  };
}
