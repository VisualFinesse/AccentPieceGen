import { describe, expect, it } from "vitest";
import { generateAccent } from "../src/generateAccent.js";

describe("relationship hints", () => {
  it("includes role and relationship hints for every element", () => {
    const result = generateAccent({
      seed: 44,
      canvas: { width: 600, height: 400 },
      strategy: "connector",
      shapePool: ["line", "circle"],
      shapeConstraints: { minSize: 10, maxSize: 20, maxElements: 5 },
      styleConstraints: {
        palette: ["#00f"],
        opacity: { min: 0.1, max: 0.3 },
      },
    });

    expect(result.metadata.elements.length).toBeGreaterThan(0);
    for (const [i, element] of result.metadata.elements.entries()) {
      expect(element.role).toBeDefined();
      expect(element.relationshipHints.sequenceIndex).toBe(i);
      expect(element.relationshipHints.groupId).toBe("connector");
    }
  });
});
