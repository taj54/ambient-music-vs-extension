# 📦 Changelog for Ambient Music VS Code Extension

All notable changes for each version of the Ambient Music extension.

---

## v2.4.1 2026-12-11

### Changed

- Merge pull request #66 from taj54/dependabot/npm_and_yarn/ws-8.23.1
- Merge pull request #65 from taj54/dependabot/npm_and_yarn/dev-dependencies-810c368e79
- Merge pull request #63 from taj54/renovate/pnpm-12.x
- Merge pull request #64 from taj54/renovate/taj54-universal-version-bump-1.x
- bump ws from 8.23.0 to 8.23.1
- bump glob
- Update Dependabot configuration for npm and GitHub Actions
- update taj54/universal-version-bump action to v1.7.2
- //github.com/taj54/ambient-music-vs-extension
- update pnpm to v12.29.0
- Merge pull request #62 from taj54/alert-autofix-3
- Potential fix for pull request finding 'CodeQL / Uncontrolled data used in path expression'
- Uncontrolled data used in path expression
- Merge pull request #58 from taj54/renovate/pnpm-12.x
- update pnpm to v12.28.0
- Merge pull request #57 from taj54/alert-autofix-3
- Uncontrolled data used in path expression
- Merge pull request #55 from taj54/renovate/pnpm-12.x
- update pnpm to v12.26.0
- Merge pull request #54 from taj54/renovate/pnpm-12.x
- update pnpm to v12.25.1
- Merge pull request #51 from taj54/renovate/taj54-universal-version-bump-1.x
- update taj54/universal-version-bump action to v1.7.0

### Fixed

- improve tag and release logic in tag-after-merge.yml

## v2.4.0 2026-11-27

### Changed

- minor update to patch

### Fixed

- resolve env context warning and YAML indentation in release workflow

## v2.3.0 2026-11-27

### Added

- bump version to 2.2.3 and enhance browser window management
- enhance YouTube player controls and update browser launch options

### Changed

- remove deprecated @types/glob and vscode-test devDependencies
- Merge pull request #47 from taj54/renovate/pnpm-12.x
- use allowBuilds in pnpm-workspace.yaml for pnpm 12
- test
- configure onlyBuiltDependencies in pnpm-workspace.yaml
- allow build script for esbuild
- allow build scripts for vsce-sign and ws native add-ons
- Build allowed
- update pnpm to v12
- exclude recently published packages from minimumReleaseAge
- Merge pull request #40 from taj54/renovate/sinon-22.x
- update dependency sinon to v22
- Merge pull request #38 from taj54/renovate/mocha-12.x
- Merge pull request #42 from taj54/renovate/utf-8-validate-6.x
- update dependency mocha to v12
- Merge pull request #37 from taj54/renovate/glob-14.x
- Merge pull request #41 from taj54/renovate/tsup-9.x
- update dependency glob to v14
- Merge pull request #36 from taj54/renovate/chai-6.x
- Merge pull request #34 from taj54/renovate/vscode-test-electron-3.x
- Merge pull request #33 from taj54/renovate/glob-9.x
- update dependency tsup to v9
- update dependency chai to v6
- update dependency @vscode/test-electron to v3
- Merge pull request #35 from taj54/renovate/vscode-vsce-4.x
- update dependency utf-8-validate to v6
- Merge pull request #30 from taj54/renovate/ws-8.x
- Merge pull request #29 from taj54/renovate/pnpm-10.x
- update dependency @vscode/vsce to v4
- Merge pull request #45 from taj54/renovate/softprops-action-gh-release-3.x
- Merge pull request #27 from taj54/renovate/mocha-11.x-lockfile
- Merge pull request #32 from taj54/renovate/actions-setup-node-7.x
- Merge pull request #28 from taj54/renovate/sinon-21.x-lockfile
- Merge pull request #31 from taj54/renovate/actions-checkout-7.x
- update dependency mocha to v11.8.0
- Merge pull request #24 from taj54/renovate/vscode-vsce-3.x-lockfile
- update dependency @vscode/vsce to v3.9.2
- Merge pull request #44 from taj54/renovate/pnpm-action-setup-6.x
- Merge pull request #26 from taj54/renovate/glob-11.x-lockfile
- update dependency @types/glob to v9
- Merge pull request #39 from taj54/renovate/node-26.x
- update dependency node to v26
- update dependency glob to v11.1.0
- Merge pull request #46 from taj54/renovate/taj54-universal-version-bump-1.x
- Merge pull request #25 from taj54/renovate/bufferutil-4.x
- update taj54/universal-version-bump action to v1
- update softprops/action-gh-release action to v3
- update pnpm/action-setup action to v6
- Merge pull request #23 from taj54/renovate/vscode-1.x-lockfile
- update actions/setup-node action to v7
- Merge pull request #22 from taj54/renovate/node-24.x-lockfile
- update actions/checkout action to v7
- update pnpm to v10.34.9
- update dependency sinon to v21.1.2
- Merge pull request #21 from taj54/renovate/tsup-8.x-lockfile
- update dependency bufferutil to v4.2.0
- update dependency @types/vscode to v1.146.0
- update dependency @types/node to v24.19.4
- update dependency tsup to v8.5.1
- Merge pull request #19 from taj54/renovate/ws-8.x-lockfile
- Merge pull request #18 from taj54/renovate/chai-5.x-lockfile
- update dependency @types/ws to v8.18.2
- update dependency @types/chai to v5.2.3
- Merge pull request #17 from taj54/renovate/configure
- Add renovate.json
- migrate VS Code Marketplace publishing to OIDC Trusted Publishing

