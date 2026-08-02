import type { StrategyGenerator } from "./types.js";
import { buildElement, elementCount } from "./common.js";

export const generateConnector: StrategyGenerator = ({ config, rng, strategy }) => {
  const count = elementCount(config);
  const result = [];
  for (let i = 0; i < count; i += 1) {
    const t = i / Math.max(1, count - 1);
    const x = config.canvas.width * (0.15 + 0.7 * t);
    const y = config.canvas.height * (0.2 + 0.6 * t + (rng.next() - 0.5) * 0.1);
    result.push(buildElement(config, rng, strategy, `connector-${i}`, x, y, "bridge"));
  }
  return result;
};
