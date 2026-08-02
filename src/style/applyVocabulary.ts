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

  const tokens = vocabulary.colorTokens;

  // Vocabulary colour tokens constrain the palette rather than replacing it
  // with a single colour: each element is assigned a token deterministically by
  // its position, so a multi-token vocabulary produces a varied composition.
  const nextElements = elements.map((element, index) => {
    if (!tokens || tokens.length === 0) {
      return element;
    }
    const color = tokens[index % tokens.length];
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