### Fixed

- update dependency ws to v8.23.0

## v2.2.0 2026-11-20

### Added

- implement player synchronization and improve WebSocket handling for browser clients
- implement track management and improve WebSocket handling for better client communication
- update music SVG to enhance visual representation and add legacy support

### Changed

- bump version to 2.1.1

### Fixed

- update SVG dimensions for music icon and bump version to 2.1.2
- adjust SVG dimensions and viewBox for improved rendering of music icon

## v2.1.0 2026-11-19

### Added

- enhance volume control with mute functionality and visual feedback
- refactor WebSocketManager's trySendPlay method for improved retry logic
- update volume control UI and functionality with mute toggle
- add validation for video URL in extractVideoID function
- refactor playlist initialization and enhance loadPlaylistWhenReady to accept configured playlists
- remove open player button and related functionality from sidebar
- improve visibility handling in sidebar to manage player status updates
- change player to unmute by default and update related logging
- enhance extension initialization and player handling with autoPlay option
- update icon for Ambient Music extension to use SVG format
- enhance player controls and UI with updated styles and functionality
- unify play and pause buttons into a single control with dynamic state
- implement sidebar controller and enhance player status handling

### Fixed

- update workflow to compile extension instead of packaging

## v2.0.0 2026-11-19

### Added

- add packaging and installation scripts for VSIX extension

### Changed

- update README.md for clarity and organization
- update version to 1.6.3 in package.json
- update version to 1.6.2 and adjust local installation script
- improve server instance management and update package configuration
- remove unnecessary git_tag option
- change release trigger to 'created'
- update universal-version-bump to v0.14.0
- update version to 1.6.1
- //github.com/taj54/ambient-music-vs-extension
- change release trigger to published

## v1.6.0 2025-09-03

### Changed

- add ws to external dependencies
- Merge pull request #10 from taj54/version-bump/v1.5.2
- bump version to v1.5.2
- update universal-version-bump to v0.13.2
- bump version to 1.5.1

## v1.5.2 2025-09-03

### Changed

- update universal-version-bump to v0.13.2
- bump version to 1.5.1

## v1.5.0 2025-08-28

### Changed

- change release trigger to 'created'
- //github.com/taj54/ambient-music-vs-extension
- update release workflow

## v1.4.0 2025-08-28

### Changed

- add GitHub Actions workflow for tagging and releasing
- remove dist folder from .vscodeignore

## v1.3.15 2025-08-28

## v1.3.11 2025-08-28

### Added

- github action bot added

### Changed

