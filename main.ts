import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

// One line to my past self, moments before that trade.
const ENTRY =
  "You, in the Uber to your sister's wedding, buying $750 of BONK at $0.000018 because the driver swears his nephew made rent off it — by the first dance it's $292.";

mkdirSync("/output", { recursive: true });
// Clear only the contents of /output, never the directory itself.
for (const name of readdirSync("/output")) {
  rmSync(`/output/${name}`, { recursive: true, force: true });
}
writeFileSync("/output/entry.txt", ENTRY, "utf8");
