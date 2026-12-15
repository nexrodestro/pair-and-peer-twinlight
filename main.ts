// Pair & Peer: The Twinlight Gallery — hand-in program.
// Copies game/ and screenshots/ into MAKEFUN_OUTPUT_DIR and writes
// dossier.json with the kit's buildDossier. Deterministic: the same
// repository always produces byte-identical output.
import { buildDossier } from "./vendor/makefun-game.ts";
import {
  copyFileSync, existsSync, mkdirSync, readdirSync,
  statSync, writeFileSync
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || join(repoDir, "out");

const DOSSIER_CAPS = {
  text_max_bytes: 1572864,
  screenshots: { max: 4, max_bytes: 262144 }
};

function copyTree(fromDir: string, toDir: string): string[] {
  const copied: string[] = [];
  mkdirSync(toDir, { recursive: true });
  for (const name of readdirSync(fromDir).sort()) {
    if (name.startsWith(".")) continue;
    const from = join(fromDir, name);
    const to = join(toDir, name);
    if (statSync(from).isDirectory()) {
      copied.push(...copyTree(from, to));
    } else {
      copyFileSync(from, to);
      copied.push(to);
    }
  }
  return copied;
}

function main(): void {
  if (!existsSync(join(repoDir, "game", "index.html"))) {
    throw new Error("game/index.html is missing");
  }
  mkdirSync(outputDir, { recursive: true });
  const gameFiles = copyTree(join(repoDir, "game"), join(outputDir, "game"));
  const shots = copyTree(
    join(repoDir, "screenshots"), join(outputDir, "screenshots"));
  if (shots.length < 3 || shots.length > 4) {
    throw new Error("expected 3 or 4 screenshots, found " + shots.length);
  }
  const dossier = buildDossier(repoDir, DOSSIER_CAPS);
  writeFileSync(join(outputDir, "dossier.json"), dossier);
  const rooms = "Harbor Dawn, Night Market, Alpine Cabin, Coral Reef";
  console.log("Pair & Peer: The Twinlight Gallery (" + rooms + ")");
  console.log("hand-in: " + gameFiles.length + " game files, " +
    shots.length + " screenshots, dossier " + dossier.length +
    " bytes -> " + outputDir);
}

main();