- add unit tests for playlist filtering and management
- update build system to use tsup
- update test runner
- update dependencies
- use xvfb to run tests in github actions
- use pnpm instead of npm in test script
- //github.com/taj54/ambient-music-vs-extension
- remove old CI workflow; add new test workflow
- Merge pull request #5 from taj54/version/v1.3.10
- update CHANGELOG.md with v1.3.5
- bump version to v1.3.10
- update version bumping workflow
- Merge pull request #4 from taj54/release/v1.3.9
- bump version to v1.3.9
- Merge pull request #3 from taj54/feature/github-workflows
- npm cofig updated
- Merge pull request #2 from taj54/feature/github-workflows
- Merge pull request #1 from taj54/feature/github-workflows
- Add version bump workflow\"
- developer guide linked in readme file
- developer_guide to developer renamed
- security file added
- codeof conduct added
- deploy reverted
- ci updated
- 1.3.8
- ci/cd upgraded
- executable path updated
- updated windows
- update the ci flow
- allignment in changelog
- change log updated
- version updated for visibility
- keywords are updated
- change log updated
- minor file change and changelog updated
- v1.3.4
- v1.3.3
- V1.3.2
- v1.3.1

## v1.3.10 2025-08-28

### Added

- github action bot added

### Changed

- update version bumping workflow
- Merge pull request #4 from taj54/release/v1.3.9
- bump version to v1.3.9
- Merge pull request #3 from taj54/feature/github-workflows
- npm cofig updated
- Merge pull request #2 from taj54/feature/github-workflows
- Merge pull request #1 from taj54/feature/github-workflows
- Add version bump workflow\"
- developer guide linked in readme file
- developer_guide to developer renamed
- security file added
- codeof conduct added
- deploy reverted
- ci updated
- 1.3.8
- ci/cd upgraded
- executable path updated
- updated windows
- update the ci flow
- allignment in changelog
- change log updated
- version updated for visibility
- keywords are updated
- change log updated
- minor file change and changelog updated
- v1.3.4
- v1.3.3
- V1.3.2
- v1.3.1


## v1.3.5  2025-07-05

### ✨ Added
- **package.json**
   - Keywords enhanced for better visibility in vs code market place

## v1.3.4  2025-06-30

### ✨ Added

- **Enhanced README (v1.3.4)**
  - Expanded feature list and usage instructions.
  - Added developer-focused credits and YouTube creator acknowledgements.
  - New section for playlist JSON format.
  - Added visual marketplace badges.
  - Included `Developer Guide` link.

- **Dynamic Port Support**
  - Added support for using port `0` for dynamic allocation.
  - Prevents port conflicts and unsafe port issues.

- **Robust WebSocket Tab Tracking**
  - Replaced `globalState` with a singleton in-memory `TabState` for more reliable tracking.
  - Improved detection of manual vs. automatic tab closures.

- **`ensureTabConnected()` Utility**
  - Ensures WebSocket reconnection and tab relaunch only if needed.
  - Optional delay support.

### 🛠 Improved

- **Singleton Service Refactoring**
  - All core services now follow Singleton pattern: `serverManager`, `webSocketManager`, `playlistManager`, etc.
  - Reduced redundant service re-instantiation.

- **WebSocket Registration Flow**
  - Browser client registers on connect with `{ type: 'register', client: 'browser' }`.
  - Extension respects re-registration to prevent tab duplication.

- **Startup Flow Logic**
  - Prevents unnecessary tab openings when tab is already marked open.
  - Respects manual closure state to avoid auto-relaunching.

### 🐛 Fixed

- Fixed bug where `localhost:0` would cause browser to open invalid/unsafe ports.
- Prevented duplicate tab openings due to early misreported tab state.
- Play commands now gracefully abort when no client is connected.

### 🧹 Removed

- Deprecated use of `vscode.globalState` for tracking tab state.
- Removed legacy `markTabOpen`, `markTabClosed`, `isTabCurrentlyOpen()` helpers.

---

## v1.0.0  Initial Release

- 🎧 Auto-launches ambient YouTube music in an incognito Chrome tab.
- 🛰 WebSocket server to control playback from VS Code.
- 🔁 Automatic video rotation every 30 minutes.
- 🎮 Commands for play, pause, resume, close, and playlist control.
- 🛡 Lockfile prevents multiple VS Code instances from running server concurrently.

---

> For full usage details, see [README.md](./README.md).


