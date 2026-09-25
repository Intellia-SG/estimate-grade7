# Estimate and Verify Answers — Grade 7

A gamified, narrated math module (React + Vite + Tailwind) teaching estimation strategies
(rounding, front-end estimation, compatible numbers, clustering) and how to verify an exact
answer against an estimate for reasonableness.

Built on the same architecture, layout, UI/UX, color system, and audio pipeline as the
"Angles Around a Point" module — only the topic content, diagrams, and interactive rigs
are new.

## Flow
Home → Wonder → Story (4 slides) → Simulate (4 stations: Rounding Lab, Reasonableness
Gauge, Estimation Detective, Real-World Estimation Lab) → Practice (10 worlds × 10
questions) → Reflect.

## Run it

```bash
npm install
npm run dev
```

## Audio (ElevenLabs)

Playback only ever reads pre-generated `.mp3` files from `src/utils/audioMap.js` — the
client never calls the ElevenLabs API directly, so no key is bundled into the app.

To (re)generate narration audio:

1. Set your key as an environment variable (preferred over editing the script):
   ```bash
   export ELEVENLABS_API_KEY="your_key_here"
   ```
2. Run the generator:
   ```bash
   node scripts/generate_audio.js
   ```
   This writes `.mp3` files to `public/assets/audio/` and rebuilds
   `src/utils/audioMap.js`.

> A fallback key was embedded in `scripts/generate_audio.js` per the project owner's
> request, for convenience during local generation only. Because this script only runs
> with Node (never in the browser), the key is never exposed to end users of the app —
> but if this repository is ever made public or shared further, rotate/revoke that key
> and rely on the `ELEVENLABS_API_KEY` environment variable instead.

Questions and practice-world prompts are *not* narrated (only core UI copy in
`src/data/narration.js` is) — this matches the original module's "paragraphs & questions
only, never titles/every-question" policy, kept intentionally lean here to control asset
count.

## Content

- `src/data/worlds.js` — 10 practice worlds (rounding sums → front-end → products →
  compatible-number division → reasonableness gauge → mixed strategies → percent
  estimation → multi-step → word problems → verify-like-a-pro)
- `src/data/questionBank.js` — 100 deterministic, auto-checked practice questions
- `src/data/storySlides.js` + `public/assets/images/story_slide_*.svg` — story carousel
- `src/components/RoundingRig.jsx` — drag-to-round number-line rig (replaces the angle rig)
- `src/components/VerifyGauge.jsx` — reasonableness needle gauge (replaces the protractor)
- `src/components/EstimationDiagramSVG.jsx` — practice-question diagram renderer
