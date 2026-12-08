import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const text =
  "1. 06:30 UTC cron: pull Pyth SOL/USD+confidence, Jupiter DEX price/volume, Helius whale transfers/top-holder flows, Drift funding/OI, LunarCrush sentiment. " +
  "2. Validate: drop stale >5m, retry 3x exp backoff, abort+log if >20% fields missing - never alert on bad data. " +
  "3. Score: volume z>2.5, whale net inflow >$250k/1h, funding outside +/-0.05%/8h, OI +10%/24h, sentiment +15pts. " +
  "4. GPT-4o-mini ranks signals, writes 3-line brief with sources+risks. " +
  "5. Alert: score>=7 Telegram instant; 4-6 in 18:00 digest; <4 log only. Dedupe signal 6h, cap 5 alerts/day. Watchdog: ping ops if no brief by 07:00.";

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
