import type { StrategyGenerator } from "./types.js";
import { buildElement, elementCount } from "./common.js";

export const generateCluster: StrategyGenerator = ({ config, rng, strategy }) => {
  const cx = config.canvas.width * 0.5;
  const cy = config.canvas.height * 0.5;
  const count = elementCount(config);
  const radius = Math.min(config.canvas.width, config.canvas.height) * 0.18;
  const result = [];
  for (let i = 0; i < count; i += 1) {
    const angle = (Math.PI * 2 * i) / count;
    const jitter = rng.next() * radius * 0.25;
    result.push(
      buildElement(
        config,
        rng,
        strategy,
        `cluster-${i}`,
        cx + Math.cos(angle) * (radius + jitter),
        cy + Math.sin(angle) * (radius + jitter),
        "support",
      ),
    );
  }
  return result;
};
