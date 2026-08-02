# Tasks: foster-accents

**Feature Directory**: `C:\Users\foster\Documents\devProjects\2026\Design System\AccentPieceGen\specs\001-accents-are-french-kiss`
**Plan**: `C:\Users\foster\Documents\devProjects\2026\Design System\AccentPieceGen\specs\001-accents-are-french-kiss\plan.md`
**Spec**: `C:\Users\foster\Documents\devProjects\2026\Design System\AccentPieceGen\specs\001-accents-are-french-kiss\spec.md`

## User Stories

- **US1 (P1)**: As a designer, I can generate deterministic accent SVG + metadata from seed and `AccentConfig`.
- **US2 (P2)**: As a design-system maintainer, I can enforce subordination limits and get explicit compliance failures.
- **US3 (P3)**: As an animator/integrator, I can consume relationship-aware metadata and inherited design vocabulary without SVG reparsing.

## Phase 1: Setup

- [X] T001 Initialize TypeScript strict + ESM package config in package.json
- [X] T002 Create compiler configuration for library output in tsconfig.json
- [X] T003 Add Vitest configuration and test scripts in vitest.config.ts
- [X] T004 Create source/test folder scaffold per plan in src/.gitkeep
- [X] T005 [P] Create initial public entrypoint export file in src/index.ts

## Phase 2: Foundational (Blocking)

- [X] T006 Define core public and internal types in src/types.ts
- [X] T007 [P] Define error classes for config and compliance failures in src/errors.ts
- [X] T008 Implement deterministic seeded RNG utility in src/rng.ts
- [X] T009 Implement config normalization helper for deterministic ordering in src/config/normalizeConfig.ts
- [X] T010 Implement base config validation rules in src/validation/configValidation.ts
- [X] T011 Implement canvas footprint metric helpers in src/metrics/footprint.ts
- [X] T012 [P] Implement SVG element serialization primitives in src/svg/serializeShape.ts
- [X] T013 Implement shared strategy interface and dispatcher contract in src/strategies/types.ts

## Phase 3: User Story 1 (P1) Deterministic Generation Core

**Goal**: Generate deterministic accent outputs for all five strategies.

**Independent Test Criteria**: Same input config produces byte-equal SVG and deep-equal metadata;
strategy value is one of `cluster|scatter|connector|bleed|echo`; API returns `{ svg, metadata }`.

- [X] T014 [US1] Implement cluster strategy placement algorithm in src/strategies/cluster.ts
- [X] T015 [P] [US1] Implement scatter strategy placement algorithm in src/strategies/scatter.ts
- [X] T016 [P] [US1] Implement connector strategy placement algorithm in src/strategies/connector.ts
- [X] T017 [P] [US1] Implement bleed strategy placement algorithm in src/strategies/bleed.ts
- [X] T018 [P] [US1] Implement echo strategy placement algorithm in src/strategies/echo.ts
- [X] T019 [US1] Implement strategy dispatcher over five strategies in src/strategies/dispatch.ts
- [X] T020 [US1] Implement base metadata builder for placed elements in src/metadata/buildBaseMetadata.ts
- [X] T021 [US1] Implement generateAccent orchestration and public API in src/generateAccent.ts
- [X] T022 [US1] Export stable public API surface in src/index.ts
- [X] T023 [US1] Add deterministic generation tests across all strategies in tests/generateAccent.determinism.test.ts
- [X] T024 [US1] Add API shape tests for AccentResult contract in tests/publicApi.contract.test.ts

## Phase 4: User Story 2 (P2) Subordination and Compliance Enforcement

**Goal**: Enforce opacity/footprint limits and fail loudly on non-compliant results.

**Independent Test Criteria**: Output always reports max opacity, per-element footprint, and
combined footprint; violations throw compliance errors or are clipped per rules.

- [X] T025 [US2] Implement subordination rule evaluation in src/validation/complianceValidation.ts
- [X] T026 [US2] Implement opacity clamping and exception handling in src/style/enforceOpacity.ts
- [X] T027 [US2] Implement aggregate metrics assembly for compliance reporting in src/metrics/buildComplianceMetrics.ts
- [X] T028 [US2] Wire compliance checks into generation pipeline in src/generateAccent.ts
- [X] T029 [US2] Add compliance metadata fields to final result in src/metadata/buildFinalMetadata.ts
- [X] T030 [US2] Add tests for opacity and footprint threshold enforcement in tests/compliance.thresholds.test.ts
- [X] T031 [US2] Add tests for compliance failure error semantics in tests/compliance.errors.test.ts

## Phase 5: User Story 3 (P3) Vocabulary Coherence and Relationship Hints

**Goal**: Apply inherited style vocabulary and expose relationship hints for animation use.

**Independent Test Criteria**: Vocabulary fields are validated/applied and surfaced in
`vocabularyRefs`; each element includes role + relationship hints.

- [X] T032 [US3] Implement vocabulary schema validation and unknown-key rejection in src/validation/vocabularyValidation.ts
- [X] T033 [US3] Implement vocabulary-driven style resolver in src/style/applyVocabulary.ts
- [X] T034 [US3] Implement relationship hint generation from placements in src/metadata/relationshipHints.ts
- [X] T035 [US3] Merge vocabulary references into output metrics in src/metadata/buildFinalMetadata.ts
- [X] T036 [US3] Wire vocabulary and relationship hint stages into generateAccent pipeline in src/generateAccent.ts
- [X] T037 [US3] Add tests for vocabulary inheritance and rejection behavior in tests/vocabulary.validation.test.ts
- [X] T038 [US3] Add tests for relationship-hint metadata completeness in tests/metadata.relationshipHints.test.ts

## Final Phase: Polish & Cross-Cutting

- [X] T039 [P] Add README API section aligned to final contract in README.md
- [X] T040 [P] Add quickstart usage and determinism/compliance checks in specs/001-accents-are-french-kiss/quickstart.md
- [X] T041 Run full test/build verification and capture output notes in specs/001-accents-are-french-kiss/implementation-notes.md
- [X] T042 Validate no additional runtime dependencies beyond foster-ts-shapes in package.json

## Dependencies (Story Order)

- Setup (Phase 1) -> Foundational (Phase 2) -> US1 (Phase 3)
- US2 (Phase 4) depends on US1 generation pipeline and foundational metrics helpers.
- US3 (Phase 5) depends on US1 metadata pipeline; it can proceed in parallel with late US2 tasks after T021/T020.
- Polish (Final Phase) depends on completion of selected story phases.

## Parallel Execution Examples

- **US1**: Run T015, T016, T017, and T018 in parallel after T013.
- **US2**: Run T030 and T031 in parallel after T028/T029 implementation stabilizes.
- **US3**: Run T037 and T038 in parallel after T036.

## Implementation Strategy

- MVP scope: complete **US1** first (deterministic generation + public API + base metadata).
- Increment 2: deliver **US2** for constitution-grade subordination enforcement.
- Increment 3: deliver **US3** for vocabulary coherence and animator-focused relationship hints.
- Finalize with polish tasks and end-to-end verification.
