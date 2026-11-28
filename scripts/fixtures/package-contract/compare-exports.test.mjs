import assert from "node:assert/strict";
import test from "node:test";
import { compareExports } from "./compare-exports.mjs";

const snapshot = { web: [["Button", "Button"]], native: [["NativeButton", "NativeButton"]] };
const additions = { ...snapshot, web: [...snapshot.web, ["Progress", "Progress"]] };

test("requires explicit approval to record an additive export", () => {
  assert.throws(() => compareExports(snapshot, additions, "Runtime"), /unrecorded exports Progress/);
  assert.equal(compareExports(snapshot, additions, "Runtime", true), 1);
  assert.equal(compareExports(additions, additions, "Runtime"), 0);
});

test("rejects removals or display-name changes while recording additions", () => {
  assert.throws(() => compareExports(snapshot, { ...additions, native: [] }, "Runtime", true), /removed NativeButton/);
  assert.throws(() => compareExports(snapshot, { ...additions, web: [
    ["Button", "Renamed"], ["Progress", "Progress"],
  ] }, "Runtime", true), /changed Button/);
});

test("rejects changing a declaration export between type and value", () => {
  assert.throws(() => compareExports(
    { ".": [["Progress", "value"]] },
    { ".": [["Progress", "type"], ["ProgressProps", "type"]] },
    "Declaration",
    true,
  ), /changed Progress/);
});
