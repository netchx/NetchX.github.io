# Getting started

## 1. Download and extract

Choose a package from the [download page](/en/download.html). The self-contained package requires no extra runtime and is the best choice for most users.

Extract the entire archive and keep the `bin/`, `mode/`, `logging/`, `data/` and `licenses/` directories.

## 2. Launch Netch

Run `Netch.App.exe` as administrator.

On first launch, Windows may ask for administrator permission or prompt you to install a network component. Process mode requires the selected driver and the Windows BFE service. TUN mode creates a virtual network adapter.

Netch includes Mihomo and the components for Process, TUN and Share modes. When a node first needs sing-box or Xray, confirm the download to continue. You can also install cores in advance under **Downloads → App and cores**, or choose **More actions → Install from ZIP** on the core row.

<img class="guide-preview light-only" src="/downloads-en.png" alt="Optional cores in Downloads" />
<img class="guide-preview dark-only" src="/downloads-en-dark.png" alt="Optional cores in Downloads" />

Netch 2.3.1 uses a direct connection by default. The development build defaults to **Automatic** on new installations and keeps your existing setting on upgrade. You can change this under **Settings → Updates and downloads → Download channel**.

In the development build, **Automatic** tries a direct connection for GitHub downloads of the app, cores and official rules. If the network request fails, Netch retries once through the selected HTTPS mirror. Cancelling stops retries. **Automatic** always connects directly to custom mode repositories. The download channel does not affect subscriptions.

<img class="guide-preview light-only" src="/sources-en.png" alt="Automatic download channel and the selected HTTPS mirror" />
<img class="guide-preview dark-only" src="/sources-en-dark.png" alt="Automatic download channel and the selected HTTPS mirror" />

### Background tasks

Select the progress indicator in the title bar to see subscription updates, latency tests, update checks, rule syncs and downloads. When several tasks are running, the indicator shows their count. Select a task name to open its page.

You can pause or resume a file transfer. Cancellation is unavailable once installation starts. If the server omits the file size, Netch shows the bytes received and transfer speed. You can also stop a latency test, review errors or retry a failed task here.

## 3. Import nodes

Open the **Nodes** page and import a subscription, a share link from the clipboard, or add a node manually.

