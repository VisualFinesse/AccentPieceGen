<!--
Sync Impact Report
- Version change: N/A (empty file) -> 1.0.0
- Modified principles:
  - N/A -> Supporting Cast Hierarchy
  - N/A -> Five Accent Strategies
  - N/A -> Subordination Limits
  - N/A -> Design Coherence Vocabulary
  - N/A -> Compliance by Measurement
- Added sections:
  - Core Principles
  - Strategy Application Rules
  - Governance
- Removed sections:
  - None
- Templates requiring updates:
  - pending: .specify/templates/plan-template.md (file missing)
  - pending: .specify/templates/spec-template.md (file missing)
  - pending: .specify/templates/tasks-template.md (file missing)
  - pending: .specify/templates/commands/*.md (directory missing)
  - pending: README.md (file missing)
  - pending: docs/quickstart.md (file missing)
- Follow-up TODOs:
  - None
-->

# AccentPieceGen Constitution

## Core Principles

### I. Supporting Cast Hierarchy

Accents MUST function as supporting elements. No accent may become the focal object of a
composition unless explicitly authorized by a higher-level art direction document.

Rationale: Accent pieces exist to reinforce composition intent, not replace it.

### II. Five Accent Strategies

Every accent implementation MUST classify itself as exactly one strategy: `cluster`,
`scatter`, `connector`, `bleed`, or `echo`. Hybrid behavior MAY be composed only as
separate declared accents, each with its own strategy label.

Rationale: A fixed strategy taxonomy enables predictable behavior and reviewable decisions.

### III. Subordination Limits

All accents MUST satisfy subordination constraints:
- Opacity MUST NOT exceed 0.55 unless a documented exception is approved.
- Single accent footprint MUST NOT exceed 18% of total canvas area.
- Combined accent footprint MUST NOT exceed 35% of total canvas area.
- Accent contrast ratio against the primary focal layer MUST remain below the focal
  layer's strongest contrast ratio.

Rationale: Hard ceilings prevent accents from competing with primary content.

### IV. Design Coherence Vocabulary

Accents MUST accept and apply a style vocabulary from the broader composition, including
at minimum color tokens, edge treatment, shape language, and rhythm/density cues.
Accents MUST fail validation if they introduce undeclared visual vocabulary.

Rationale: Shared vocabulary ensures accents match system intent instead of clashing.

### V. Compliance by Measurement

Accent outputs MUST expose measurable metadata for strategy type, opacity, footprint,
and inherited style vocabulary references. Pull requests that alter accent behavior MUST
include evidence of these measurements.

Rationale: Testable principles require objective data, not subjective interpretation.

## Strategy Application Rules

- `cluster`: group supporting marks around a local anchor while preserving focal priority.
- `scatter`: distribute low-prominence marks to create texture without directional takeover.
- `connector`: bridge composition regions with restrained visual weight.
- `bleed`: extend accents across bounds to imply continuity while staying subordinate.
- `echo`: repeat motifs from primary forms at reduced prominence to reinforce cohesion.

## Governance

- Amendment process: changes require a documented proposal, reviewer approval, and a
  sync check of dependent templates and guidance docs.
- Versioning policy:
  - MAJOR: incompatible removal or redefinition of a principle/governance rule.
  - MINOR: new principle or materially expanded mandatory guidance.
  - PATCH: clarifications, wording updates, and non-semantic refinements.
- Compliance review: each specification and implementation plan MUST include a
  constitution check mapping deliverables to every applicable principle.

**Version**: 1.0.0 | **Ratified**: 2026-03-02 | **Last Amended**: 2026-03-02
