import { test } from "node:test";
import assert from "node:assert/strict";
import { creerServeur } from "../src/server.js";

test("Smoke test - l'application demarre correctement", async () => {
  const serveur = creerServeur().listen(0, "127.0.0.1");

  await new Promise((resolve) => serveur.once("listening", resolve));

  const port = serveur.address().port;

  const reponse = await fetch("http://127.0.0.1:" + port + "/");
  const corps = await reponse.json();

  assert.equal(reponse.status, 200);
  assert.equal(corps.service, "hello-actions");

  serveur.close();
});
