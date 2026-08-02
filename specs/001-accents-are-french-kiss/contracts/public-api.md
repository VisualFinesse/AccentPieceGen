# Public API Contract

## Module

- Package: `foster-accents`
- Runtime: ESM
- Language target: TypeScript strict

## Exported Types

```ts
export type AccentStrategy =
  | "cluster"
  | "scatter"
  | "connector"
  | "bleed"
  | "echo";

export interface AccentConfig {
  seed: number | string;
  canvas: { width: number; height: number };
  strategy: AccentStrategy;
  shapePool: string[];
  shapeConstraints: {
    minSize: number;
    maxSize: number;
    maxElements?: number;
  };
  styleConstraints: {
    palette: string[];
    opacity: { min: number; max: number };
    strokeWidth?: { min: number; max: number };
    fillMode?: "fill" | "stroke" | "mixed";
  };
  vocabulary?: {
    colorTokens?: string[];
    edgeTreatment?: "hard" | "soft" | "mixed";
    shapeLanguage?: string[];
    rhythmDensity?: { spacing: "tight" | "balanced" | "open"; repetition: number };
  };
}

export interface AccentResult {
  svg: string;
  metadata: {
    seed: string;
    strategy: AccentStrategy;
    elements: Array<{
      id: string;
      strategy: AccentStrategy;
      role: "support" | "bridge" | "echo" | "texture";
      relationshipHints: {
        anchorId?: string;
        linkedTo?: string[];
        sequenceIndex?: number;
        groupId?: string;
      };
      style: {
        opacity: number;
        fill?: string;
        stroke?: string;
        strokeWidth?: number;
      };
      bbox: { x: number; y: number; width: number; height: number };
    }>;
    metrics: {
      maxOpacity: number;
      perElementFootprint: Array<{ elementId: string; ratio: number }>;
      combinedFootprintRatio: number;
      vocabularyRefs: {
        colorTokens: string[];
        edgeTreatment?: string;
        shapeLanguage: string[];
        rhythmDensity?: string;
      };
    };
  };
}

export declare function generateAccent(config: AccentConfig): AccentResult;
```

## Behavioral Guarantees

- Determinism: identical `AccentConfig` input yields byte-equivalent `svg` and equivalent
  metadata ordering.
- Strategy strictness: exactly one strategy per call; unsupported values reject immediately.
- Subordination compliance:
  - `metadata.metrics.maxOpacity <= 0.55`
  - every element footprint ratio `<= 0.18`
  - combined footprint ratio `<= 0.35`
- Coherence compliance: when `vocabulary` is provided, applied style references are reflected
  in `metrics.vocabularyRefs`; undeclared vocabulary keys reject with validation error.

## Errors

`generateAccent` throws `AccentConfigError` for invalid input and `AccentComplianceError`
for generation outcomes that violate non-overridable constitution limits.

## Compatibility

- No additional runtime dependencies beyond `foster-ts-shapes`.
- Public contract changes require semver and constitution review.
