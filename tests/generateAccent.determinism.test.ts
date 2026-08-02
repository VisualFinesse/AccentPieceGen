import { describe, expect, it } from "vitest";
import { generateAccent } from "../src/generateAccent.js";
import type { AccentConfig } from "../src/types.js";

function baseConfig(strategy: AccentConfig["strategy"]): AccentConfig {
  return {
    seed: 42,
    canvas: { width: 1200, height: 800 },
    strategy,
    shapePool: ["circle", "triangle", "line", "rect"],
    shapeConstraints: { minSize: 8, maxSize: 24, maxElements: 8 },
    styleConstraints: {
      palette: ["#111111", "#222222", "#333333"],
      opacity: { min: 0.12, max: 0.45 },
      fillMode: "mixed",
      strokeWidth: { min: 1, max: 3 },
    },
  };
}

describe("generateAccent determinism", () => {
  it.each(["cluster", "scatter", "connector", "bleed", "echo"] as const)(
    "is deterministic for %s",
    (strategy) => {
      const config = baseConfig(strategy);
      const first = generateAccent(config);
      const second = generateAccent(config);
      expect(first.svg).toBe(second.svg);
      expect(first.metadata).toEqual(second.metadata);
    },
  );
});
