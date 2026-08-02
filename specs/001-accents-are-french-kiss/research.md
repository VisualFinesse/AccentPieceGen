# Phase 0 Research

## Decision: Deterministic generation pipeline keyed by seed and normalized config

Rationale: Stable output requires deterministic ordering in strategy execution, shape
selection, and style assignment. A seeded pseudo-random stream plus canonical config
normalization prevents accidental drift from object key order.

Alternatives considered:
- Native `Math.random()` with seeded shim: rejected due to cross-runtime variability risk.
- Hash-only deterministic placement (no PRNG): rejected due to weak spatial variance.

## Decision: Enforce constitution subordination with hard validation + clipping

Rationale: Subordination is non-negotiable, so generation must both target limits and verify
post-placement metrics. Opacity and area thresholds are validated and either clipped or rejected
with explicit errors.

Alternatives considered:
- Soft warnings only: rejected, violates constitution testability.
- Post-hoc downscaling without reporting: rejected, opaque behavior for consumers.

## Decision: Use explicit style-vocabulary contract with inheritance and rejection rules

Rationale: Coherence requires inherited tokens to be first-class inputs. Unknown vocabulary
keys are rejected to prevent visual clashes and untraceable style drift.

Alternatives considered:
- Free-form style object passthrough: rejected, impossible to validate coherence.
- Silent fallback to defaults: rejected, hides mismatches from callers.

## Decision: Metadata-first API for downstream animation

Rationale: Consumers need relationship hints without reparsing SVG. Structured metadata per
accent element with role and relationship fields provides stable integration points.

Alternatives considered:
- SVG-only return value: rejected, pushes parsing complexity to consumers.
- Separate parser utility package: rejected, adds avoidable complexity and coupling.

## Decision: Toolchain remains TypeScript strict + ESM + tsc + Vitest

Rationale: Matches existing ecosystem expectations and keeps maintenance cost low with no
additional runtime dependencies.

Alternatives considered:
- Add runtime schema validation dependency: rejected due to dependency constraint.
- Add bundler for output formats: rejected as unnecessary for current package scope.
