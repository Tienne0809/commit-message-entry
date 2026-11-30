import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "fix: prod broke Monday because Friday's deploy only worked while my laptop was awake serving the cache";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
