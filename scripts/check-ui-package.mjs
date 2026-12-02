#!/usr/bin/env node

import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join, posix } from "node:path";
import { fileURLToPath } from "node:url";
import { compareExports } from "./fixtures/package-contract/compare-exports.mjs";
import { declarationExports } from "./fixtures/package-contract/read-declarations.mjs";

const repoRoot = fileURLToPath(new URL("../", import.meta.url));
const packageDir = join(repoRoot, "packages/ui");
const requireUi = createRequire(join(packageDir, "package.json"));
const ts = requireUi("typescript");
const contractDirectory = join(repoRoot, "scripts/fixtures/package-contract");
const snapshotPath = join(contractDirectory, "baseline.json");
const baseline = JSON.parse(readFileSync(snapshotPath, "utf8"));
const updateAdditions = process.argv.includes("--update-additions");
const packTo = process.argv.find((arg) => arg.startsWith("--pack-to="))?.slice("--pack-to=".length);
const temporary = mkdtempSync(join(tmpdir(), "swirski-package-check-"));
const unpacked = join(temporary, "node_modules/@swirski/ui");
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const pnpm = process.platform === "win32" ? "pnpm.cmd" : "pnpm";
const run = (command, args, options = {}) => execFileSync(command, args, {
  encoding: "utf8", shell: process.platform === "win32" && command.endsWith(".cmd"), ...options,
});

