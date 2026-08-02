import { describe, expect, it } from "vitest";
import { generateAccent } from "../src/generateAccent.js";
import { AccentConfigError } from "../src/errors.js";

describe("compliance errors", () => {
  it("throws for invalid opacity config", () => {
    expect(() =>
      generateAccent({
        seed: 7,
        canvas: { width: 1000, height: 1000 },
        strategy: "scatter",
        shapePool: ["circle"],
        shapeConstraints: { minSize: 10, maxSize: 24, maxElements: 5 },
        styleConstraints: {
          palette: ["#00ff00"],
          opacity: { min: 0.4, max: 0.9 },
        },
      }),
    ).toThrowError(AccentConfigError);
  });
});
