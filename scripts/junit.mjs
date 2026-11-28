import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("resultats", { recursive: true });

const resultat = spawnSync(
  process.execPath,
  ["--test", "--test-reporter=junit"],
  { encoding: "utf8" }
);

writeFileSync("resultats/junit.xml", resultat.stdout);

if (resultat.status !== 0) {
  console.error(resultat.stderr);
  process.exit(resultat.status ?? 1);
}

console.log("Rapport JUnit genere : resultats/junit.xml");
