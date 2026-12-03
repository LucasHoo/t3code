# Personal macOS builds

This fork builds unsigned macOS Apple Silicon (arm64) installers on GitHub-hosted runners. The build does not require an Apple Developer account or a personal GitHub token secret. GitHub supplies the job-scoped `GITHUB_TOKEN`.

## Build and download

- Push to `main` or a `codex/**` development branch, open or update a PR targeting `main`, or manually run **Fork macOS arm64** under **Actions**.
- Download the `macos-arm64-<version>` artifact from the finished run. It contains a DMG, a ZIP, and `SHA256SUMS.txt`; artifacts expire after 14 days.
- Before packaging, the workflow typechecks the desktop, server, and web packages and runs focused privacy, local-authentication, and packaging tests. It then verifies both archive formats and checksums. It does not launch the packaged app or replace the full upstream test suite.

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

The runtime also disables product analytics, relay tracing, T3 Connect authentication and managed cloud connections, agent feedback uploads, and automatic desktop/server updates. The limits are built into the fork; build-time environment variables are not the enforcement mechanism. The desktop bootstrap requires macOS arm64. Direct LAN/private-network/SSH access and model-provider connections remain available. See [Privacy in this personal build](../user/telemetry.md).

The packaging script is configured to use this fork's repository for its desktop update feed. Draft releases are not an automatic update channel. Automatic updates are disabled by the built-in policy. Install subsequent versions manually; provider traffic and explicitly configured diagnostic exporters are separate from the disabled T3 services.

Keep this workflow as a separate change when merging upstream. After each update, check the package filters, `setup-ci-deps`, the desktop artifact command, and the archive paths. The first successful GitHub run and a local installation test are required to confirm the installer works. Unsigned builds can trigger macOS Gatekeeper checks.
