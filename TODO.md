# TODO — Accent Pieces Generator

## Working agreements
- Each stage = one branch (`NNN-stage-name`) + one spec folder (`specs/NNN-stage-name/`).
- Determinism-first: identical inputs => identical outputs.
- Every stage ships with: unit tests + snapshot tests for SVG + basic perf check.

## Stage index
- 001-accent-primitives — small primitives with placement modes + collision avoidance
- 002-accent-families — shared-style "family" abstraction + coherent variation controls
- 003-accent-binding — bind accents to shape outlines/vertices; echo shape language
- 004-style-packs — named packs (technical / organic / retro-print / minimal-editorial)
- 005-rulebook-scoring — Rulebook API integration + rejection sampling

---

## Stage 001 — accent-primitives
Branch: `001-accent-primitives`

### 0) Bootstrap (Spec Kit artifacts)
- [ ] Run `/speckit.constitution` — set non-negotiables (determinism, testing, performance budgets).
- [ ] Run `/speckit.specify` — write "what/why" for this stage.
- [ ] Run `/speckit.clarify` — resolve open questions (if needed).
- [ ] Run `/speckit.plan` — stack + folder/package choices.
- [ ] Run `/speckit.tasks` — generate task breakdown.
- [ ] Run `/speckit.analyze` — check consistency across artifacts (optional but recommended).

### 1) Contracts
- [ ] Define input types: `seed`, `canvas`, `safeZones[]`, `anchorPoints[]`, `styleHints`.
- [ ] Define output types: `svgGroups[]`, `bbox`, `visualWeight`, `suggestedOpacity`.
- [ ] Define SVG conventions (viewBox, grouping, ids, metadata).
- [ ] Define RNG + sub-seeding strategy per placement mode.

### 2) Implementation
- [ ] Implement primitives: dots, short lines, corner marks, mini-shape clusters, sparkles.
- [ ] Implement placement modes: edge-bound, around-anchor, along-path, scatter-in-region.
- [ ] Implement collision avoidance against `safeZones[]`.
- [ ] Add debug outputs: bounding boxes, visual weight annotation (optional).

### 3) Tests
- [ ] Determinism: identical outputs for 10 fixed seeds.
- [ ] No-overlap: accent groups never intersect `safeZones[]`.
- [ ] Snapshot tests: golden SVG outputs for fixed seeds.
- [ ] Perf sanity: generate 50 outputs under acceptable ms threshold.

### 4) Definition of done
- [ ] Public API documented (README + examples).
- [ ] No open checklist items in spec/plan/tasks.
- [ ] Stage output integrated into demo harness (if exists).

### 5) Execute
- [ ] Run `/speckit.implement` (or implement tasks manually and keep `tasks.md` updated).

---

## Stage 002 — accent-families
Branch: `002-accent-families`

### 0) Bootstrap (Spec Kit artifacts)
- [ ] Run `/speckit.constitution` (if updated since Stage 001).
- [ ] Run `/speckit.specify` → `/speckit.plan` → `/speckit.tasks`.

### 1) Contracts
- [ ] Define `AccentFamily` type: shared style DNA + coherent variation parameters.
- [ ] Define variation knobs: `sizeRange`, `spacing`, `rotationJitter`, `density`, `repetitionCount`.

### 2) Implementation
- [ ] Implement family instantiation (one style → multiple coherent instances).
- [ ] Implement rhythm metric to validate repetition consistency.
- [ ] Ensure visual weight of family stays below Composition-assigned budget.

### 3) Tests
- [ ] Family instances share style DNA but vary within bounds.
- [ ] Rhythm metric increases with tighter spacing + consistent sizing.
- [ ] Snapshot tests for 5 family configurations.

### 4) Definition of done
- [ ] Family API documented.
- [ ] No open checklist items.

### 5) Execute
- [ ] Run `/speckit.implement`.

---

## Stage 003 — accent-binding
Branch: `003-accent-binding`

### 0) Bootstrap
- [ ] `/speckit.specify` → `/speckit.plan` → `/speckit.tasks`.

### 1) Contracts
- [ ] Define binding modes: `alongOutline`, `atVertices`, `tangentMark`.
- [ ] Define shape-language echo rules: angle class, curvature class, corner radius class.

### 2) Implementation
- [ ] Attach accents to shape outlines/vertices from CenterPiece outputs.
- [ ] Echo shape language (angles/curvature/corner radius).

### 3) Tests
- [ ] Bound accents lie within tolerance of shape outline.
- [ ] Echoed attributes match source shape's language class.
- [ ] Snapshot tests.

### 4) Definition of done
- [ ] Binding API documented.
- [ ] No open checklist items.

### 5) Execute
- [ ] Run `/speckit.implement`.

---

## Stage 004 — style-packs
Branch: `004-style-packs`

### 0) Bootstrap
- [ ] `/speckit.specify` → `/speckit.plan` → `/speckit.tasks`.

### 1) Contracts
- [ ] Define `StylePack` type: stroke, grain/noise, opacity bands, spacing heuristics.
- [ ] Define pack registry (named + versioned).

### 2) Implementation
- [ ] Implement packs: "technical", "organic", "retro print", "minimal editorial".
- [ ] Ensure packs remain subordinate to CenterPiece (visual weight cap enforced).

### 3) Tests
- [ ] Applying a pack changes output within documented bounds.
- [ ] Visual weight stays below CenterPiece budget.
- [ ] Snapshot tests per pack.

### 4) Definition of done
- [ ] Packs documented with intent + visual examples.
- [ ] No open checklist items.

### 5) Execute
- [ ] Run `/speckit.implement`.

---

## Stage 005 — rulebook-scoring
Branch: `005-rulebook-scoring`

### 0) Bootstrap
- [ ] `/speckit.specify` → `/speckit.plan` → `/speckit.tasks`.

### 1) Contracts
- [ ] Wire Rulebook `validate()` + `score()` calls into Accent pipeline.
- [ ] Define retry/rejection sampling strategy (try N variants, pick best).

### 2) Implementation
- [ ] Hard rule: accents never overlap text region.
- [ ] Hard rule: total visual weight cap enforced.
- [ ] Soft scores: balance, rhythm, repetition consistency, negative space preservation.
- [ ] Rejection sampling: generate N candidates, return highest-scoring non-violating output.

### 3) Tests
- [ ] Violating outputs are rejected.
- [ ] Scores improve with better-distributed accents.
- [ ] Determinism preserved through sampling (fixed seed → fixed winner).

### 4) Definition of done
- [ ] Rulebook integration documented.
- [ ] No open checklist items.

### 5) Execute
- [ ] Run `/speckit.implement`.
