import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";

// I dati del sito importano file JSON come fa webpack (es. libro.js → estrattoLibro.json).
// Node richiederebbe `with { type: "json" }`: qui li trasformiamo in moduli per gli script di build.
// Solo i file del sito: i JSON delle librerie (node_modules) restano come sono.
registerHooks({
  load(url, context, nextLoad) {
    if (
      url.startsWith("file:") &&
      url.endsWith(".json") &&
      !url.includes("/node_modules/") &&
      context.importAttributes?.type !== "json"
    ) {
      const json = readFileSync(fileURLToPath(url), "utf8");
      return { format: "module", source: `export default ${json};`, shortCircuit: true };
    }
    return nextLoad(url, context);
  },
});
