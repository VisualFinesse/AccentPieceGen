# Implementation Plan: foster-accents

## Metadata

- Branch: `001-accents-are-french-kiss`
- Feature Spec: `C:\Users\foster\Documents\devProjects\2026\Design System\AccentPieceGen\specs\001-accents-are-french-kiss\spec.md`
- Plan File: `C:\Users\foster\Documents\devProjects\2026\Design System\AccentPieceGen\specs\001-accents-are-french-kiss\plan.md`
- Date: `2026-03-02`
- Setup script status: ERROR - `.specify/scripts/powershell/setup-plan.ps1` not found; paths derived from repo structure.

## Summary

Build `foster-accents` as a deterministic accent generator with five strategies,
constitution-enforced subordination limits, design-vocabulary coherence, and detailed
metadata for downstream animation tooling.

## Technical Context

| Area | Choice | Notes |
|---|---|---|
| Language | TypeScript (`strict`) | compile-time safety for config + metadata contracts |
| Module format | ESM-only | aligns with package ecosystem and constitution consistency |
| Build tool | `tsc` | no bundler requirement |
| Testing | Vitest | deterministic and property-oriented tests |
| Runtime dependency | `foster-ts-shapes` only | zero additional runtime dependencies |
| Input determinism | seed + normalized config hashing | stable sequence for shape selection/placement |
| Output format | SVG string + structured metadata | no SVG reparsing required by consumers |
| Style inheritance | optional design vocabulary object | enforces coherence with broader composition |
| Unknowns | NONE | all clarifications resolved in Phase 0 research |

## Constitution Check (Initial)

1. Supporting Cast Hierarchy: PASS
- Plan includes non-negotiable subordinate behavior and forbids focal takeover.

2. Five Accent Strategies: PASS
- Plan mandates exactly one strategy classification per generated accent.

3. Subordination Limits: PASS
- Plan includes explicit opacity and footprint measurements + enforcement outputs.

4. Design Coherence Vocabulary: PASS
- Plan requires inherited vocabulary acceptance and undeclared-vocabulary rejection.

5. Compliance by Measurement: PASS
- Plan requires metadata for strategy, opacity, footprint, and vocabulary references.

## Gates

- `GATE-1 Determinism`: PASS (seeded deterministic pipeline + snapshot/property testing)
- `GATE-2 Subordination`: PASS (hard limits encoded and validated in output metadata)
- `GATE-3 Coherence`: PASS (vocabulary merge/validation rules in core generation path)
- `GATE-4 Dependency Discipline`: PASS (runtime dependency boundary fixed)

No gate violations detected.

## Phase 0: Outline & Research

Outputs:
- `C:\Users\foster\Documents\devProjects\2026\Design System\AccentPieceGen\specs\001-accents-are-french-kiss\research.md`

Research tasks completed:
- Deterministic generation approach for seeded geometric accents.
- Best practices for TypeScript strict + ESM library packaging.
- Metadata schema design for animation-friendly relationship hints.
- Constraint enforcement strategy for opacity/footprint limits.

## Phase 1: Design & Contracts

Outputs:
- `C:\Users\foster\Documents\devProjects\2026\Design System\AccentPieceGen\specs\001-accents-are-french-kiss\data-model.md`
- `C:\Users\foster\Documents\devProjects\2026\Design System\AccentPieceGen\specs\001-accents-are-french-kiss\contracts\public-api.md`
- `C:\Users\foster\Documents\devProjects\2026\Design System\AccentPieceGen\specs\001-accents-are-french-kiss\quickstart.md`

Design highlights:
- Data model defines `AccentConfig`, `AccentElement`, `AccentMetadata`, and validation invariants.
- Public API contract includes deterministic behavior and failure conditions.
- Quickstart shows canonical integration and compliance assertions.

Agent context update:
- Attempted required script: `.specify/scripts/powershell/update-agent-context.ps1 -AgentType codex`
- Result: ERROR - script path not found in repository; no automated agent-context file updated.

## Constitution Check (Post-Design)

1. Supporting Cast Hierarchy: PASS
- Data model includes role tagging and anti-dominance constraints.

2. Five Accent Strategies: PASS
- Strategy enum fixed to five values; one strategy per generation call.

3. Subordination Limits: PASS
- Contract requires opacity + footprint metrics and threshold validation.

4. Design Coherence Vocabulary: PASS
- Contract requires inherited token application and unknown token rejection.

5. Compliance by Measurement: PASS
- Contract exposes measurable metadata fields required for review.

## Phase 2 Planning Preview (Stop Point)

Implementation sequencing:
1. Core config/parser and validation layer.
2. Deterministic RNG + strategy dispatch.
3. SVG assembly + metadata extraction.
4. Compliance metrics + constitution validation hooks.
5. Tests (determinism, constraints, strategy behavior, contract conformance).

Stop reached after Phase 2 planning preview per workflow.
