import type { StrategyGenerator } from "./types.js";
import { buildElement, elementCount } from "./common.js";

/**
 * Cluster: tightly grouped shapes anchored to a focal point.
 *
 * Both the angle and the radius are sampled independently. The radius uses a
 * squared distribution (r = R * u²) so density falls off away from the anchor —
 * shapes concentrate at the focal point and thin out toward the edge.
 *
 * A previous implementation stepped the angle evenly (2πi/count) at a fixed
 * radius, which placed every shape on the circumference of a circle and left
 * the focal point empty — a ring, not a cluster.
 */
export const generateCluster: StrategyGenerator = ({ config, rng, strategy }) => {
  const cx = config.canvas.width * 0.5;
  const cy = config.canvas.height * 0.5;
  const count = elementCount(config);
  const maxRadius = Math.min(config.canvas.width, config.canvas.height) * 0.18;
  const result = [];

  for (let i = 0; i < count; i += 1) {
    const angle = rng.next() * Math.PI * 2;
    const falloff = rng.next();
    const radius = maxRadius * falloff * falloff;
    result.push(
      buildElement(
        config,
        rng,
        strategy,
        `cluster-${i}`,
        cx + Math.cos(angle) * radius,
        cy + Math.sin(angle) * radius,
        "support",
      ),
    );
  }

  return result;
};
