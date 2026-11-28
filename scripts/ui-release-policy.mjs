import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

export const packageName = "@swirski/ui";
export const npmRegistry = "https://registry.npmjs.org/";

export function releaseVersion(version) {
  const match = typeof version === "string" &&
    /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([\da-zA-Z-]+(?:\.[\da-zA-Z-]+)*))?$/.exec(version);
  const prerelease = match && match[4]?.split(".");
  if (!match || match[0] !== version || match.slice(1, 4).some((part) => !Number.isSafeInteger(Number(part))) ||
      prerelease?.some((part) => /^0\d+$/.test(part))) {
    throw new Error(`Invalid npm release version "${version}". Use x.y.z or x.y.z-prerelease.`);
  }
  return { version, prerelease: prerelease ?? [] };
}

export function releaseDetails(version, requestedTag) {
  const { prerelease } = releaseVersion(version);
  const tag = prerelease.length ? (prerelease[0] === "beta" ? "beta" : "next") : "latest";
  if (requestedTag !== undefined && requestedTag !== tag) {
    throw new Error(`Version ${version} must use the ${tag} npm dist-tag. Received ${requestedTag}.`);
  }
  return {
    version, tag, prerelease: Boolean(prerelease.length),
    branch: `release/swirski-ui-${version}`,
    gitTag: `swirski-ui@${version}`,
    filename: `swirski-ui-${version}.tgz`,
  };
}

export function verifyReleaseSource(release, { ref, sha, repository, pull }) {
  assert.equal(ref, "refs/heads/main", "Run the workflow on main.");
  assert.ok(sha?.length === 40 && /^[a-f0-9]+$/.test(sha), "Expected the exact main commit SHA.");
  assert.ok(pull.merged, "The release PR must be merged.");
  assert.equal(pull.merge_commit_sha, sha, "The release PR must have produced the selected main commit.");
  assert.equal(pull.base?.ref, "main", "The release PR must target main.");
  assert.equal(pull.base?.repo?.full_name, repository, "The release PR must target this repository.");
  assert.equal(pull.head?.repo?.full_name, repository, "The release branch must belong to this repository.");
  assert.equal(pull.head?.ref, release.branch, "The merged release branch must match the package version.");
}

export function npmView(specifier, field, command = execFileSync) {
  const npm = process.platform === "win32" ? "npm.cmd" : "npm";
  try {
    return JSON.parse(command(npm, [
      "view", specifier, field, "--json", "--prefer-online", `--registry=${npmRegistry}`,
    ], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], shell: process.platform === "win32" }));
  } catch (error) {
    throw new Error(`Unable to verify ${specifier} ${field} with npm.`, { cause: error });
  }
}

export function versionExists(version, view = npmView) {
  const versions = view(packageName, "versions");
  if (!Array.isArray(versions) || !versions.length || versions.some((entry) => typeof entry !== "string")) {
    throw new Error("npm did not return a valid package version list.");
  }
  return versions.includes(version);
}

export function assertUnpublished(version, view) {
  if (versionExists(version, view)) {
    throw new Error(`${packageName}@${version} already exists on npm.`);
  }
}
