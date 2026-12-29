# Changelog

See [GitHub Releases](https://github.com/NetchX/Netch/releases) for every version and checksum.

## 2.3.1

- Open **Background tasks** in the title bar to track subscriptions, downloads, rule syncs, update checks and latency tests from any page. Pause or resume downloads, stop a latency test, or select a task name to open its page.
- Startup and scheduled refreshes now download, parse and match subscription nodes in the background. Automatic connections can use saved nodes immediately. When Netch is hidden in the tray, failed subscription updates generate one summary notification.
- The node list updates changed rows while preserving filters, sorting, scroll position and selections for nodes that remain. Fixed an issue that could cause node deletions or bulk core assignments to be lost during a refresh.
- Retry only failed subscriptions, or retry a failed save without downloading the nodes again. Retrying an interrupted rule sync skips files already written.
- Updated bundled Mihomo to `1.19.36`. New on-demand installations use sing-box `1.14.12` and Xray `26.12.22`. Updated outbound and multiplexing settings for the new Xray configuration format.

## 2.3.0

- Search and select multiple modes and an exit node when creating a scene. Drag process modes between groups and set their matching priority separately.
- Assign separate routes to process modes, choose different exits for TCP and UDP, or add one front proxy per route. These features require all routes to use a single compatible Mihomo core.
- Test routes in the scene editor to see TCP latency and UDP NAT type without changing the results in your node list.
- Netch checks for app, core and mode rule updates every 24 hours by default. Checks follow your chosen interval even while Netch is in the system tray.
- Improved SNI and CA certificate validation for NaiveProxy. Imports skip nodes with conflicting TLS settings. Netch prevents saving or sharing certificates mixed with private keys or other text.
- New installations of sing-box use `1.14.10`.

## 2.2.0

- Both packages now ship with Mihomo as the only preinstalled proxy core to reduce download size. Install Xray or sing-box from Downloads or confirm the download when you first connect to a node that needs it. Uninstalling a core keeps your nodes and settings.
- Added imports for SIP008, sing-box, Xray and WireGuard configurations. Imports now explain why nodes were skipped. Subscription refreshes better preserve nodes, certificate verification and transport settings.
- Added DNS over TLS and DNS over HTTPS for outbound lookups. Fixed handling of IPv6 addresses and case-sensitive DoH paths. DNS lookups now ignore unrelated records.
- The Nodes page uses your default latency test method. You can choose another method for a single test without changing the default.
- Fixed line ending differences being mistaken for local edits to custom mode rules. Sync now retains the last verified copy for comparison.

## 2.1.6

- Set a default User-Agent for subscriptions, save favorites or override it per subscription. The setup wizard now replaces nodes only after saving succeeds.
- Outbound DNS now supports custom ports over UDP and TCP. Fixed NAT and connectivity tests using the wrong resolver for direct SOCKS5 connections.
- TUN mode now bypasses the IP used to connect to the proxy. Xray XHTTP nodes continue to use the SNI name when Host is blank.
- Improved loading and bulk editing of large rule lists and removed duplicates. Added ChatGPT / Codex process rules and extended Unity Hub rules to cover the licensing client and Package Manager.
- Driver removal now stops the NetFilter service and verifies that it was unregistered before deleting the driver file. Improved path checks when extracting app updates.
- Updated Mihomo to `1.19.35` and sing-box to `1.14.9`. Refreshed the PAC rules and included the direct domain list.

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
