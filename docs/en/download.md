# Download Netch

Latest version: [`2.3.1`](https://github.com/netchx/netch/releases/tag/2.3.1)

[Download from GitHub Releases](https://github.com/NetchX/Netch/releases/latest)

## Packages

| Package | Runtime | Best for |
| --- | --- | --- |
| [**Self-contained**](https://github.com/netchx/netch/releases/download/2.3.1/Netch-2.3.1-winui-x64-self-contained.7z) | Includes .NET 10 and Windows App SDK | Most users; no extra runtime |
| [**Framework-dependent**](https://github.com/netchx/netch/releases/download/2.3.1/Netch-2.3.1-winui-x64-framework-dependent.7z) | Requires .NET 10 Runtime (x64) | Systems that already have the runtime |

Both `.7z` archives include Mihomo. Install Xray or sing-box from Downloads or confirm the download on first use. For offline installation, see the [FAQ](./guide/faq.md).

## Requirements

| Item | Requirement |
| --- | --- |
| System | Windows 10 1809+ / Windows 11 x64 |
| Permissions | Administrator |
| Process mode | Windows BFE service |
| Share mode | Npcap and Visual C++ v14 (x64) |
| Framework-dependent package | .NET 10 Runtime (x64) |

## Install

1. Download the package.
2. Extract it completely and keep the directory structure.
3. Run `Netch.App.exe` as administrator.
4. Import nodes and create a scene.

Do not run Netch directly from the archive or copy `Netch.App.exe` out of its directory.

## Verify and update

If you are upgrading from 2.3.1, the old client may still hit GitHub API limits. Cancel any unverified download. [Check what a signed update verifies](./guide/faq.md#why-was-an-update-blocked).

Each Release page includes SHA256 hashes for both archives. For a manual update, extract to a new folder and copy `mode/` and `data/` from the old installation.

When updating from `2.0.0` in the app, install `2.1.1` first.
