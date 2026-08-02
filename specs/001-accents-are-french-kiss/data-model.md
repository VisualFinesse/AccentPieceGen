# Data Model

## Entity: AccentConfig

Fields:
- `seed: number | string`
- `canvas: { width: number; height: number }`
- `strategy: "cluster" | "scatter" | "connector" | "bleed" | "echo"`
- `shapePool: ShapeKind[]`
- `shapeConstraints: { minSize: number; maxSize: number; maxElements?: number }`
- `styleConstraints: {
    palette: string[];
    opacity: { min: number; max: number };
    strokeWidth?: { min: number; max: number };
    fillMode?: "fill" | "stroke" | "mixed";
  }`
- `vocabulary?: DesignVocabulary`

Validation rules:
- `canvas.width` and `canvas.height` MUST be `> 0`.
- `strategy` MUST be one of five supported values.
- `shapePool` MUST be non-empty.
- `styleConstraints.opacity.max` MUST be `<= 0.55` unless exception override is explicitly enabled.
- `shapeConstraints.minSize <= shapeConstraints.maxSize`.

## Entity: DesignVocabulary

Fields:
- `colorTokens: string[]`
- `edgeTreatment: "hard" | "soft" | "mixed"`
- `shapeLanguage: string[]`
- `rhythmDensity: { spacing: "tight" | "balanced" | "open"; repetition: number }`

Validation rules:
- Unknown keys are rejected.
- Empty token collections are allowed only when no inheritance is intended.

## Entity: AccentElement

Fields:
- `id: string`
- `strategy: AccentConfig["strategy"]`
- `role: "support" | "bridge" | "echo" | "texture"`
- `shape: ShapeKind`
- `transform: { x: number; y: number; rotation: number; scale: number }`
- `bbox: { x: number; y: number; width: number; height: number }`
- `style: { fill?: string; stroke?: string; opacity: number; strokeWidth?: number }`
- `relationshipHints: {
    anchorId?: string;
    linkedTo?: string[];
    sequenceIndex?: number;
    groupId?: string;
  }`

Validation rules:
- `style.opacity <= 0.55` unless approved override.
- `bbox` MUST remain within supported canvas coordinate model.

## Entity: AccentMetadata

Fields:
- `seed: string`
- `strategy: AccentConfig["strategy"]`
- `elements: AccentElement[]`
- `metrics: {
    maxOpacity: number;
    perElementFootprint: Array<{ elementId: string; ratio: number }>;
    combinedFootprintRatio: number;
    vocabularyRefs: {
      colorTokens: string[];
      edgeTreatment?: string;
      shapeLanguage: string[];
      rhythmDensity?: string;
    };
  }`
- `compliance: {
    subordinate: boolean;
    strategyValid: boolean;
    vocabularyValid: boolean;
  }`

Validation rules:
- `metrics.maxOpacity <= 0.55`.
- each `perElementFootprint.ratio <= 0.18`.
- `combinedFootprintRatio <= 0.35`.
- compliance flags MUST reflect actual measured outcomes.

## Entity: AccentResult

Fields:
- `svg: string`
- `metadata: AccentMetadata`

Relationship summary:
- One `AccentConfig` produces one `AccentResult`.
- `AccentResult.metadata.elements` contains many `AccentElement` records.
- `AccentMetadata.metrics` aggregates measurements over `AccentElement` values.

State transitions:
1. `Configured` -> 2. `Validated` -> 3. `Generated` -> 4. `Measured` -> 5. `Returned`
- Any validation failure transitions to `Rejected` with explicit error details.
