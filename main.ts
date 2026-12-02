// The Dinner Table Argument Line — one sharp, funny sentence arguing an
// unpopular food opinion. The program writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Sauce on a steak is just an apology from the cook.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
