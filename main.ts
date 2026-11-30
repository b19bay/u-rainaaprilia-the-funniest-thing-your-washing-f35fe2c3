// The Funniest Thing Your Washing Machine Would Say
// (108 characters, gate 1-280). The machine spins secrets at 1,200 rpm and
// says nothing — then the lint trap breaks the silence with a podcast.
// Silence to broadcast: the turn.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Every cycle I spin your secrets at 1,200 rpm and say nothing. The lint trap, however, has started a podcast.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
