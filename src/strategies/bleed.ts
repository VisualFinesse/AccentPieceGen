import type { StrategyGenerator } from "./types.js";
import { buildElement, elementCount } from "./common.js";

export const generateBleed: StrategyGenerator = ({ config, rng, strategy }) => {
  const count = Math.max(1, Math.min(5, elementCount(config) / 2));
  const result = [];
  for (let i = 0; i < count; i += 1) {
    const edge = i % 4;
    const x = edge === 0 ? 0 : edge === 1 ? config.canvas.width : rng.next() * config.canvas.width;
    const y = edge === 2 ? 0 : edge === 3 ? config.canvas.height : rng.next() * config.canvas.height;
    result.push(buildElement(config, rng, strategy, `bleed-${i}`, x, y, "support"));
  }
  return result;
};
