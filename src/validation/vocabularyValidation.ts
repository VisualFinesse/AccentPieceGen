import type { AccentConfig } from "../types.js";
import { AccentConfigError } from "../errors.js";

const VALID_KEYS = new Set(["colorTokens", "edgeTreatment", "shapeLanguage", "rhythmDensity"]);

export function validateVocabulary(config: AccentConfig): void {
  if (!config.vocabulary) {
    return;
  }
  for (const key of Object.keys(config.vocabulary)) {
    if (!VALID_KEYS.has(key)) {
      throw new AccentConfigError(`Unknown vocabulary key: ${key}`);
    }
  }
}
