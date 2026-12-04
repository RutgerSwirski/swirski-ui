import { existsSync, readFileSync } from "node:fs";
import { basename, dirname } from "node:path";
import ts from "typescript";

const source = ts.createSourceFile("index.ts", readFileSync(new URL("../src/index.ts", import.meta.url), "utf8"), ts.ScriptTarget.Latest);
const staticFamilies = new Set([
  "aspect-ratio", "box", "checkerboard", "empty-state", "figure", "flex", "halftone",
  "hero-title", "highlight-text", "inline", "loader", "marquee", "navigation-group",
  "progress", "section", "separator", "shape", "skeleton", "spacer", "stack",
  "sticker", "text-link", "typography",
]);

// Keep the declaration barrel as the public API source. Each runtime re-export
// gets its own generated entry so RSC references can load independently.
export const webEntries = source.statements.flatMap((statement) => {
  if (!ts.isExportDeclaration(statement) || !ts.isStringLiteral(statement.moduleSpecifier)) {
    throw new Error("Expected a web barrel re-export");
  }
  if (statement.isTypeOnly) return [];
  const specifier = statement.moduleSpecifier.text;
  const family = basename(specifier.endsWith("/index") ? dirname(specifier) : specifier);
  const name = `web-${family}`;
  const stem = `src/${specifier.slice(2)}`;
  const entry = [`${stem}.ts`, `${stem}.tsx`, `${stem}/index.ts`, `${stem}/index.tsx`]
    .find((file) => existsSync(new URL(`../${file}`, import.meta.url)));
  if (!entry) throw new Error(`Missing web entry for ${specifier}`);
  return [{
    name,
    source: entry,
    client: !staticFamilies.has(family),
    reexport: statement.getText(source).replace(statement.moduleSpecifier.getText(source), JSON.stringify(`./${name}.js`)),
  }];
});
