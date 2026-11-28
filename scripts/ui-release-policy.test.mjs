import assert from "node:assert/strict";
import test from "node:test";
import { execFileSync } from "node:child_process";
import { assertUnpublished, npmView, releaseDetails, verifyReleaseSource, versionExists } from "./ui-release-policy.mjs";

const beta = releaseDetails("2.0.0-beta.1");
const repository = "RutgerSwirski/swirski-ui";
const sha = "a".repeat(40);
const pull = {
  merged: true, merge_commit_sha: sha,
  base: { ref: "main", repo: { full_name: repository } },
  head: { ref: beta.branch, repo: { full_name: repository } },
};
const source = { ref: "refs/heads/main", sha, repository, pull };

test("maps beta, release candidate and stable versions to explicit npm channels", () => {
  for (const version of ["2.0.0-beta.1", "2.0.0-beta.2", "2.0.0-beta.3"]) {
    assert.equal(releaseDetails(version, "beta").gitTag, `swirski-ui@${version}`);
  }
  assert.equal(releaseDetails("2.0.0-rc.1").tag, "next");
  assert.equal(releaseDetails("2.0.0-alpha.1").tag, "next");
  assert.equal(releaseDetails("2.0.0").tag, "latest");
});

test("rejects malformed versions and wrong dist-tags", () => {
  for (const version of ["v2.0.0", "02.0.0", "2.0.0-", "2.0.0-beta..1", "2.0.0-beta.01", "2.0.0-foo_bar", "2.0.0+build", "2.0.0-beta.1\n", "9007199254740992.0.0"]) {
    assert.throws(() => releaseDetails(version), /Invalid npm release version/);
  }
  assert.throws(() => releaseDetails("2.0.0-beta.1", "latest"), /must use the beta/);
  assert.throws(() => releaseDetails("2.0.0-rc.1", "beta"), /must use the next/);
  assert.throws(() => releaseDetails("2.0.0", "beta"), /must use the latest/);
});

test("requires a same-repository merged release PR at the approved main commit", () => {
  assert.doesNotThrow(() => verifyReleaseSource(beta, source));
  assert.throws(() => verifyReleaseSource(beta, { ...source, ref: "refs/heads/topic" }), /main/);
  assert.throws(() => verifyReleaseSource(beta, { ...source, sha: "b".repeat(40) }), /selected main commit/);
  assert.throws(() => verifyReleaseSource(beta, { ...source, pull: { ...pull, merged: false } }), /must be merged/);
  assert.throws(() => verifyReleaseSource(beta, { ...source, pull: { ...pull, head: { ...pull.head, ref: "release/swirski-ui-2.0.0-beta.2" } } }), /branch must match/);
  assert.throws(() => verifyReleaseSource(beta, { ...source, pull: { ...pull, head: { ...pull.head, repo: { full_name: "fork/ui" } } } }), /belong to this repository/);
});

test("blocks duplicate releases and fails closed when npm cannot be verified", () => {
  assert.equal(versionExists(beta.version, () => ["1.3.0"]), false);
  assert.throws(() => assertUnpublished(beta.version, () => [beta.version]), /already exists/);
  for (const result of [[], null, "1.3.0", [1]]) {
    assert.throws(() => assertUnpublished(beta.version, () => result), /valid package version list/);
  }
  assert.throws(() => npmView("@swirski/ui", "versions", () => { throw new Error("offline"); }), /Unable to verify/);
  assert.throws(() => npmView("@swirski/ui", "versions", () => "not json"), /Unable to verify/);
});

test("rejects an invalid combination before any mutation", () => {
  assert.throws(() => execFileSync(process.execPath, [
    "scripts/release-ui.mjs", "2.0.0-beta.1", "--tag", "latest", "--dry-run",
  ], { stdio: "pipe" }), (error) => {
    assert.match(error.stderr.toString(), /must use the beta/);
    return true;
  });
});
