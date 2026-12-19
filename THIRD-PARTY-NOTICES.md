# Third-Party Notices and Attribution

**Last reviewed:** 20 December 2026

## Current source review

The inspected No Slop Allowed dashboard and Node.js linter are standalone source files. No third-party JavaScript libraries, remote fonts, analytics scripts, or external runtime packages were identified in those inspected files. This is a source-level observation, not a guarantee about every historical commit, fork, or future release.

## External platforms and runtimes

- **GitHub:** Hosts the repository and processes account and contribution data under GitHub's own terms and privacy notice.
- **ChatGPT and other AI platforms:** Their terms and privacy notices govern conversations where users supply No Slop Allowed instructions.
- **Node.js:** A user-installed runtime needed for the local linter. It is distributed under its own license terms.

## Attribution rules for future additions

Before adding a dependency, font, icon, image, code snippet, dataset, or other third-party asset:

1. Record its name, version, author or project, source URL, and exact license.
2. Confirm the license permits the intended use and redistribution.
3. Preserve required copyright, license, and notice text.
4. Add the item to the register below.
5. Do not copy assets with unclear ownership or incompatible terms.
6. Do not imply endorsement by an upstream project.

## Dependency and asset register

| Item | Version | Source | License/status |
| --- | --- | --- | --- |
| Node.js runtime | User-installed version | https://nodejs.org/ | External runtime, not bundled |
| Browser APIs | Browser-provided | Browser vendor | Platform-provided, no separate package |
| Third-party runtime libraries in inspected dashboard/linter | None identified | Source review | Recheck before release |

## Reporting an attribution issue

Report suspected missing attribution or incompatible licensing through the repository's issue process. Do not include confidential information in a public issue.
