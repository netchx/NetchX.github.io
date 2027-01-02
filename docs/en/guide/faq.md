# FAQ

## Why does Netch need administrator permissions?

Process mode loads the selected driver, TUN mode creates a virtual network adapter, and Web Proxy changes the system proxy. These operations require elevation.

## What if my settings are missing or an update is interrupted?

**2.3.1 and earlier** — If the main settings file is missing, close Netch and back up the entire `data` folder. Copy a valid `settings.json.bak` to `settings.json` before restarting Netch.

**Development builds (unreleased)**

- If the main file is missing or corrupt, Netch tries to restore it from `data/settings.json.bak`. Damaged files get a `.corrupt.timestamp` suffix. If another program has locked a file, close that program and restart Netch.
- If your download history looks empty or a mode or PAC update reports a cache read error, close any program holding the file open. Then reopen Downloads or retry the update. You can leave the history and rule manifests in place.
- The updater in development builds tries to restore the previous files if file replacement or process creation fails. Automatic rollback is not guaranteed after a power loss, forced shutdown of the installer or a crash of the new process. If rollback is incomplete, keep the backup folder shown in the error, check `data/update-error.log` and extract a full release into a new folder before moving your data.
- If Windows temporarily fails to restore the system proxy, Netch keeps the recovery record and retries on startup or before taking over the proxy again. To clear the proxy and PAC manually, use the maintenance action in Settings.

## Which Windows versions are supported?

