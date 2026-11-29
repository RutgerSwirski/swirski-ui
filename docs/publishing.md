# Publishing Swirski UI

## Release channels

| Version | npm dist-tag | Installation after publication |
| --- | --- | --- |
| `2.0.0-beta.1`, `2.0.0-beta.2`, `2.0.0-beta.3` | `beta` | `npm install @swirski/ui@beta` |
| `2.0.0-rc.1` and other prereleases | `next` | `npm install @swirski/ui@next` |
| `2.0.0` and other stable versions | `latest` | `npm install @swirski/ui` |

The npm registry reported `@swirski/ui@1.3.0` under `latest` when preparing Beta 1. Publish the beta under `beta` to preserve that default. The Swirski CLI has its own independent release version.

Prepare release PRs from a clean, updated `main`. Pass an exact npm version for a prerelease. Omit SemVer build metadata because npm normalises it out of the published version. Stable releases also accept `patch`, `minor` or `major`. The workflow verifies the package version against the merged `release/swirski-ui-<version>` branch name.

```sh
pnpm release:ui 2.0.0-beta.2 --tag beta --dry-run
pnpm release:ui --publish --tag beta --dry-run
```

The first command previews PR preparation. The second builds and validates the current branch's tarball and runs npm's publish dry run. Use the matching release branch or `main`. Stable releases can still be published explicitly with `pnpm release:ui --publish` on updated `main`. Use the protected workflow for prereleases.

## One-time setup

1. In GitHub, open **Settings → Environments** for `RutgerSwirski/swirski-ui`. Create `npm-publish`, add required reviewers and restrict deployment to the `main` branch. Enable prevention of self-review if another maintainer can approve the deployment.
2. On npmjs.com, open **Settings → Trusted Publisher** for `@swirski/ui`. Choose **GitHub Actions**, enter owner `RutgerSwirski`, repository `swirski-ui`, workflow filename `publish-ui.yml` and environment `npm-publish`. Allow direct `npm publish`. The workflow uses GitHub-hosted runners and grants OIDC permission only to the publishing job. npm generates provenance through trusted publishing. [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/)

## Publish Beta 1 after approval

1. Merge the release PR into `main` after its checks pass. Record the PR number and its full merge or squash commit SHA on `main`. Merging triggers the normal CI workflow.
2. Open **Actions → Publish Swirski UI → Run workflow**. Select the `main` ref and enter `version=2.0.0-beta.1`, the merged `release_pr` number, and its full `release_sha`. Leave **Publish** unchecked for a rehearsal that runs checks, produces the validated archive and performs an npm dry run. This verifies packaging before the approved run.
3. Dispatch the same workflow with **Publish** checked. The source check verifies the merged release PR, version, ancestry and registry availability. The workflow reruns the complete CI suite, checks Metro, and uploads the exact validated archive for publication. Review those results and approve the `npm-publish` deployment. The publishing job verifies the archive's integrity and publishes it under `beta`. The tagging job verifies npm's integrity and creates `swirski-ui@2.0.0-beta.1` at the approved SHA.

The equivalent approved dispatch can be started with:

```sh
gh workflow run publish-ui.yml --ref main \
  -f version=2.0.0-beta.1 -f release_pr=<PR_NUMBER> \
  -f release_sha=<FULL_MERGE_SHA> -f publish=true
```

### Recover after npm succeeds

If the Git tag job fails, rerun **failed jobs** on the original workflow. The tag job reads npm's integrity, checks the target SHA and creates the missing tag. It also accepts an existing tag at the same SHA. If npm accepted the tarball but the publish step failed before reporting success, rerun failed jobs on that same workflow. The attempt may continue only if npm reports the archived integrity. Use the original run while its validated artifact is retained. A fresh run fails on an existing npm version.

If the original run can no longer be rerun, recover the tag manually only after matching npm provenance or the original validated artifact's SHA-512 to the merged release commit. Check for an existing conflicting tag before pushing. Keep the version immutable.

## Post-publication checks

```sh
npm view @swirski/ui dist-tags
npm view @swirski/ui@beta version
npm view @swirski/ui@latest version
```

Confirm `beta` resolves to `2.0.0-beta.1` and `latest` continues to resolve to `1.3.0`. Check the npm provenance against the SHA under `swirski-ui@2.0.0-beta.1`. In a fresh React project outside the monorepo, install using both `npm install @swirski/ui@beta` and `npm install @swirski/ui@2.0.0-beta.1`. Confirm root and native imports, declarations, component CSS, optional reset and fonts, then build and hydrate a basic Next.js route. You can check the independent install's package entry paths before starting the app:

```sh
node --input-type=module -e 'for (const entry of ["", "/native", "/styles.css", "/reset.css", "/fonts.css"]) console.log(import.meta.resolve("@swirski/ui" + entry))'
git ls-remote origin 'refs/tags/swirski-ui@2.0.0-beta.1'
```

### Downstream smoke test

Run these in throwaway branches of Swirski Studio and swirski.dev with the published beta pinned.

- **Both sites.** Build and typecheck. Confirm the lockfile uses the beta tarball, the package CSS is loaded once, local styles win where expected, and shared links and keyboard focus work on desktop and mobile. Check light and dark modes, motion preferences, form submission, and the absence of hydration warnings.
- **Swirski Studio.** Verify the public catalogue and remake form, then the admin's select, modal, editing and preview workflows. Use a test environment for submissions and writes.
- **swirski.dev.** Verify navigation, portfolio and case-study routes, and contact interactions. Check hero motion and decorative elements at mobile widths and under reduced motion. Exercise the contact form with a test recipient or mocked delivery.
