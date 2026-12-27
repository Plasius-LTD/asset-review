# Changelog

## Unreleased

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.4.0] - 2026-12-27

- **Added**
  - (placeholder)

- **Changed**
  - Breaking input change for the next pre-1.0 minor release (#48).
    Standard review captures now use `@plasius/asset-contracts@0.9.0` and
    throw `RangeError` for invalid dimensions. Supply positive safe integers
    in pixels or omit either argument to use its default.

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.3.4] - 2026-12-13

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-12-13). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.3.3] - 2026-12-06

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-12-06). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.3.2] - 2026-11-22

- Consume the verified upstream security releases from the weekly dependency rollout; retain existing runtime contracts.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.3.1] - 2026-11-22

- Refresh supported npm dependency and security tooling baselines; preserve runtime API contracts (weekly maintenance, 2026-11-22).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.3.0] - 2026-10-28

- **Added**
  - Canonical four-view candidate review and explicit human-confirmation helpers,
    composed with the published ranker assurance policy. Preserve independent
    hard gates, immutable evidence, bounded diagnostics and exact replay detection.

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.2.0] - 2026-10-23

- **Added**
  - Validate and freeze provider-neutral AI/human review reports with canonical
    asset identity, captures, evidence references, source metadata, UTC timestamps
    and derived blocking/pass/readiness disposition. Reuse published
    `@plasius/asset-contracts@0.4.6`; readiness still requires separate human approval.

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.9] - 2026-10-18

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-18).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.8] - 2026-10-11

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-11).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.7] - 2026-10-04

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-04).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.6] - 2026-09-28

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-09-28).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.5] - 2026-08-31

- **Added**
  - (placeholder)

- **Changed**
  - Enabled exact-head manual CI dispatch for reviewed release validation.
  - (placeholder)

- **Fixed**
  - Disabled package-manager caching on self-hosted CI to prevent cache-save
    cleanup stalls from blocking the validation queue.
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.4] - 2026-08-30

- **Added**
  - (placeholder)

- **Changed**
  - Kept CI on approved self-hosted runners while moving npm publication to a GitHub-hosted trusted-publishing job pinned to Node 24.18 LTS.
  - Bound publication to the exact prepared `main` commit after successful push-triggered CI.

- **Fixed**
  - (placeholder)

- **Security**
  - Removed the administrative contributor registry from the public source and package boundary and added fail-closed Git-index and tarball checks.
  - Refreshed vulnerable transitive build-tool dependencies used by local and CI validation.
  - Added a fail-closed npm 11.5.1-or-newer OIDC guard and denied fork PR code access to self-hosted CI.

## [0.1.3] - 2026-06-28

- **Added**
  - (placeholder)

- **Changed**
  - Refreshed development dependency baselines to `@types/node@26.0.1` and `eslint@10.6.0`.

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.2] - 2026-06-22

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.1] - 2026-06-21

- Scaffolded @plasius/asset-review for the unified AI asset pipeline.
- Corrected scaffold documentation to identify the asset-review package and ADR 0084 accurately.


[0.1.1]: https://github.com/Plasius-LTD/asset-review/releases/tag/v0.1.1
[0.1.2]: https://github.com/Plasius-LTD/asset-review/releases/tag/v0.1.2
[0.1.3]: https://github.com/Plasius-LTD/asset-review/releases/tag/v0.1.3
[0.1.4]: https://github.com/Plasius-LTD/asset-review/releases/tag/v0.1.4
[0.1.5]: https://github.com/Plasius-LTD/asset-review/releases/tag/v0.1.5
[0.1.6]: https://github.com/Plasius-LTD/asset-review/releases/tag/v0.1.6
[0.1.7]: https://github.com/Plasius-LTD/asset-review/releases/tag/v0.1.7
[0.1.8]: https://github.com/Plasius-LTD/asset-review/releases/tag/v0.1.8
[0.1.9]: https://github.com/Plasius-LTD/asset-review/releases/tag/v0.1.9
[0.2.0]: https://github.com/Plasius-LTD/asset-review/releases/tag/v0.2.0
[0.3.0]: https://github.com/Plasius-LTD/asset-review/releases/tag/v0.3.0
[0.3.1]: https://github.com/Plasius-LTD/asset-review/releases/tag/v0.3.1
[0.3.2]: https://github.com/Plasius-LTD/asset-review/releases/tag/v0.3.2
[0.3.3]: https://github.com/Plasius-LTD/asset-review/releases/tag/v0.3.3
[0.3.4]: https://github.com/Plasius-LTD/asset-review/releases/tag/v0.3.4
[0.4.0]: https://github.com/Plasius-LTD/asset-review/releases/tag/v0.4.0
