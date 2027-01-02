# Modes

Netch provides four modes. Process mode is the usual choice for PC games, TUN covers a wider range of traffic, Share serves consoles and LAN devices, and Web Proxy handles browser traffic only.

| Mode | Mechanism | Use case | Extra requirement |
| --- | --- | --- | --- |
| **Process** | NetFilter driver matches processes and destination IPs | PC games, real-time connection monitoring and hot rules | Windows BFE service |
| **TUN** | WinTUN + tun2socks + built-in AioDNS | Games that are hard to capture, UWP apps and global/split routing | x64 CPU without AVX2 is supported |
| **Share** | `pcap2socks` packet capture forwarding | Consoles (PS / Xbox / Switch) and LAN devices | Npcap and VC++ x64 |
| **Web Proxy** | Local mixed port + WinINet / PAC system proxy | Browsers and daily web traffic, no driver or UDP requirement | None |

## Process driver (development build)

**NetFilter (NF)** remains the default for new and existing settings. Disconnect and open **Settings → Network → Process mode**. The selected driver applies to all process modes. The active driver shows which driver currently handles traffic.

<img class="guide-preview wide light-only" src="/driver-en.png" alt="WinDivert selected but not running, with missing components and administrator privileges listed" />
<img class="guide-preview wide dark-only" src="/driver-en-dark.png" alt="WinDivert component and permission checks in dark mode" />

**WinDivert (development build)** works on Windows x64 without NF. Extract the entire test package and run Netch as administrator. Keep the matching `RouteHelper.bin`, `WDSocks.exe`, `WinDivert.dll` and `WinDivert64.sys` in `bin`. These files update with the client.

1. Select an existing process mode or add a rule. Names, directories and regular expressions such as `Discord`, `\\steamapps\\` and `\\game\.exe$` work without a full installation path. **Handle child processes** checks ancestors when the app itself has no match.
2. Leave **Proxy these IPs / CIDRs** empty for process-only routing. Each group can have its own networks and exits. Choose direct or proxied TCP and UDP independently. DNS interception can use a separate exit. ICMP echo is simulated locally and does not measure proxy latency.
3. Start or switch scenes while apps are open. New connections use the active rules. Established TCP connections keep their original path until the application reconnects.

Dual-stack connections, retransmission and crash recovery were tested on an isolated Windows 10 x64 system. Throughput and CPU use may differ between drivers for large transfers and concurrent TCP connections. Test your usual applications before switching.

**Inspect connections and edit rules**

Use **Connections** to inspect targets, rates, matched rules and exits, close forwarded connections, log events and apply or undo live rules. Save rules to keep them across sessions. With unmatched tracking enabled, unavailable direct byte counts appear as a dash.

<img class="guide-preview wide light-only" src="/forwarded-en.png" alt="WinDivert showing TCP, UDP and DNS connections with their actual exits" />
<img class="guide-preview wide dark-only" src="/forwarded-en-dark.png" alt="Dark connection view showing processes, matched rules and traffic" />

**Stop and recover**

- The forwarder listens on loopback only. It prefers TCP 39179 and selects another free port if needed. Check components, services and protection under **Settings → Maintenance → WinDivert diagnostics**.
- Global DNS rules can match background processes. If protection remains active after a disconnect or crash, reopen Netch from the same folder and reconnect with WinDivert. Close protected apps before changing back to NF. If you want them to connect directly, select **End WinDivert protection** under **Settings → Network** and confirm. Direct connections can expose your IP address.
- Shared ports and missing system events can prevent reliable attribution. Traffic that may require a proxy can be blocked when its owner is unclear. Netch does not switch drivers automatically.

## Application rules

After updating the mode rules, select **ChatGPT / Codex** in a scene to proxy both apps. Loopback traffic stays local by default. Select **Unity Hub** to include the Unity Editor, licensing client and Package Manager. Existing scenes can keep their original Unity rules.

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
