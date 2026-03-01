# Roadmap — Accent Pieces Generator

**Intent:** Supporting elements that amplify, guide the eye, and add texture without becoming the focal point.

---

## Common Principles

1. **Determinism-first:** every generator returns the same output given `(seed, canvas, inputs)`.
2. **Design law aware:** constrained by a rulebook (hard rules) + heuristics (soft scoring).
3. **Data-contract first:** define JSON/TS types each generator consumes/returns before implementation.
4. **Composition-first integration:** Composition Generator allocates space and constraints; this generator fills.

---

## Shared Milestones

| Stage | Goal |
|-------|------|
| Stage 0 | Types + contracts + deterministic RNG utilities + minimal test harness |
| Stage 1 | Baseline outputs (simple but correct) |
| Stage 2 | Variation knobs (controlled randomness + clamping) |
| Stage 3 | Constraints integration (Rulebook hooks) |
| Stage 4 | Quality pass (scoring, rejection sampling, performance, snapshots) |

---

## Stage 1 — Accent Primitives

Small lines (straight, dashed), dots, sparkles, mini-shapes, corner marks.

- Placement modes: edge-bound, around-centerpiece, along-path, cluster scatter
- Output: SVG group(s) with metadata (bounding box, "visual weight", opacity suggestion)

## Stage 2 — Accent Systems (Families)

- "Accent family" concept: one accent style instantiated multiple times with coherent variation
- Coherent variation controls: size range, spacing, rotation jitter, density, repetition count
- Collision avoidance (text-safe zones, centerpiece-safe zones)

## Stage 3 — Accent-to-Shape Binding

- Accents that "attach" to existing shapes: along outline, at vertices, tangent marks
- Accents that echo shape language: same angles, same curvature class, same corner radius logic

## Stage 4 — Style Packs

Named packs: "technical", "organic", "retro print", "minimal editorial"

Pack defines defaults for: stroke, grain/noise, opacity bands, spacing heuristics.

## Stage 5 — Rulebook Compliance + Scoring

- **Hard rules:** never overlap text region; cap accent total visual weight
- **Soft scoring:** accent balance, rhythm, repetition consistency, negative space preservation
