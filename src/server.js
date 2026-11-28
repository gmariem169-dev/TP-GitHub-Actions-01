import { createServer } from "node:http";
import { salutation } from "./hello.js";

export function creerServeur() {
  return createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");

    if (req.url === "/health") {
      res.writeHead(200);
      res.end(JSON.stringify({
        status: "UP",
        service: "hello-actions"
      }));
      return;
    }

    if (req.url.startsWith("/salutation")) {
      const url = new URL(req.url, "http://localhost");
      const nom = url.searchParams.get("nom");

      res.writeHead(200);
      res.end(JSON.stringify({
        message: salutation(nom)
      }));
      return;
    }

    if (req.url === "/") {
      res.writeHead(200);
      res.end(JSON.stringify({
        message: salutation(""),
        service: "hello-actions"
      }));
      return;
    }

    res.writeHead(404);
    res.end(JSON.stringify({
      error: "Route inconnue"
    }));
  });
}
