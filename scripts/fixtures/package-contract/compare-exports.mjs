import assert from "node:assert/strict";

export function compareExports(expected, actual, label, updateAdditions = false) {
  assert.deepEqual(Object.keys(actual).sort(), Object.keys(expected).sort(), `${label} namespaces changed`);
  let count = 0;
  for (const [entry, rows] of Object.entries(expected)) {
    const current = new Map(actual[entry].map((row) => [row[0], row]));
    for (const row of rows) {
      const [name] = row;
      assert.ok(current.has(name), `${label} ${entry}: removed ${name}`);
      assert.deepEqual(current.get(name), row, `${label} ${entry}: changed ${name}`);
      current.delete(name);
    }
    assert.ok(updateAdditions || current.size === 0,
      `${label} ${entry}: unrecorded exports ${[...current.keys()].join(", ")}. Review and run pnpm check:ui-package --update-additions.`);
    count += current.size;
  }
  return count;
}
