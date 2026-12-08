// btc-tomorrow: tomorrow's BTC call, written to /output/entry.txt.
// Node 22, stdlib only. Short-lived: writes the call and exits immediately.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Tomorrow Bitcoin rolls over from its dead-cat bounce: the Fed hikes 25bp and the dot plot points to more tightening in 2027, dragging BTC toward $44,000 as ETF outflows resume. The call is dead if BTC closes above $48,800.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
