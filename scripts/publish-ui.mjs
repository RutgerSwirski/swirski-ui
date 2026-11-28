import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { appendFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { assertUnpublished, npmRegistry, npmView, packageName, releaseDetails, verifyReleaseSource, versionExists } from "./ui-release-policy.mjs";

const env = process.env;
const action = process.argv[2];
const release = releaseDetails(env.RELEASE_VERSION);
const sha = env.RELEASE_SHA;
const tagRef = `refs/tags/${release.gitTag}`;
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const output = (values) => appendFileSync(env.GITHUB_OUTPUT, Object.entries(values).map(([name, value]) => `${name}=${value}\n`).join(""));

assert.equal(env.GITHUB_ACTIONS, "true", "Run this helper in the release workflow.");
assert.equal(env.GITHUB_REF, "refs/heads/main", "Run the release workflow on main.");
assert.ok(sha?.length === 40 && /^[a-f0-9]+$/.test(sha), "Expected the exact main commit SHA.");
git("merge-base", "--is-ancestor", sha, env.GITHUB_SHA);

const manifest = JSON.parse(git("show", `${sha}:packages/ui/package.json`));
assert.equal(manifest.name, packageName);
assert.equal(manifest.version, release.version, "The selected commit has a different package version.");

function remoteTag() {
  const lines = git("ls-remote", "--tags", "origin", tagRef, `${tagRef}^{}`);
  // Annotated tags include both the tag object and the peeled commit.
  const refs = new Map(lines.split("\n").map((line) => line.split("\t").reverse()));
  return refs.get(`${tagRef}^{}`) ?? refs.get(tagRef) ?? null;
}

function publishedIntegrity() {
  return npmView(`${packageName}@${release.version}`, "dist.integrity");
}

if (action === "source") {
  const pull = JSON.parse(readFileSync(process.argv[3], "utf8"));
  verifyReleaseSource(release, { ref: env.GITHUB_REF, sha, repository: env.GITHUB_REPOSITORY, pull });
  assertUnpublished(release.version);
  assert.equal(remoteTag(), null, "The release Git tag already exists.");
  output({ tag: release.tag, filename: release.filename });
} else if (action === "artifact" || action === "publish") {
  const archive = join(env.RELEASE_DIRECTORY, release.filename);
  const packageJson = JSON.parse(execFileSync("tar", ["-xOzf", archive, "package/package.json"], { encoding: "utf8" }));
  assert.equal(packageJson.name, packageName);
  assert.equal(packageJson.version, release.version);
  const integrity = `sha512-${createHash("sha512").update(readFileSync(archive)).digest("base64")}`;
  if (action === "artifact") {
    output({ integrity });
  } else {
    assert.equal(integrity, env.RELEASE_INTEGRITY, "The tarball differs from the validated artifact.");
    if (versionExists(release.version)) {
      assert.ok(Number(env.GITHUB_RUN_ATTEMPT) > 1, "This version has already been published.");
      assert.equal(publishedIntegrity(), integrity, "The registry version differs from this run's archive.");
      console.log("The validated archive is already published. Continue to tagging.");
    } else {
      assert.equal(remoteTag(), null, "The release Git tag already exists.");
      execFileSync("npm", [
        "publish", archive, `--registry=${npmRegistry}`, "--access=public", "--ignore-scripts",
        `--tag=${release.tag}`,
      ], { stdio: "inherit" });
    }
  }
} else if (action === "tag") {
  assert.match(env.RELEASE_INTEGRITY ?? "", /^sha512-[\w+/]+=*$/);
  assert.equal(publishedIntegrity(), env.RELEASE_INTEGRITY, "npm did not return the validated archive integrity.");
  const existing = remoteTag();
  if (existing) {
    assert.equal(existing, sha, "The release Git tag points at another commit.");
    console.log(`${release.gitTag} already points at ${sha}.`);
  } else {
    git("tag", release.gitTag, sha);
    git("push", "origin", tagRef);
  }
} else {
  throw new Error("Expected source, artifact, publish or tag.");
}
