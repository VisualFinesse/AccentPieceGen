# foster-accents

> Deterministic accent piece generation - supporting elements that make a design pop without stealing the show.

Part of the Foster Creative Engine. Depends on [foster-ts-shapes](https://github.com/VisualFinesse/ShapeGenerator).

---

## What It Does

Accent pieces are the supporting cast of graphic design. They do not draw primary focus;
they reinforce hierarchy and flow.

`foster-accents` generates these elements deterministically from a seed.

---

## Accent Strategies

| Strategy | Description |
|---|---|
| `cluster` | Tight groups of related shapes. |
| `scatter` | Individual accents distributed across a region. |
| `connector` | Accents that bridge two design elements. |
| `bleed` | Larger low-opacity shapes that unify regions. |
| `echo` | Simplified motif repetition from primary forms. |

---

## API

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

`result.metadata` includes per-element role and relationship hints plus compliance metrics:

- `maxOpacity`
- `perElementFootprint`
- `combinedFootprintRatio`
- `vocabularyRefs`

---

## Determinism and Compliance

- Same config input produces identical SVG and metadata.
- Opacity is bounded by `0.55`.
- Per-element footprint is bounded by `0.18`.
- Combined footprint is bounded by `0.35`.

---

## License

MIT (c) 2026 VisualFinesse
