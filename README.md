# Scene-Locked: The Milo Animation Formula

[![make.fun](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/fulede9394/makefun-milo-animation-formula/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/fulede9394/makefun-milo-animation-formula/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

A one-shot, fully deterministic animation formula for "Milo the Orange Cat
and the Rain Lantern": a character lock, a prompt template, a sound lock, a
scene-by-scene application from the first rainy street to the lantern's
glow, and a concrete production workflow a studio could follow shot by
shot.

## The entry

> LOCK: Milo=orange tabby, white chest patch, green eyes, striped tail, kitten proportions 1:1.2 head-body, seed 4177 every shot. TEMPLATE: [scene]+Milo-lock+rain-night palette teal-blue, wet cobble reflections+lantern glow amber, 24fps, 35mm, eye-level camera, shallow depth. SOUND: rain loop -18dB constant, lantern hum 220Hz, soft piano motif, no dialogue, Milo purrs only. SCENES: 1) rainy street, Milo shakes rain off, wide; 2) alley puddle, reflection doubles the glow; 3) lantern found, close-up, glow warms his fur; 4) Milo carries the lantern, tracking shot, light pool moves with him; 5) home window, glow fills the room, slow push-in. WORKFLOW: 1 lock seed+style sheet 2 stills per scene 3 animate 4s clips 4 teal/amber LUT grade 5 mix sound, reject any shot where markings drift.

789 characters, one line. The formula locks Milo's design (orange tabby,
white chest patch, green eyes, striped tail, fixed proportions, seed
4177), locks the sound (rain loop, lantern hum, piano motif), gives a
prompt template with palette, lens and camera, and applies it across
five scenes from the rainy street to the lantern's glow, ending in a
five-step workflow with a reject rule for any shot where the markings
drift.

## How to run

```sh
node main.ts
```

It writes the entry (one line) to `/output/entry.txt`. No network, no
randomness, no clock reads — the output is byte-identical on every run.

## Files

- `main.ts` — the entrypoint: assembles the formula from its sections,
  validates it (1–1000 chars, single line, not only whitespace), and
  writes `/output/entry.txt`.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the owner's Solana wallet.
