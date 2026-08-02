# Feature Specification: foster-accents

## Overview

`foster-accents` is a strict TypeScript, ESM-only package that generates deterministic
accent pieces as supporting design elements. It accepts a `seed` and `AccentConfig`, then
returns an SVG string plus structured metadata for each placed element, including role and
relationship hints for downstream animation.

## Goals

- Deterministically generate accent compositions from the same seed/config pair.
- Enforce supporting-cast behavior so accents never overpower focal composition elements.
- Provide strategy-driven generation using `cluster`, `scatter`, `connector`, `bleed`, and `echo`.
- Return machine-readable metadata to avoid reparsing SVG for animation pipelines.

## Non-Goals

- Real-time animation runtime.
- Non-SVG export formats.
- Additional runtime dependencies beyond `foster-ts-shapes`.

## Functional Requirements

1. Expose a public API that accepts `AccentConfig` + `seed` and returns `{ svg, metadata }`.
2. Implement exactly five strategies: `cluster`, `scatter`, `connector`, `bleed`, `echo`.
3. Produce deterministic output for identical input.
4. Enforce style constraints from config (palette, opacity, stroke/fill bounds, sizing).
5. Accept optional inherited design vocabulary (color tokens, edge treatment, shape language,
   rhythm/density cues) and apply it across generated elements.
6. Include metadata per accent element:
   - stable element id
   - strategy
   - role
   - geometric placement
   - style snapshot
   - relationship hints for animation (anchor, pairing, sequence cues)
7. Include aggregate metadata needed for constitution checks:
   - max opacity observed
   - per-element and combined canvas footprint
   - vocabulary references applied

## Quality Requirements

- TypeScript strict mode.
- ESM-only module output.
- Build with `tsc`.
- Tests with Vitest.
- Zero additional runtime dependencies.

## Constraints

- Dependency surface limited to `foster-ts-shapes`.
- API and behavior must align with constitution subordination/coherence principles.
