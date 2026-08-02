# Quickstart

## Install

```bash
npm install foster-accents
```

## Use

```ts
import { generateAccent } from "foster-accents";

const result = generateAccent({
  seed: 42,
  canvas: { width: 1200, height: 800 },
  strategy: "connector",
  shapePool: ["circle", "triangle", "line"],
  shapeConstraints: {
    minSize: 8,
    maxSize: 64,
    maxElements: 20,
  },
  styleConstraints: {
    palette: ["#FF6B6B", "#4ECDC4", "#1A535C"],
    opacity: { min: 0.12, max: 0.45 },
    fillMode: "mixed",
  },
  vocabulary: {
    colorTokens: ["#A8DADC"],
    edgeTreatment: "soft",
    shapeLanguage: ["rounded", "organic"],
    rhythmDensity: { spacing: "balanced", repetition: 3 },
  },
});

console.log(result.svg);
console.log(result.metadata.metrics);
```

## Compliance Assertions

- `result.metadata.metrics.maxOpacity <= 0.55`
- every footprint in `perElementFootprint` is `<= 0.18`
- `combinedFootprintRatio <= 0.35`
- `vocabularyRefs` mirrors provided vocabulary fields

## Determinism Check

Call `generateAccent` twice with the same config and assert:

- exact string equality for `svg`
- deep equality for `metadata`
