import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { join } from "node:path";

const require = createRequire(new URL("../../../packages/ui/package.json", import.meta.url));
const ts = require("typescript");

export function declarationExports(packageDir, paths) {
  const entries = Object.entries(paths).map(([entry, path]) => [entry, join(packageDir, path)]);
  const program = ts.createProgram(entries.map(([, path]) => path), {
    module: ts.ModuleKind.NodeNext,
    moduleResolution: ts.ModuleResolutionKind.NodeNext,
    noEmit: true,
    skipLibCheck: true,
  });
  const checker = program.getTypeChecker();
  return Object.fromEntries(entries.map(([entry, path]) => {
    const file = program.getSourceFile(path);
    assert.ok(file, `Missing declaration entry ${path}`);
    const exports = checker.getExportsOfModule(checker.getSymbolAtLocation(file));
    const simplified = exports.map((symbol) => {
      const target = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
      const kind = [
        target.flags & ts.SymbolFlags.Type && "type",
        target.flags & ts.SymbolFlags.Value && "value",
      ].filter(Boolean);
      assert.ok(kind.length, `Unresolved declaration export ${symbol.name} in ${path}`);
      return [symbol.name, ...kind];
    });
    return [entry, simplified.sort(([a], [b]) => a < b ? -1 : Number(a > b))];
  }));
}
