import { mkdirSync, writeFileSync } from "node:fs";

// One-line commit message: the deploy passed on Friday only because the
// author's laptop was still awake and serving the cache; by Monday it slept.
const ENTRY =
  "fix: prod broke Monday because Friday's deploy only worked while my laptop was awake serving the cache";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
