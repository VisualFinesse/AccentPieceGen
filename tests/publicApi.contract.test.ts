import { describe, expect, it } from "vitest";
import { generateAccent } from "../src/generateAccent.js";

describe("public API contract", () => {
  it("returns svg and structured metadata", () => {
    const result = generateAccent({
      seed: 1,
      canvas: { width: 500, height: 500 },
      strategy: "cluster",
      shapePool: ["circle", "triangle"],
      shapeConstraints: { minSize: 8, maxSize: 20, maxElements: 6 },
      styleConstraints: {
        palette: ["#ff0000"],
        opacity: { min: 0.2, max: 0.5 },
      },
    });

    expect(typeof result.svg).toBe("string");
    expect(result.metadata.strategy).toBe("cluster");
    expect(Array.isArray(result.metadata.elements)).toBe(true);
    expect(typeof result.metadata.metrics.maxOpacity).toBe("number");
  });
});