Netch targets Windows 10 1809 x64 or later, including Windows 11 x64. Use a [Windows version supported by .NET 10](https://github.com/dotnet/core/blob/main/release-notes/10.0/supported-os.md). ARM64 devices cannot load the bundled x64 drivers.

A user on Windows 10 20H2 reported an `Unknown Hard Error` at startup with both packages ([#1262](https://github.com/netchx/netch/issues/1262)). If you see the same error, update Windows and try again.

## Why does the same subscription work in another client but show no nodes in Netch?

If only some nodes are missing, select the subscription on the **Nodes** page to see why. Search for `Skipped` in `logging/application.log` to find the share link line number or YAML or JSON entry number, along with the protocol and field. Keep your subscription URL, passwords and keys private.

For invalid values, check for port `0` or conflicting values of repeated parameters such as `type` and `path`. Netch supports UDP over TCP (UoT) version 2. If a link explicitly requires version 1, ask the provider for a compatible configuration.

Use `true`, `false`, `1` or `0` for switches such as TrustTunnel’s `health-check` and ShadowQUIC’s `zero-rtt`. If the link uses several names for the same switch, their values must agree.

If the file only lists remote `proxy-providers`, add the provider’s node list URL as a separate subscription. Web pages and sign-in links cannot serve as nodes. Anonymous HTTP and HTTPS proxies in subscription text need an explicit port, such as `https://proxy.example:443`.

Some providers return different formats depending on the [User-Agent](./getting-started.md#subscription-user-agent). Edit the subscription on the **Nodes** page and choose a preset or enter the value your provider recommends, such as `clash-verge/v2.5.10` or `v2rayN/7.25.6`. Save and refresh the subscription.

## Why did nodes disappear after a refresh, or why do I still see the old list?

Netch keeps the old list if the provider returns a partial response (HTTP 206), a web page or a subscription with no usable nodes. Check the subscription URL and expiration date, then refresh again.

If some nodes import successfully, the group updates to contain only those nodes. A damaged SSD entry or an invalid port does not prevent other valid entries from importing.

Nodes in different subscriptions have separate local IDs. If the provider reorders nodes with the same name, Netch uses their connection settings to preserve scene assignments and custom core choices where possible. If there is no unique match, select the node again in the scene.

## Process mode fails to start. What should I check?

Check **Settings → Network → Process mode** for warnings. Make sure the Windows BFE service is running and check whether security software blocked the selected driver or its components.

## Why are apps still offline after I disconnect WinDivert?

WinDivert protection may still be blocking direct connections. Reopen Netch from the same folder and reconnect with WinDivert. Close protected apps before switching back to NetFilter.

To allow direct connections, select **Settings → Network → End WinDivert protection** and confirm. This can expose your IP address.

## Anti-cheat software reports netfilter2.sys as incompatible. What should I do?

The first time you use NetFilter in Process mode, Netch may install and register `netfilter2.sys` in the Windows drivers directory. Disconnecting does not uninstall the driver. Some anti-cheat services, such as Riot Vanguard, treat it as incompatible software and show `VAN: INCOMPATIBLE SOFTWARE`.

- Netch does not provide a way to bypass anti-cheat checks and cannot guarantee compatibility with every anti-cheat service.
- If you no longer use NetFilter, run "Uninstall NF driver service" from the maintenance actions in Settings, then restart Windows.
- Switching to TUN or Web Proxy mode does not guarantee that anti-cheat checks will pass. Follow the game's and anti-cheat service's official guidance.
- Related report: [#1218](https://github.com/NetchX/Netch/issues/1218)

## Does TUN mode support older CPUs?

Yes. TUN mode uses the baseline x64 build of tun2socks and does not require AVX2.

## What does Share mode require?

Npcap and the Microsoft Visual C++ v14 (x64) runtime. The Downloads page checks these dependencies before probing or updating pcap2socks.

## How do I set routes for a scene or different processes?

Starting with 2.3.0, you can give each Process mode its own route and select separate TCP and UDP exits.

When creating a scene, select the modes and an exit node, then open **Routing and front proxy**. Editing an existing scene opens the same route editor directly. Click a route title or pencil icon to set that group's front proxy, exit node, and TCP/UDP routes. The card marked **Default** also lets you set DNS separately. Click a mode row to move it to another route group or give it independent settings; non-process modes always follow the default route. Route grouping and matching order are independent, so use **Priority** to reorder modes separately. [See an example](./getting-started.md#scene-routes).

## Why does a route fail when both nodes work separately?

A successful test from this PC to each node does not confirm that the front proxy can connect to the exit. In **Edit scene → Test route**, results appear below the corresponding route card. If a full chained TCP test fails, Netch also checks the front proxy separately. That front-only latency is shown for diagnosis only and does not measure the whole route. If the front works but the chained session fails, check whether it can reach the exit's host and port and complete the protocol handshake. Try a front proxy on a different network or ask the provider whether chaining is supported. Netch does not silently bypass the front proxy.

## Why do per-process route scenes require Mihomo? What should I do if a node becomes invalid?

Scenes with independent routes or front proxies run on one compatible Mihomo core. Every node in the scene must work with that core; you cannot mix in sing-box, Xray or different custom cores. If a route references an invalid node, select a valid node in the scene editor before starting the scene.

## Which package should I download?

Choose the self-contained package first; it requires no external runtime. The framework-dependent package is smaller but requires .NET 10 Runtime (x64).

## Will an update remove my settings?

In-app updates preserve `data/`, `logging/` and `mode/`. For a manual update, extract to a new folder, then copy `mode/` and `data/` from the old installation.

## Where can I report a problem?

Open an issue on [GitHub Issues](https://github.com/NetchX/Netch/issues) and include the app version, Windows version, logs and reproduction steps.

## Why are sing-box and Xray missing?

Both are optional. Install them in **Downloads** or confirm the prompt when connecting. For offline installation, use a trusted Windows x64 ZIP. Keep the matching libcronet.dll in the sing-box ZIP. To remove an unused core, open the core menu and select **Uninstall**. This keeps your nodes and settings.

## Does “Include prereleases” apply to cores?

This setting applies only to Netch. Managed cores use stable releases, including when you choose a version or install from ZIP. If you have a prerelease core, install a stable version from **Downloads**. MASQUE nodes are retained, but require stable sing-box 1.15.0 or later with `masque-client` support.

## What happens to previous versions after an update?

Netch checks free space on the installation drive and extracts the new files there before replacing the current version. If a sing-box update was interrupted, select **Repair** in Downloads to reinstall the matching executable and DLL. Updates to Netch and its cores keep no backup and do not restore the old version on failure. If an update is interrupted, reinstall the affected core from **Downloads → Choose version**, or extract the full Netch package again if the app cannot start. Startup cleanup removes unused older Netch runtime caches and keeps the current cache and settings.

When uninstalling a core, Netch removes only its own marked firewall rules for the exact executable path with the original access scope. It keeps unmarked legacy rules and rules you restricted to specific networks or interfaces. Netch retries interrupted removals on the next launch.

## Why was an update blocked?

Netch 2.3.1 and earlier can still encounter GitHub API limits during the first upgrade. If the old client cannot verify a download, cancel it. Compare the archive with the SHA-256 on the [official release](https://github.com/netchx/netch/releases) and [upgrade manually](../download.md#verify-and-update).

The signed update feature shown below is available in development builds. Netch 2.3.1 still uses the previous update process. The new client checks the app, cores and rules against three signed files on the Netch website. Release notes and verified core history come from those files. Automatic checks run every 24 hours by default. Checking does not replace running cores.

- **Cached versions** are the last verified results. They do not confirm what is currently available. Check again once the source is reachable.
- **Invalid signature, expired data or conflicting hashes** block installation. Check the system clock and retry. Do not run an unverified package.
- **Mirror only** uses the configured mirror for GitHub Raw. If the mirror returns a redirect, select another mirror. WinTUN needs its own website. Select another channel for that download. A GitHub API limit does not block signed feeds.
- **Retry** uses the app version you selected. If the available version or channel has changed, check for updates and select the new package. A PAC update cannot replace a newer installed release with an older one.
- Custom PAC URLs, third-party mode sources and ZIP files you select are outside official verification. Use sources you trust.

<img class="guide-preview light-only" src="/verify-download-en.png" alt="Downloads showing cached version information" />
<img class="guide-preview dark-only" src="/verify-download-en-dark.png" alt="Downloads showing cached version information" />
