# Example Showcase

This folder contains runnable examples and generated outputs to showcase
`foster-accents` strategies and metadata.

## Files

- `generate-showcase.mjs`: Generates SVG + metadata JSON for all five strategies.
- `metadata-demo.mjs`: Focused demo of relationship hints and animation-ready metadata.
- `output/*.svg`: Pre-generated visual outputs (`cluster`, `scatter`, `connector`, `bleed`, `echo`).
- `output/*.metadata.json`: Matching structured metadata for each SVG.

## Run

From project root:

```bash
npm run build
node Example/generate-showcase.mjs
node Example/metadata-demo.mjs
```

## Notes

- Outputs are deterministic for the provided seeds.
- Metadata includes role assignments, relationship hints, and compliance metrics.
