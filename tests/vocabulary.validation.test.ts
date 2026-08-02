import { describe, expect, it } from "vitest";
import { generateAccent } from "../src/generateAccent.js";
import { AccentConfigError } from "../src/errors.js";

describe("vocabulary validation", () => {
  it("applies inherited vocabulary refs", () => {
    const result = generateAccent({
      seed: 2,
      canvas: { width: 800, height: 600 },
      strategy: "echo",
      shapePool: ["circle", "triangle"],
      shapeConstraints: { minSize: 10, maxSize: 24, maxElements: 6 },
      styleConstraints: {
        palette: ["#123456", "#654321"],
        opacity: { min: 0.2, max: 0.5 },
      },
      vocabulary: {
        colorTokens: ["#ABCDEF"],
        edgeTreatment: "soft",
        shapeLanguage: ["rounded"],
      },
    });

    expect(result.metadata.metrics.vocabularyRefs.colorTokens).toEqual(["#ABCDEF"]);
    expect(result.metadata.metrics.vocabularyRefs.edgeTreatment).toBe("soft");
  });

  it("rejects unknown vocabulary keys", () => {
    expect(() =>
      generateAccent({
        seed: 1,
        canvas: { width: 100, height: 100 },
        strategy: "cluster",
        shapePool: ["circle"],
        shapeConstraints: { minSize: 10, maxSize: 20 },
        styleConstraints: {
          palette: ["#000"],
          opacity: { min: 0.1, max: 0.2 },
        },
        vocabulary: { unknown: "x" } as unknown as never,
      }),
    ).toThrowError(AccentConfigError);
  });
});
