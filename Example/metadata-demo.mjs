import { generateAccent } from "../dist/index.js";

const result = generateAccent({
  seed: "animator-demo",
  canvas: { width: 1000, height: 600 },
  strategy: "connector",
  shapePool: ["line", "circle", "triangle"],
  shapeConstraints: { minSize: 10, maxSize: 28, maxElements: 8 },
  styleConstraints: {
    palette: ["#101820", "#F2AA4C", "#F4D35E"],
    opacity: { min: 0.18, max: 0.44 },
    fillMode: "mixed",
    strokeWidth: { min: 1, max: 2 },
  },
  vocabulary: {
    colorTokens: ["#F2AA4C"],
    edgeTreatment: "hard",
    shapeLanguage: ["angular", "minimal"],
    rhythmDensity: { spacing: "tight", repetition: 4 },
  },
});

console.log("SVG length:", result.svg.length);
console.log("Element count:", result.metadata.elements.length);
console.log("Relationship hints preview:");
console.log(result.metadata.elements.slice(0, 3).map((e) => ({
  id: e.id,
  role: e.role,
  relationshipHints: e.relationshipHints,
})));
