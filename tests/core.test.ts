import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, demoResult, DEMO_INPUT } from "../src/core.ts";

test("demo routes: loads, overload, unsafe stops, earliest", () => {
  const res = demoResult();
  assert.equal(res.students, 115);
  assert.equal(res.stops, 8);
  assert.equal(res.routes, 3);
  assert.deepEqual(res.rows.map((r) => r.value), [44, 51, 20]);
  assert.deepEqual(res.rows.map((r) => r.status), ["warn", "bad", "good"]);
  assert.deepEqual(res.overloaded, ["B"]);
  assert.deepEqual(res.unsafeStops, ["Oak Lane", "Cedar Court"]);
  assert.equal(res.earliest, "06:15 at Meadow End");
});

test("duration estimate is in route detail", () => {
  const res = demoResult();
  assert.match(res.rows[0].detail, /estimated duration 16 min/);
  assert.match(res.rows[1].detail, /estimated duration 17 min/);
});

test("empty input rejected and bad time rejected", () => {
  assert.throws(() => analyze({ capacity: 48, stops: [] }));
  const bad = JSON.parse(JSON.stringify(DEMO_INPUT));
  bad.stops[0].pickup = "6h50";
  assert.throws(() => analyze(bad));
});
