import { createServer } from "node:http";
import { analyze, demoResult } from "./core.ts";
import { pageHTML } from "./pagina.ts";

export const PORTA = 18810;

export function criarServidor() {
  return createServer((req, res) => {
    const url = req.url || "/";
    if (url === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(pageHTML);
    } else if (url === "/api/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: true, agente: "ara1881", porta: PORTA }));
    } else if (url === "/api/demo") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(demoResult()));
    } else if (url === "/api/plan" && req.method === "POST") {
      let body = "";
      req.on("data", (c) => { body += c; if (body.length > 1048576) req.destroy(); });
      req.on("end", () => {
        try {
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify(analyze(JSON.parse(body))));
        } catch (e) {
          res.writeHead(400, { "Content-Type": "text/plain" });
          res.end(String(e));
        }
      });
    } else {
      res.writeHead(404); res.end("not found");
    }
  });
}

export function serve(): void {
  criarServidor().listen(PORTA, "127.0.0.1", () =>
    console.log("ARA 1881 at http://127.0.0.1:" + PORTA));
}
