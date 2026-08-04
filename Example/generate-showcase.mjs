import { writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { generateAccent } from "../dist/index.js";

const outDir = resolve(process.cwd(), "Example", "output");
mkdirSync(outDir, { recursive: true });

const base = {
  seed: 4242,
  canvas: { width: 1200, height: 800 },
  // Exercises the full shape vocabulary now that rendering goes through
  // foster-ts-shapes — blob, oval, octagon and polygon were unavailable while
  // this package hand-rolled its own SVG.
  shapePool: ["circle", "triangle", "line", "rect", "blob", "oval", "octagon", "polygon"],
  shapeConstraints: { minSize: 10, maxSize: 36, maxElements: 10 },
  styleConstraints: {
    palette: ["#0B132B", "#1C2541", "#3A506B", "#5BC0BE"],
    opacity: { min: 0.12, max: 0.42 },
    fillMode: "mixed",
    strokeWidth: { min: 1, max: 3 },
  },
  vocabulary: {
    // Multiple tokens are now distributed across elements; previously only the
    // first was ever used, collapsing any vocabulary to one flat colour.
    colorTokens: ["#5BC0BE", "#3A506B", "#9AD5D3"],
    edgeTreatment: "soft",
    shapeLanguage: ["rounded", "geometric"],
    rhythmDensity: { spacing: "balanced", repetition: 3 },
  },
};

const strategies = ["cluster", "scatter", "connector", "bleed", "echo"];

for (const strategy of strategies) {
  const result = generateAccent({ ...base, strategy, seed: `${base.seed}:${strategy}` });
  writeFileSync(resolve(outDir, `${strategy}.svg`), result.svg, "utf8");
  writeFileSync(resolve(outDir, `${strategy}.metadata.json`), JSON.stringify(result.metadata, null, 2), "utf8");
}

console.log(`Generated ${strategies.length} strategy examples in ${outDir}`);
