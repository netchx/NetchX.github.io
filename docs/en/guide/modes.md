# Modes

Netch provides four modes. Process mode is the usual choice for PC games, TUN covers a wider range of traffic, Share serves consoles and LAN devices, and Web Proxy handles browser traffic only.

| Mode | Mechanism | Use case | Extra requirement |
| --- | --- | --- | --- |
| **Process** | NetFilter (default) or [WinDivert](https://github.com/basil00/WinDivert) (Development) filters traffic by process and destination IP | PC games, live connection monitoring and rule changes | Windows BFE service running |
| **TUN** | WinTUN + tun2socks + built-in AioDNS | Games that are hard to capture, UWP apps and global/split routing | x64 CPU without AVX2 is supported |
| **Share** | `pcap2socks` packet capture forwarding | Consoles (PS / Xbox / Switch) and LAN devices | Npcap and VC++ x64 |
| **Web Proxy** | Local mixed port + WinINet / PAC system proxy | Browsers and daily web traffic, no driver or UDP requirement | None |

Disconnect before switching drivers in **Settings → Network → Process mode**.

<img class="guide-preview wide light-only" src="/driver-en.png" alt="WinDivert selected but not running, with missing components and administrator privileges listed" />
<img class="guide-preview wide dark-only" src="/driver-en-dark.png" alt="WinDivert component and permission checks in dark mode" />

## Application rules

Match apps by process name, folder or regular expression. Enable **Handle child processes** to check parent processes when the app itself doesn't match.

Leave **Proxy these IPs / CIDRs** empty to match by process alone. You can route TCP and UDP separately and select a dedicated exit for intercepted DNS queries.

After updating the mode rules, select **ChatGPT / Codex** in a scene to proxy both apps. Loopback traffic stays local by default. Select **Unity Hub** to include the Unity Editor, licensing client and Package Manager. Existing scenes can keep their original Unity rules.

## Connections and live rules

Open **Connections** to see destinations, transfer rates, matched rules and exits. You can close forwarded connections and add or undo temporary rules. Save rules to keep them across sessions.

<img class="guide-preview wide light-only" src="/forwarded-en.png" alt="Connections showing TCP, UDP and DNS connections with their actual exits" />
<img class="guide-preview wide dark-only" src="/forwarded-en-dark.png" alt="Dark connection view showing processes, matched rules and traffic" />

## Syncing mode rules

When you check for rule updates in **Downloads**, Netch ignores differences between CRLF and LF and a single optional final newline. Extra blank lines, duplicate entries and changes in rule order still count as differences.

If both copies changed, Netch keeps your local file by default. Choose **Use remote** and sync to replace it, or choose **Save a copy** to keep both versions.

## Combining modes

A scene can select multiple **Process** targets and run **Web Proxy** or **Share** alongside them.

You can assign different routes to Process modes in the same scene. Independent routes with the same path share a card. Click a route title to set the group's front proxy, exit node, and TCP/UDP routes, or click a mode row to move it to another group or give it independent settings. Process modes can be dragged; non-process modes always follow the default route, and matching order is adjusted separately under **Priority**. See [Scene routes](./getting-started.md#scene-routes).

**TUN** can merge multiple routes, but cannot be combined with the other three mode types.

## Choosing a mode

- Accelerate specific games: start with Process mode.
- The game cannot be captured, or you need global routing: use TUN mode.
- Consoles, Switch or other LAN devices: use Share mode.
- Browser traffic only: use Web Proxy mode; no driver is required.
