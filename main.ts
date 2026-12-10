// Writes one line: the funniest excuse for why the printer never works
// exactly when you need it most. Output goes to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "The printer didn't jam. It unionized.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
