# Changelog

See [GitHub Releases](https://github.com/NetchX/Netch/releases) for every version and checksum.

## 2.1.5

- Fixed global Mux being enabled when opening core settings, and preserved per-node Mux settings during subscription updates.
- Improved importing, sharing and config generation for TLS, REALITY, ECH and Hysteria2 certificate pinning.
- Fixed UDP routing, connection tracking and relay resource cleanup in Process mode.
- TUN mode now uses the baseline x64 build of tun2socks, supporting CPUs without AVX2.
- Updated sing-box to `1.14.8` and NetFilter SDK to `1.7.9.8`.

## 2.1.4

- In-app updates preserve local cores newer than the bundled versions, including `libcronet.dll` for sing-box.
- Downloads checks the packet capture driver and Visual C++ v14 (x64) runtime before probing or updating pcap2socks.

## 2.1.3

- Bundled mode rules now use JSON and migrate the old text rules after an update.
- Downloads shows extraction, verification and replacement progress, and restores replaced files if installation fails.
- Added GitHub mirror presets to Settings and fixed clipping in About, Downloads and the node list.

## 2.1.2

See the [2.1.2 Release](https://github.com/NetchX/Netch/releases/tag/2.1.2).

## 2.1.1

See the [2.1.1 Release](https://github.com/NetchX/Netch/releases/tag/2.1.1).
