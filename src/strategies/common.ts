import type { AccentConfig, AccentElement } from "../types.js";
import type { Rng } from "../rng.js";

export function buildElement(
  config: AccentConfig,
  rng: Rng,
  strategy: AccentElement["strategy"],
  id: string,
  x: number,
  y: number,
  role: AccentElement["role"],
): AccentElement {
  const sizeRange = config.shapeConstraints.maxSize - config.shapeConstraints.minSize;
  const size = config.shapeConstraints.minSize + sizeRange * rng.next();
  const shape = config.shapePool[rng.nextInt(config.shapePool.length)];
  const opacityRange = config.styleConstraints.opacity.max - config.styleConstraints.opacity.min;
  const rawOpacity = config.styleConstraints.opacity.min + opacityRange * rng.next();
  const fill = config.styleConstraints.palette[rng.nextInt(config.styleConstraints.palette.length)];

  return {
    id,
    strategy,
    role,
    shape,
    transform: {
      x,
      y,
      rotation: Math.round(rng.next() * 360),
      scale: 0.75 + rng.next() * 0.75,
    },
    bbox: {
      x: x - size / 2,
      y: y - size / 2,
      width: size,
      height: size,
    },
    style: {
      fill,
      stroke: config.styleConstraints.fillMode === "fill" ? "none" : fill,
      opacity: rawOpacity,
      strokeWidth: config.styleConstraints.strokeWidth
        ? config.styleConstraints.strokeWidth.min +
          (config.styleConstraints.strokeWidth.max - config.styleConstraints.strokeWidth.min) * rng.next()
        : 1,
    },
    relationshipHints: {},
  };
}

export function elementCount(config: AccentConfig): number {
  return Math.max(1, Math.min(config.shapeConstraints.maxElements ?? 8, 24));
}