Choose **Import → Import from file** to open `.yaml`, `.yml`, `.txt`, `.json` and WireGuard `.conf` files. You can also paste share links, Base64 lists and configuration text. [Supported subscription formats](./protocols.md#subscription-formats) include Clash, Shadowsocks SIP008, sing-box and Xray.

The setup wizard uses the provider’s suggested name and update interval for a new subscription. Later updates preserve your choices. If the provider supplies a subscription page, the card shows its domain. Click **Subscription page** to open it.

Netch refreshes due subscriptions in the background at launch. Automatic connections use saved nodes without waiting for the refresh. Turn on **Settings → Updates and downloads → Update subscriptions at launch** to refresh all enabled subscriptions in the background every time Netch starts.

Open **Background tasks** in the title bar to see each result. You can keep using your nodes during the refresh. Select **Retry failed** to retry only the subscriptions that failed. When Netch is hidden in the tray, it sends a single notification only if a refresh fails. If saving fails, **Retry** saves the current nodes without downloading them again.

If Netch skips nodes, the subscription card shows how many and why. If parsing fails for every node, Netch keeps the existing list. A partial update replaces the group with the nodes that imported successfully.

<img class="guide-preview light-only" src="/subscription-result-en.png" alt="Example subscription update with three skipped nodes, two with invalid values and one with missing fields" />
<img class="guide-preview dark-only" src="/subscription-result-en-dark.png" alt="Example subscription update with three skipped nodes, two with invalid values and one with missing fields" />

### Node latency {#node-latency}

Click **Test** to check the current list using the method shown on the button. Group and search filters apply. Set the default method under **Settings → Network → Latency test · STUN**. Context menu actions, batch tests and automatic tests use the same default.

For a one-time test, click the arrow next to **Test**, choose **Current list** or **All nodes**, then click a method to start. This keeps your default unchanged. Click **Stop testing** to restore previous results for unfinished nodes.

<img class="guide-preview light-only" src="/node-test-en.png" alt="Test menu with five visible nodes, eight in total and Smart hybrid as the default" />
<img class="guide-preview dark-only" src="/node-test-en-dark.png" alt="Test menu with five visible nodes, eight in total and Smart hybrid as the default" />

Results show latency in milliseconds. If the first IP address fails, TCPing, ICMPing and the Smart hybrid TCP check try the node’s own alternate address when available.

Smart hybrid runs a TCP check first for supported nodes. If the proxy core is missing and Netch uses the TCP result, the **Test method** column shows TCPing. In narrow windows, hover over the latency value to see the method.

### Subscription User-Agent {#subscription-user-agent}

Netch uses Chrome’s User-Agent by default when fetching subscriptions. Go to **Settings → Network → Subscription User-Agent** to change the global default or add, edit and remove favorites. This setting only changes the `User-Agent` header on subscription requests. Other downloads are unaffected.

In the setup wizard or when adding or editing a subscription on the **Nodes** page, you can follow the global default, choose a preset or favorite, or enter a custom value. The subscription editor also lets you name a custom value and save it as a favorite.

Existing subscriptions with a blank User-Agent follow the global default. Each subscription keeps any value you selected or entered, even after you change the default, edit a favorite or remove it.

<img class="guide-preview light-only" src="/subscription-ua-en.png" alt="Subscription editor preview with User-Agent set to follow the global Chrome preset" />
<img class="guide-preview dark-only" src="/subscription-ua-en-dark.png" alt="Subscription editor preview with User-Agent set to follow the global Chrome preset" />

### Outbound DNS {#outbound-dns}

In **Settings → Network → DNS**, Outbound DNS resolves node hostnames and directly connected AioDNS upstreams. If your local resolver uses a custom port, enter `127.0.0.1:5353` or `[::1]:5353`. The default transport is UDP and the default port is 53. For TCP, enter `tcp://127.0.0.1:5353`.

Outbound DNS requires a server IP address. For encrypted queries, enter `tls://1.1.1.1` (DoT, default port 853) or `https://1.1.1.1/dns-query` (DoH, default port 443). The server certificate must be valid for that IP. Preserve the case of the DoH path and query parameters.

If your provider only supplies a hostname, enter it in the AioDNS upstream settings. If the outbound resolver returns no usable addresses, Netch tries system DNS.

## 4. Create a scene

In the setup wizard, choose **Specific programs**, **Web proxy**, or **All traffic (TUN)** on the left. Configure the selected mode on the right.

On the **Scenes** page, select **New scene**.

1. Select one or more modes on the left and an exit node on the right. Searching either list preserves your selections.
2. Optionally choose a scene icon and enter a scene name. If you leave the name blank, Netch generates one from the selected modes.
3. Once both selections are ready, select **Create**. To customize routes first, open **Routing and front proxy** and configure [scene routes](#scene-routes).
4. Start the scene from the Scenes page after creating it.

<img class="guide-preview wide light-only" src="/scene-create-en.png" alt="New scene with two modes and exit node HKG 01 selected" />
<img class="guide-preview wide dark-only" src="/scene-create-en-dark.png" alt="New scene in dark mode with two modes and exit node HKG 01 selected" />

Editing an existing scene opens the route editor, where you can adjust mode groups, front proxies, exit nodes, TCP/UDP routes and priority.

### Scene routes {#scene-routes}

Whether you open **Routing and front proxy** from the new scene window or edit an existing scene, you use the same route editor. Process modes with identical independent settings share a route card. A pinned exit stays independent even if it matches the current default. To make a mode track future changes, click its row and choose **Follow default**.

- Each mode has its own row. Click **+** on the right of the route header to add or move modes. Choose **New route** to set a separate exit.
- Click the title to edit the entire group. With front proxy A and exit B, the path is **Local → A → B → Target**. Each route supports one front proxy.
- Set separate TCP and UDP exits as needed. Proxied DNS follows the default UDP route unless you override it on the default card. If UDP is direct, select a DNS route explicitly.
- Drag a Process mode row to move it. Web Proxy, TUN and Share always follow the default. TUN requires proxies for both protocols. Use its bypass rules for direct destinations.

Moving a mode preserves its priority. Use **Priority** to reorder modes. When several modes match a process, the destination must also match the selected mode's IP rules. New temporary process rules in a scene with multiple Process modes use the default route. Check its UDP support if UDP proxying is enabled.

**Test route** shows HTTP latency for TCP and NAT results for UDP on the corresponding cards. It leaves node list latency unchanged.

<img class="guide-preview light-only" src="/scene-routes-en.png" alt="Scene editor with two routes and three mode rows. The Default card shows HKG 02 → HKG 01 with Age of Empires IV and locked PAC Web Proxy, while the second card shows HKG 03 with COD18" />
<img class="guide-preview dark-only" src="/scene-routes-en-dark.png" alt="Scene editor with two routes and three mode rows. The Default card shows HKG 02 → HKG 01 with Age of Empires IV and locked PAC Web Proxy, while the second card shows HKG 03 with COD18" />

These independent routes and upstream proxies run on one compatible Mihomo core; a scene cannot mix in sing-box, Xray or other cores. If a route references an invalid node, select a valid node in the scene editor before starting again.

Use the options icon in the header to pin the scene to the tray or assign a global shortcut; scenes can also connect automatically when Netch opens.

## Directory layout

| Directory | Contents |
| --- | --- |
| `bin/` | Proxy cores, drivers and helper programs |
| `mode/` | Bundled rules and mode configuration |
| `logging/` | Runtime logs |
| `data/` | User settings, subscriptions and scenes |
| `licenses/` | Licenses and component notices |

## Updates

By default, Netch checks for updates to the app, cores, mode rules and PAC lists every 24 hours, even while running in the system tray. To change the interval or turn off automatic checks, go to **Settings → Updates and downloads → Automatic update checks**.

If an automatic check fails, Netch waits until the next scheduled check. To retry immediately, select **Downloads → Check updates**.

In-app updates preserve `data/`, `logging/` and `mode/`. For a manual update, extract the new package to a new folder, then copy `mode/` and `data/` from the old installation.

When updating from `2.0.0` in the app, install `2.1.1` first.