try {
  const args = ["pack", "--json", "--pack-destination", temporary];
  if (process.argv.includes("--skip-build")) args.push("--ignore-scripts");
  const output = run(npm, args, { cwd: packageDir });
  const jsonStart = output.search(/\[\s*\{\s*"id"\s*:/);
  assert.ok(jsonStart !== -1, "npm pack did not report its tarball");
  const [pack] = JSON.parse(output.slice(jsonStart));
  const archive = join(temporary, pack.filename);
  const files = new Set(pack.files.map(({ path }) => path.replaceAll("\\", "/")));
  const read = (file) => readFileSync(join(unpacked, file));
  const requirePacked = (file) => assert.ok(files.has(file), `Missing packed file: ${file}`);
  mkdirSync(unpacked, { recursive: true });
  run("tar", ["-xzf", archive, "-C", unpacked, "--strip-components", "1"]);
  const manifest = JSON.parse(read("package.json"));
  const allowed = new Set(["LICENSE", "README.md", "README.native.md", "package.json", "scripts/setup-native.mjs"]);
  for (const file of files) {
    assert.ok(file.startsWith("dist/") || allowed.has(file), `Unexpected packed file: ${file}`);
  }
  assert.deepEqual(manifest.exports, baseline.exports, "Public package import paths changed");
  assert.deepEqual(manifest.bin, baseline.bin, "Public CLI entries changed");
  assert.ok(manifest.files.includes("dist"), "dist must be on the npm allowlist");
  for (const field of ["main", "module", "types"]) {
    assert.equal(manifest[field], baseline[field], `Public ${field} entry changed`);
    requirePacked(manifest[field].slice(2));
  }
  for (const path of Object.values(manifest.bin)) requirePacked(path.replace(/^\.\//, ""));

  // Walk the actual archive's JavaScript and declaration graphs, including
  // generated hashed chunks that are deliberately absent from the exports map.
  const reachable = new Set();
  function visit(file) {
    requirePacked(file);
    if (reachable.has(file) || !file.endsWith(".js") && !file.endsWith(".d.ts")) return;
    reachable.add(file);
    const { importedFiles, referencedFiles } = ts.preProcessFile(read(file).toString(), true, true);
    for (const { fileName } of [...importedFiles, ...referencedFiles]) {
      if (!fileName.startsWith(".")) continue;
      let target = posix.normalize(posix.join(posix.dirname(file), fileName));
      if (file.endsWith(".d.ts")) target = target.replace(/\.js$/, ".d.ts");
      visit(target);
    }
  }

  const assetEntries = [];
  const declarations = {};
  for (const [key, entry] of Object.entries(manifest.exports)) {
    if (typeof entry === "string") {
      requirePacked(entry.slice(2));
      assetEntries.push(key);
    } else {
      declarations[key] = entry.types.slice(2);
      visit(entry.import.slice(2));
      visit(declarations[key]);
    }
  }
  for (const entry of ["web-button", "web-navbar", "web-separator", "web-theme-tokens", "web-layout"]) {
    assert.ok(reachable.has(`dist/${entry}.js`), `Internal entry is not reachable: ${entry}`);
  }

  const fontCss = read("dist/fonts.css").toString();
  const webFonts = new Set([...fontCss.matchAll(/url\(["']?(\.\/fonts\/(?:inter|anton|bangers)\/[^"'()]+\.woff2?)["']?\)/g)]
    .map(([, asset]) => posix.join("dist", asset)));
  assert.ok(webFonts.size > 0, "Bundled font CSS is missing its font URLs");
  const nativeFonts = [
    "Anton_400Regular.ttf", "Bangers_400Regular.ttf", "Inter_400Regular.ttf",
    "Inter_500Medium.ttf", "Inter_700Bold.ttf", "Inter_900Black.ttf",
  ].map((file) => `dist/native/fonts/${file}`);
  const packedFonts = new Set([...files].filter((file) => /\.(?:ttf|otf|woff2?)$/i.test(file)));
  assert.deepEqual(packedFonts, new Set([...webFonts, ...nativeFonts]), "Unaccounted or missing font assets");

  assert.deepEqual(read("dist/LICENSE"), readFileSync(join(repoRoot, "LICENSE")));
  assert.deepEqual(read("dist/native/licenses/inter-COPYRIGHT.txt"),
    readFileSync(join(packageDir, "scripts/notices/inter-native-copyright.txt")));
  for (const family of ["anton", "bangers", "inter"]) {
    const webScope = family === "inter" ? "@fontsource-variable" : "@fontsource";
    for (const [provider, license, target] of [
      [webScope, "LICENSE", `dist/fonts/${family}/OFL.txt`],
      ["@expo-google-fonts", "LICENSE_FONT", `dist/native/licenses/${family}-OFL.txt`],
    ]) {
      requirePacked(target);
      const source = dirname(requireUi.resolve(`${provider}/${family}/package.json`));
      const notice = read(target);
      assert.match(notice.toString(), /SIL OPEN FONT LICENSE Version 1\.1/i, target);
      assert.match(notice.toString(), /^Copyright /, target);
      assert.deepEqual(notice, readFileSync(join(source, license)), `Changed upstream notice: ${target}`);
    }
  }
  // Use workspace peers only to evaluate the packed public namespaces.
  // The independent consumer suites install the tarball and peers separately.
  symlinkSync(join(packageDir, "node_modules"), join(unpacked, "node_modules"), "junction");
  const probe = join(temporary, "read-exports.mjs");
  copyFileSync(join(contractDirectory, "read-exports.mjs"), probe);
  const runtime = JSON.parse(run(process.execPath, [probe]));
  const declared = declarationExports(unpacked, declarations);
  const additions = compareExports(baseline.runtime, runtime, "Runtime", updateAdditions)
    + compareExports(baseline.declarations, declared, "Declaration", updateAdditions);
  console.log(`UI package check passed: ${files.size} packed files, ${reachable.size} JavaScript/declaration modules, seven font notices.`);

  run(pnpm, ["exec", "publint", "--strict", archive], { cwd: repoRoot, stdio: "inherit" });
  // Stylesheets and fonts have no JavaScript or TS declarations.
  run(pnpm, ["exec", "attw", archive, "--profile", "esm-only", "--no-definitely-typed", "--format", "ascii", "--no-color",
    "--exclude-entrypoints", ...assetEntries], {
    cwd: repoRoot, stdio: "inherit",
  });
  if (additions > 0) {
    const snapshot = JSON.stringify({ ...baseline, runtime, declarations: declared }, null, 2)
      .replace(/\[\n(\s*"[^"\n]+"(?:,\n\s*"[^"\n]+")*)\n\s*\]/g,
        (_, entries) => `[${entries.split("\n").map((line) => line.trim()).join(" ")}]`);
    writeFileSync(snapshotPath, snapshot + "\n");
    console.log(`Recorded ${additions} additive runtime and declaration entries in the package snapshot.`);
  }
  if (packTo) {
    mkdirSync(packTo, { recursive: true });
    copyFileSync(archive, join(packTo, pack.filename));
  }
} finally {
  rmSync(temporary, { recursive: true, force: true });
}
