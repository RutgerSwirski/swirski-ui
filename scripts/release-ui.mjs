#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { assertUnpublished, npmRegistry, releaseDetails } from "./ui-release-policy.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const packagePath = "packages/ui/package.json";
const packageJsonPath = join(root, packagePath);
const generatedArtifacts = [
  "apps/docs/content/generated-props.json", "apps/docs/public/llms.txt",
  "apps/docs/public/llms-full.txt", "apps/docs/public/registry.json", "apps/docs/public/r",
];

const string = { type: "string" };
const boolean = { type: "boolean" };
const { values: options, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    base: string, branch: string, tag: string, otp: string, publish: boolean,
    "dry-run": boolean, "no-publish": boolean, "no-push": boolean, "no-pr": boolean,
    "allow-branch": boolean, help: { ...boolean, short: "h" },
  },
});

try {
  if (options.help) {
    console.log(`Usage:
  pnpm release:ui <patch|minor|major|version> [--tag <tag>] [--dry-run] [--no-push|--no-pr]
  pnpm release:ui --publish [--tag <tag>] [--dry-run] [--no-push] [--otp <code>]

Exact versions support prereleases such as 2.0.0-beta.1 and 2.0.0-rc.1.
Beta uses beta, other prereleases use next, and stable uses latest.
Use the approved Publish Swirski UI workflow for real prerelease publication.
--allow-branch permits preparation and publish dry runs from a non-main branch.
--base and --branch override the release PR base and branch for preparation.`);
  } else {
    if (positionals.length > 1 || (options.publish ? positionals.length !== 0 : positionals.length !== 1)) {
      throw new Error("Specify one release version or bump, or use --publish by itself.");
    }
    if (options.publish && (options["no-publish"] || options["no-pr"] || options.base || options.branch)) {
      throw new Error("--publish cannot be combined with release PR options.");
    }
    if (!options.publish && options.otp) throw new Error("--otp is only used with --publish.");
    const manifest = JSON.parse(readFileSync(packageJsonPath, "utf8"));
    const branch = output("git", ["branch", "--show-current"]).trim();
    if (options.publish) publishCurrent(manifest.version, branch);
    else prepare(manifest, branch);
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}

function execute(command, args, capture = false) {
  const windows = process.platform === "win32" && ["npm", "pnpm"].includes(command);
  return execFileSync(windows ? `${command}.cmd` : command, args, {
    cwd: root, encoding: "utf8", stdio: capture ? "pipe" : "inherit", shell: windows,
  });
}

function output(command, args) {
  return execute(command, args, true);
}

function verifyCleanMain() {
  if (output("git", ["status", "--porcelain"]).trim()) throw new Error("Release requires a clean working tree.");
  execute("git", ["fetch", "origin", "main"]);
  if (output("git", ["rev-parse", "HEAD"]).trim() !== output("git", ["rev-parse", "origin/main"]).trim()) {
    throw new Error("Update your checkout to origin/main before preparing or publishing the release.");
  }
}

function prepare(manifest, currentBranch) {
  const version = bump(manifest.version, positionals[0]);
  const release = releaseDetails(version, options.tag);
  const branch = options.branch ?? release.branch;
  const base = options.base ?? "main";
  if (!currentBranch || (!options["allow-branch"] && (currentBranch !== "main" || base !== "main"))) {
    throw new Error("Prepare the release from main into main.");
  }
  if (release.prerelease && (branch !== release.branch || base !== "main")) {
    throw new Error(`Prerelease PRs must use ${release.branch} and target main.`);
  }
  assertUnpublished(version);
  if (options["dry-run"]) {
    console.log(`Dry run: prepare ${branch} into ${base} for @swirski/ui@${version} with npm tag ${release.tag}.`);
    return;
  }
  if (currentBranch === "main") verifyCleanMain();
  else if (output("git", ["status", "--porcelain"]).trim()) throw new Error("Release requires a clean working tree.");
  execute("git", ["check-ref-format", "--branch", branch]);
  execute("git", ["switch", "-c", branch]);
  writeFileSync(packageJsonPath, JSON.stringify({ ...manifest, version }, null, 2) + "\n");
  execute("pnpm", ["artifacts:update"]);
  execute("pnpm", ["build:ui"]);
  execute("pnpm", ["check:ui-package", "--skip-build"]);
  execute("git", ["add", packagePath, ...generatedArtifacts]);
  execute("git", ["commit", "-m", `Release @swirski/ui v${version}`]);
  if (!options["no-push"]) {
    execute("git", ["push", "-u", "origin", branch]);
    if (!options["no-pr"]) {
      const directory = mkdtempSync(join(tmpdir(), "swirski-release-"));
      const body = join(directory, "body.md");
      try {
        writeFileSync(body, `Prepare @swirski/ui@${version} for the \`${release.tag}\` dist-tag. Follow the [release runbook](docs/publishing.md) after merge.\n`);
        execute("gh", ["pr", "create", "--base", base, "--head", branch, "--title", `Release @swirski/ui v${version}`, "--body-file", body]);
      } finally {
        rmSync(directory, { recursive: true, force: true });
      }
    }
  }
}

function bump(currentVersion, requested) {
  if (!["patch", "minor", "major"].includes(requested)) return requested;
  if (!/^\d+\.\d+\.\d+$/.test(currentVersion)) throw new Error("Promote a prerelease by specifying the exact stable version.");
  let [major, minor, patch] = currentVersion.split(".").map(Number);
  if (requested === "major") [major, minor, patch] = [major + 1, 0, 0];
  if (requested === "minor") [minor, patch] = [minor + 1, 0];
  if (requested === "patch") patch++;
  return `${major}.${minor}.${patch}`;
}

function publishCurrent(version, branch) {
  const release = releaseDetails(version, options.tag);
  const dryRun = options["dry-run"];
  if (dryRun) {
    if (branch !== "main" && branch !== release.branch && !options["allow-branch"]) {
      throw new Error(`Run the dry run on main or ${release.branch}.`);
    }
  } else {
    if (release.prerelease) throw new Error("Publish prereleases using the approved Publish Swirski UI workflow.");
    if (branch !== "main") throw new Error("Publish from main.");
    verifyCleanMain();
    assertUnpublished(version);
    const tag = `refs/tags/${release.gitTag}`;
    if (output("git", ["tag", "--list", release.gitTag]).trim() ||
        output("git", ["ls-remote", "--tags", "origin", tag]).trim()) {
      throw new Error(`The release tag ${release.gitTag} already exists.`);
    }
  }
  const directory = mkdtempSync(join(tmpdir(), "swirski-release-"));
  try {
    execute("pnpm", ["build:ui"]);
    execute("pnpm", ["check:ui-package", "--skip-build", `--pack-to=${directory}`]);
    execute("npm", [
      "publish", join(directory, release.filename), "--access=public", `--registry=${npmRegistry}`,
      `--tag=${release.tag}`, "--ignore-scripts",
      ...(dryRun ? ["--dry-run"] : options.otp ? ["--otp", options.otp] : []),
    ]);
    if (dryRun) {
      console.log(`Dry run passed for @swirski/ui@${version} under ${release.tag}.`);
      return;
    }
    execute("git", ["tag", release.gitTag]);
    if (!options["no-push"]) execute("git", ["push", "origin", `refs/tags/${release.gitTag}`]);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}
