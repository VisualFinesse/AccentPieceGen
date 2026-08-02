import type { AccentConfig, AccentElement, AccentMetadata } from "../types.js";

export function buildBaseMetadata(config: AccentConfig, elements: AccentElement[]): AccentMetadata {
  return {
    seed: String(config.seed),
    strategy: config.strategy,
    elements,
    metrics: {
      maxOpacity: 0,
      perElementFootprint: [],
      combinedFootprintRatio: 0,
      vocabularyRefs: {
        colorTokens: [],
        shapeLanguage: [],
      },
    },
    compliance: {
      subordinate: true,
      strategyValid: true,
      vocabularyValid: true,
    },
  };
}
