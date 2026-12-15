# Getting started

## 1. Download and extract

Choose a package from the [download page](/en/download.html). The self-contained package requires no extra runtime and is the best choice for most users.

Extract the entire archive and keep the `bin/`, `mode/`, `logging/`, `data/` and `licenses/` directories.

## 2. Launch Netch

Run `Netch.App.exe` as administrator.

On first launch, Windows may ask for administrator permission or prompt you to install a network component. Process mode depends on the NetFilter driver and the Windows BFE service. TUN mode creates a virtual network adapter.

Netch includes Mihomo and the components for Process, TUN and Share modes. When a node first needs sing-box or Xray, confirm the download to continue. You can also install cores in advance under **Downloads → App and cores**, or choose **More actions → Install from ZIP** on the core row.

<img class="guide-preview light-only" src="/downloads-en.png" alt="Optional cores in Downloads" />
<img class="guide-preview dark-only" src="/downloads-en-dark.png" alt="Optional cores in Downloads" />

**Settings → Updates and downloads → Download channel** defaults to GitHub. Choose **Automatic** to retry a failed GitHub download once through the selected HTTPS mirror. Cancelling stops the download. This setting does not affect subscriptions.

<img class="guide-preview light-only" src="/sources-en.png" alt="Automatic download channel and the selected HTTPS mirror" />
<img class="guide-preview dark-only" src="/sources-en-dark.png" alt="Automatic download channel and the selected HTTPS mirror" />

## 3. Import nodes

Open the **Nodes** page and import a subscription, a share link from the clipboard, or add a node manually.

Choose **Import → Import from file** to open `.yaml`, `.yml`, `.txt`, `.json` and WireGuard `.conf` files. You can also paste share links, Base64 lists and configuration text. [Supported subscription formats](./protocols.md#subscription-formats) include Clash, Shadowsocks SIP008, sing-box and Xray.

The setup wizard uses the provider’s suggested name and update interval for a new subscription. Later updates preserve your choices. If the provider supplies a subscription page, the card shows its domain. Click **Subscription page** to open it.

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

Create a scene on the **Scenes** page:

1. Select a node.
2. Select a mode.
3. Select the processes or routes to accelerate.
4. Save and start.

Scenes can be pinned to the tray, assigned a global shortcut, or started automatically when Netch opens.

## Directory layout

| Directory | Contents |
| --- | --- |
| `bin/` | Proxy cores, drivers and helper programs |
| `mode/` | Bundled rules and mode configuration |
| `logging/` | Runtime logs |
| `data/` | User settings, subscriptions and scenes |
| `licenses/` | Licenses and component notices |

## Updates

In-app updates preserve `data/`, `logging/` and `mode/`. For a manual update, extract the new package to a new folder, then copy `mode/` and `data/` from the old installation.

When updating from `2.0.0` in the app, install `2.1.1` first.
