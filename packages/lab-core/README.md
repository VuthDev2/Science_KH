# @sciencekh/lab-core

Domain-agnostic experiment runtime for ScienceKH Virtual Labs.

## Modules
- `types.ts` — Core experiment, step, checkpoint, noise, safety, and trial types.
- `simulation-loop.ts` — Fixed-timestep (`1/120 s`) simulation runner with slow-motion and deterministic `advance()` for tests.
- `store.ts` — Zustand runtime state (`useLabStore`).
- `noise-service.ts` — Human reaction-time jitter (`~+/-0.15s`), meter noise, and parallax error.
- `safety-system.ts` — Structured consequence events (*what happened*, *why*, *in a real lab you would...*).
- `step-engine.ts` — Checkpoint validation and post-submission percentage-error reveal.
- `i18n.ts` — Khmer (default) & English strings plus optional Khmer numeral formatting.
- `tokens.ts` — Design system palette and layout tokens.
