import type { AccentConfig, AccentResult } from "./types.js";
import { createRng } from "./rng.js";
import { normalizeConfig } from "./config/normalizeConfig.js";
import { validateAccentConfig } from "./validation/configValidation.js";
import { validateVocabulary } from "./validation/vocabularyValidation.js";
import { dispatchStrategy } from "./strategies/dispatch.js";
import { addRelationshipHints } from "./metadata/relationshipHints.js";
import { enforceOpacity } from "./style/enforceOpacity.js";
import { buildBaseMetadata } from "./metadata/buildBaseMetadata.js";
import { buildComplianceMetrics } from "./metrics/buildComplianceMetrics.js";
import { validateComplianceMetrics } from "./validation/complianceValidation.js";
import { buildFinalMetadata } from "./metadata/buildFinalMetadata.js";
import { applyVocabulary } from "./style/applyVocabulary.js";
import { serializeShape } from "./svg/serializeShape.js";

export function generateAccent(config: AccentConfig): AccentResult {
  validateAccentConfig(config);
  validateVocabulary(config);

  const normalized = normalizeConfig(config);
  const rng = createRng(`${config.seed}:${normalized}`);

  const strategyGenerator = dispatchStrategy(config.strategy);
  let elements = strategyGenerator({ config, rng, strategy: config.strategy });
  elements = enforceOpacity(elements);
  elements = addRelationshipHints(elements);

  const base = buildBaseMetadata(config, elements);
  let metrics = buildComplianceMetrics(config.canvas, elements);
  const vocabApplied = applyVocabulary(config, elements, metrics);
  elements = vocabApplied.elements;
  metrics = vocabApplied.metrics;

  // recalculate metrics to include any style updates after vocabulary application
  metrics = {
    ...buildComplianceMetrics(config.canvas, elements),
    vocabularyRefs: metrics.vocabularyRefs,
  };

  validateComplianceMetrics(metrics);
  const metadata = buildFinalMetadata({ ...base, elements }, metrics, true);

  const content = elements.map(serializeShape).join("\n");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${config.canvas.width}" height="${config.canvas.height}" viewBox="0 0 ${config.canvas.width} ${config.canvas.height}">\n${content}\n</svg>`;

  return {
    svg,
    metadata,
  };
}
