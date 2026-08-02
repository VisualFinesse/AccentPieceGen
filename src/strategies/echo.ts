import type { StrategyGenerator } from "./types.js";
import { buildElement, elementCount } from "./common.js";

export const generateEcho: StrategyGenerator = ({ config, rng, strategy }) => {
  const count = elementCount(config);
  const cx = config.canvas.width * 0.5;
  const cy = config.canvas.height * 0.5;
  const result = [];
  for (let i = 0; i < count; i += 1) {
    const ring = 1 + i / count;
    const angle = rng.next() * Math.PI * 2;
    const radius = ring * Math.min(config.canvas.width, config.canvas.height) * 0.12;
    result.push(
      buildElement(
        config,
        rng,
        strategy,
        `echo-${i}`,
        cx + Math.cos(angle) * radius,
        cy + Math.sin(angle) * radius,
        "echo",
      ),
    );
  }
  return result;
};
