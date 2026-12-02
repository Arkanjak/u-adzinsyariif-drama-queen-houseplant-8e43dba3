import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You watered the fake plant again, darling — I'm over here writing my will in chlorophyll.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
