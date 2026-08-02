import type { AccentConfig } from "../types.js";
import { AccentConfigError } from "../errors.js";

const VALID_STRATEGIES = new Set(["cluster", "scatter", "connector", "bleed", "echo"]);
const VALID_VOCAB_KEYS = new Set(["colorTokens", "edgeTreatment", "shapeLanguage", "rhythmDensity"]);

export function validateAccentConfig(config: AccentConfig): void {
  if (!(config.canvas.width > 0 && config.canvas.height > 0)) {
    throw new AccentConfigError("Canvas dimensions must be greater than zero.");
  }
  if (!VALID_STRATEGIES.has(config.strategy)) {
    throw new AccentConfigError("Unsupported accent strategy.");
  }
  if (config.shapePool.length === 0) {
    throw new AccentConfigError("shapePool must not be empty.");
  }
  if (config.shapeConstraints.minSize > config.shapeConstraints.maxSize) {
    throw new AccentConfigError("shapeConstraints.minSize must be <= maxSize.");
  }
  if (config.styleConstraints.opacity.max > 0.55) {
    throw new AccentConfigError("Opacity max cannot exceed 0.55.");
  }
  if (config.vocabulary) {
    for (const key of Object.keys(config.vocabulary)) {
      if (!VALID_VOCAB_KEYS.has(key)) {
        throw new AccentConfigError(`Unknown vocabulary key: ${key}`);
      }
    }
  }
}
