import { generate } from "foster-ts-shapes";
import type { GeneratorInput } from "foster-ts-shapes";
import type { AccentConfig, AccentResult } from "./types.js";
import { createRng, seedToU32 } from "./rng.js";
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
import { toFosterShape } from "./svg/toFosterShape.js";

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

  // All shape geometry is delegated to foster-ts-shapes. This package never
  // emits shape markup itself.
  const input: GeneratorInput = {
    seed: typeof config.seed === "number" ? config.seed : seedToU32(config.seed),
    canvas: config.canvas,
    ...(config.idPrefix !== undefined ? { idPrefix: config.idPrefix } : {}),
    shapes: elements.map(toFosterShape),
  };
  const { svg } = generate(input);

  return {
    svg,
    metadata,
  };
}
