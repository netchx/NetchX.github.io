# Modes

Netch provides four modes. Process mode is the usual choice for PC games, TUN covers a wider range of traffic, Share serves consoles and LAN devices, and Web Proxy handles browser traffic only.

| Mode | Mechanism | Use case | Extra requirement |
| --- | --- | --- | --- |
| **Process** | NetFilter driver matches processes and destination IPs | PC games, real-time connection monitoring and hot rules | Windows BFE service |
| **TUN** | WinTUN + tun2socks + built-in AioDNS | Games that are hard to capture, UWP apps and global/split routing | x64 CPU without AVX2 is supported |
| **Share** | `pcap2socks` packet capture forwarding | Consoles (PS / Xbox / Switch) and LAN devices | Npcap and VC++ x64 |
| **Web Proxy** | Local mixed port + WinINet / PAC system proxy | Browsers and daily web traffic, no driver or UDP requirement | None |

## Application rules

After updating the mode rules, select **ChatGPT / Codex** in a scene to proxy both apps. Loopback traffic stays local by default. Select **Unity Hub** to include the Unity Editor, licensing client and Package Manager. Existing scenes can keep their original Unity rules.

## Syncing mode rules

When you check for rule updates in **Downloads**, Netch ignores differences between CRLF and LF and a single optional final newline. Extra blank lines, duplicate entries and changes in rule order still count as differences.

If both copies changed, Netch keeps your local file by default. Choose **Use remote** and sync to replace it, or choose **Save a copy** to keep both versions.

## Combining modes

A scene can select multiple **Process** targets and run **Web Proxy** or **Share** alongside them.

In development builds, you can assign independent routes to different Process modes. Independent routes with the same path share a card. Click a route title to set the group's front proxy, exit node, and TCP/UDP routes, or click a mode row to move it to another group or give it independent settings. Process modes can be dragged; non-process modes always follow the default route, and matching order is adjusted separately under **Priority**. See [Scene routes](./getting-started.md#scene-routes).

**TUN** can merge multiple routes, but cannot be combined with the other three mode types.

## Choosing a mode

- Accelerate specific games: start with Process mode.
- The game cannot be captured, or you need global routing: use TUN mode.
- Consoles, Switch or other LAN devices: use Share mode.
- Browser traffic only: use Web Proxy mode; no driver is required.
