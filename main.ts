// Scene-Locked: The Milo Animation Formula.
//
// A tiny program that writes a studio-ready animation formula for
// "Milo the Orange Cat and the Rain Lantern": a character lock, a prompt
// template, a sound lock, a scene-by-scene application from the first
// rainy street to the lantern's glow, and a concrete production
// workflow. The program just assembles the formula from its fixed
// sections, checks it against the gate, and writes it out.
// Deterministic: same bytes on every run, no network, no clock reads.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// ---------------------------------------------------------------------------
// Formula definition: every word of the entry lives here, in delivery order.
// ---------------------------------------------------------------------------
interface MiloFormula {
  lock: string;
  template: string;
  sound: string;
  scenes: string[];
  workflow: string;
}

const FORMULA: MiloFormula = {
  lock: "LOCK: Milo=orange tabby, white chest patch, green eyes, striped tail, kitten proportions 1:1.2 head-body, seed 4177 every shot.",
  template:
    "TEMPLATE: [scene]+Milo-lock+rain-night palette teal-blue, wet cobble reflections+lantern glow amber, 24fps, 35mm, eye-level camera, shallow depth.",
  sound:
    "SOUND: rain loop -18dB constant, lantern hum 220Hz, soft piano motif, no dialogue, Milo purrs only.",
  scenes: [
    "SCENES: 1) rainy street, Milo shakes rain off, wide;",
    "2) alley puddle, reflection doubles the glow;",
    "3) lantern found, close-up, glow warms his fur;",
    "4) Milo carries the lantern, tracking shot, light pool moves with him;",
    "5) home window, glow fills the room, slow push-in.",
  ],
  workflow:
    "WORKFLOW: 1 lock seed+style sheet 2 stills per scene 3 animate 4s clips 4 teal/amber LUT grade 5 mix sound, reject any shot where markings drift.",
};

const GATE = { min: 1, max: 1000 };
const OUT_DIR = "/output";
const OUT_FILE = "entry.txt";

// ---------------------------------------------------------------------------
// Assembly and validation
// ---------------------------------------------------------------------------
function render(formula: MiloFormula): string {
  const parts = [formula.lock, formula.template, formula.sound, ...formula.scenes, formula.workflow];
  return parts.join(" ");
}

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.length < GATE.min || text.length > GATE.max) {
    throw new Error(
      `entry is ${text.length} characters, outside the gate ${GATE.min}-${GATE.max}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line of text");
  }
  // A formula that never names its cat could belong to any story at all.
  if (!text.includes("Milo")) {
    throw new Error("entry must name Milo");
  }
}

async function persist(text: string): Promise<string> {
  await mkdir(OUT_DIR, { recursive: true });
  const destination = join(OUT_DIR, OUT_FILE);
  await writeFile(destination, text, "utf8");
  return destination;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main(): Promise<void> {
  const entry = render(FORMULA);
  validate(entry);
  const destination = await persist(entry);
  console.log(`wrote ${entry.length} characters to ${destination}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
