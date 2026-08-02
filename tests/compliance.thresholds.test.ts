import { describe, expect, it } from "vitest";
import { generateAccent } from "../src/generateAccent.js";

describe("compliance thresholds", () => {
  it("keeps opacity at or below 0.55", () => {
    const result = generateAccent({
      seed: 7,
      canvas: { width: 1000, height: 1000 },
      strategy: "scatter",
      shapePool: ["circle"],
      shapeConstraints: { minSize: 10, maxSize: 24, maxElements: 5 },
      styleConstraints: {
        palette: ["#00ff00"],
        opacity: { min: 0.4, max: 0.55 },
      },
    });

    expect(result.metadata.metrics.maxOpacity).toBeLessThanOrEqual(0.55);
    for (const item of result.metadata.metrics.perElementFootprint) {
      expect(item.ratio).toBeLessThanOrEqual(0.18);
    }
    expect(result.metadata.metrics.combinedFootprintRatio).toBeLessThanOrEqual(0.35);
  });
});
