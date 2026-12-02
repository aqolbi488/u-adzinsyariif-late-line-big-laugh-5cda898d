import { mkdirSync, writeFileSync } from "node:fs";

// Revision: "I followed a funeral procession at 12 km/h and overtaking
// felt rude." — cut "walked to work behind" and "it" so the politeness
// twist lands sooner and the line is shorter (fewer bytes win ties),
// while the measured speed keeps the image concrete. Still one sentence.
const LINE =
  "I followed a funeral procession at 12 km/h and overtaking felt rude.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
