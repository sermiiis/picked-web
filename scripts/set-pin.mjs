// Usage: npm run pin -- 1234   → writes the PIN's fingerprint into src/pin.ts
// npm run pin -- off           → removes the gate
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const pin = (process.argv[2] ?? "").trim();
if (!pin) {
  console.error("Zadej PIN: npm run pin -- 1234   (nebo: npm run pin -- off)");
  process.exit(1);
}
const hash = pin === "off" ? "" : createHash("sha256").update(`picked:${pin}`).digest("hex");
const file = fileURLToPath(new URL("../src/pin.ts", import.meta.url));
writeFileSync(
  file,
  `/** SHA-256 fingerprint of the preview PIN. Set it with \`npm run pin -- <PIN>\`; "" turns the gate off. */\nexport const PIN_HASH = "${hash}";\n`,
);
console.log(hash ? "PIN nastaven." : "Zámek vypnut.");
