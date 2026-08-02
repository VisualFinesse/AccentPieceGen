export type AccentStrategy = "cluster" | "scatter" | "connector" | "bleed" | "echo";

export type ShapeKind = "circle" | "triangle" | "line" | "rect";

export interface Canvas {
  width: number;
  height: number;
}

export interface ShapeConstraints {
  minSize: number;
  maxSize: number;
  maxElements?: number;
}

export interface StyleConstraints {
  palette: string[];
  opacity: { min: number; max: number };
  strokeWidth?: { min: number; max: number };
  fillMode?: "fill" | "stroke" | "mixed";
}

export interface DesignVocabulary {
  colorTokens?: string[];
  edgeTreatment?: "hard" | "soft" | "mixed";
  shapeLanguage?: string[];
  rhythmDensity?: { spacing: "tight" | "balanced" | "open"; repetition: number };
}

export interface AccentConfig {
  seed: number | string;
  canvas: Canvas;
  strategy: AccentStrategy;
  shapePool: ShapeKind[];
  shapeConstraints: ShapeConstraints;
  styleConstraints: StyleConstraints;
  vocabulary?: DesignVocabulary;
}

export interface AccentElement {
  id: string;
  strategy: AccentStrategy;
  role: "support" | "bridge" | "echo" | "texture";
  shape: ShapeKind;
  transform: { x: number; y: number; rotation: number; scale: number };
  bbox: { x: number; y: number; width: number; height: number };
  style: { fill?: string; stroke?: string; opacity: number; strokeWidth?: number };
  relationshipHints: {
    anchorId?: string;
    linkedTo?: string[];
    sequenceIndex?: number;
    groupId?: string;
  };
}

export interface AccentMetrics {
  maxOpacity: number;
  perElementFootprint: Array<{ elementId: string; ratio: number }>;
  combinedFootprintRatio: number;
  vocabularyRefs: {
    colorTokens: string[];
    edgeTreatment?: string;
    shapeLanguage: string[];
    rhythmDensity?: string;
  };
}

export interface AccentMetadata {
  seed: string;
  strategy: AccentStrategy;
  elements: AccentElement[];
  metrics: AccentMetrics;
  compliance: {
    subordinate: boolean;
    strategyValid: boolean;
    vocabularyValid: boolean;
  };
}

export interface AccentResult {
  svg: string;
  metadata: AccentMetadata;
}
