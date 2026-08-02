import type { AccentConfig, AccentElement, AccentMetrics } from "../types.js";

export function applyVocabulary(
  config: AccentConfig,
  elements: AccentElement[],
  metrics: AccentMetrics,
): { elements: AccentElement[]; metrics: AccentMetrics } {
  const vocabulary = config.vocabulary;
  if (!vocabulary) {
    return { elements, metrics };
  }

  const nextElements = elements.map((element) => {
    if (!vocabulary.colorTokens || vocabulary.colorTokens.length === 0) {
      return element;
    }
    const color = vocabulary.colorTokens[0];
    return {
      ...element,
      style: {
        ...element.style,
        fill: color,
        stroke: color,
      },
    };
  });

  return {
    elements: nextElements,
    metrics: {
      ...metrics,
      vocabularyRefs: {
        colorTokens: vocabulary.colorTokens ?? [],
        edgeTreatment: vocabulary.edgeTreatment,
        shapeLanguage: vocabulary.shapeLanguage ?? [],
        rhythmDensity: vocabulary.rhythmDensity ? JSON.stringify(vocabulary.rhythmDensity) : undefined,
      },
    },
  };
}
