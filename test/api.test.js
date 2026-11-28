import { test } from "node:test";
import assert from "node:assert/strict";
import { creerServeur } from "../src/server.js";

async function demarrer() {
  const serveur = creerServeur().listen(0, "127.0.0.1");
  await new Promise((resolve) => serveur.once("listening", resolve));
  return serveur;
}

test("GET /health repond 200 avec status UP", async () => {
  const serveur = await demarrer();
  const { port } = serveur.address();

  const reponse = await fetch("http://127.0.0.1:" + port + "/health");
  const corps = await reponse.json();

  serveur.close();

  assert.equal(reponse.status, 200);
  assert.equal(corps.status, "UP");
});

test("GET /salutation retourne le message attendu", async () => {
  const serveur = await demarrer();
  const { port } = serveur.address();

  const reponse = await fetch(
    "http://127.0.0.1:" + port + "/salutation?nom=Ahmed"
  );
  const corps = await reponse.json();

  serveur.close();

  assert.equal(reponse.status, 200);
  assert.equal(corps.message, "Bonjour Ahmed !");
});

test("GET route inconnue retourne 404", async () => {
  const serveur = await demarrer();
  const { port } = serveur.address();

  const reponse = await fetch("http://127.0.0.1:" + port + "/inconnue");
  const corps = await reponse.json();

  serveur.close();

  assert.equal(reponse.status, 404);
  assert.equal(corps.error, "Route inconnue");
});
