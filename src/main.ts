import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demoText, graficoSvg } from "./core.ts";
import { serve } from "./servidor.ts";

const args = process.argv.slice(2).filter((x, i, arr) => x !== "--lang" && arr[i - 1] !== "--lang");
const cmd = args[0];
if (cmd === "--version" || cmd === "version") console.log("ara1881 1.0.0");
else if (cmd === "demo") process.stdout.write(demoText());
else if (cmd === "plan") {
  if (!args[1]) { console.error("usage: ara1881 plan <file.json>"); process.exit(2); }
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(args[1], "utf-8"))), null, 2));
} else if (cmd === "grafico") {
  if (args[1]) writeFileSync(args[1], graficoSvg()); else process.stdout.write(graficoSvg());
} else if (cmd === "serve") serve();
else { console.log("usage: ara1881 demo | plan <file.json> | grafico [path] | serve | --version [--lang en|pt|es]"); process.exit(2); }
