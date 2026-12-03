# Personal macOS builds

This fork builds unsigned macOS Apple Silicon (arm64) installers on GitHub-hosted runners. The build does not require an Apple Developer account or a personal GitHub token secret. GitHub supplies the job-scoped `GITHUB_TOKEN`.

## Build and download

- Push to `main`, open or update a PR targeting `main`, or manually run **Fork macOS arm64** under **Actions**.
- Download the `macos-arm64-<version>` artifact from the finished run. It contains a DMG, a ZIP, and `SHA256SUMS.txt`; artifacts expire after 14 days.
- The workflow verifies both archive formats and checksums. It does not launch the packaged app or replace the full upstream test suite.

## Save a versioned build

After committing and pushing your changes, create a unique tag whose version follows the current upstream base version:

```sh
git tag v0.1.13-custom.1
git push origin v0.1.13-custom.1
```

Use a new custom number for each build. The workflow builds that tag and uploads the installers to a **draft** GitHub Release. A rerun can replace assets on the same draft, but refuses to replace a published release. Draft releases are visible only to repository users with sufficient access.

The draft is intentional: the source still contains upstream branding. Before distributing a public build, replace the application name, icons, wordmarks, and other protected branding with your own, keep the license and attribution, and review [TRADEMARK.md](../../TRADEMARK.md). Then publish the reviewed draft from GitHub. See [LICENSE](../../LICENSE).

## First-time GitHub setup

1. Authenticate locally when ready to push. Cloning this public fork does not require authentication.
2. Push this workflow to your fork, then open its **Actions** tab and enable workflows if GitHub shows the fork-workflow consent screen.
3. Run **Fork macOS arm64** manually on the branch containing the workflow, or push to `main`. Manual dispatch is available after the workflow exists on the default branch.
4. The upstream CI and mobile fingerprint jobs are restricted to the upstream repository because they use its Blacksmith runners. This fork's desktop build uses the standard `macos-15` arm64 runner.

The built-in token needs repository content write permission only for the release job. An organization policy can restrict Actions or prevent release creation; check the failed run before changing permissions.

## Scope and updates

This change configures packaging only. `DO_NOT_TRACK` and `T3CODE_TELEMETRY_ENABLED` disable telemetry in the build environment; these environment variables are **not** baked into the installed app. Removing runtime telemetry and cloud integration requires separate source changes and runtime verification.

The packaging script is configured to use this fork's repository for its desktop update feed. Draft releases are not an automatic update channel. Runtime update behavior and all other outbound connections still need a separate review before treating this as a privacy-hardened build.

Keep this workflow as a separate change when merging upstream. After each update, check the package filters, `setup-ci-deps`, the desktop artifact command, and the archive paths. The first successful GitHub run and a local installation test are required to confirm the installer works. Unsigned builds can trigger macOS Gatekeeper checks.
