import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pageHTML } from "../src/pagina.ts";

function keys(lang: string): string[] {
  const m = new RegExp(lang + ": \\{([^}]*)\\}").exec(pageHTML);
  assert.ok(m, "dictionary " + lang);
  return [...m[1].matchAll(/(\w+):/g)].map((x) => x[1]).sort();
}

test("trilingual dictionaries have identical keys", () => {
  assert.deepEqual(keys("pt"), keys("en"));
  assert.deepEqual(keys("es"), keys("en"));
  assert.ok(pageHTML.includes("localStorage"));
  for (const l of ["en", "pt", "es"]) assert.ok(pageHTML.includes('data-lang="' + l + '"'));
});

test("three READMEs exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    for (const link of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif"])
      assert.ok(text.includes(link), f + " missing " + link);
  }
});
