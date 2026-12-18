import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
import { DEMO_INPUT } from "../src/core.ts";

test("health, demo and POST endpoints", async () => {
  const srv = criarServidor();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const port = (srv.address() as any).port;
  try {
    const health = await (await fetch("http://127.0.0.1:" + port + "/api/health")).json();
    assert.deepEqual(health, { ok: true, agente: "ara1881", porta: 18810 });
    const demo = await (await fetch("http://127.0.0.1:" + port + "/api/demo")).json();
    assert.equal(demo.rows.length, 3);
    const posted = await (await fetch("http://127.0.0.1:" + port + "/api/plan", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(DEMO_INPUT),
    })).json();
    assert.equal(posted.students, 115);
  } finally { srv.close(); }
});
