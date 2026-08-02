import type { StrategyGenerator } from "./types.js";
import { buildElement, elementCount } from "./common.js";

export const generateScatter: StrategyGenerator = ({ config, rng, strategy }) => {
  const count = elementCount(config);
  const result = [];
  for (let i = 0; i < count; i += 1) {
    result.push(
      buildElement(
        config,
        rng,
        strategy,
        `scatter-${i}`,
        rng.next() * config.canvas.width,
        rng.next() * config.canvas.height,
        "texture",
      ),
    );
  }
  return result;
};
