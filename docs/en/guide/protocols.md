# Supported protocols

Netch supports 19 proxy protocols, plus External CLI nodes and per-protocol custom cores.

| Protocol | UDP | Default core | Extensions / notes |
| --- | :---: | --- | --- |
| VLESS / VMess / Trojan | ✅ | Mihomo | Xray-core (XHTTP) · sing-box |
| Shadowsocks | ✅ UoT | Mihomo | Xray-core (XHTTP) · sing-box |
| ShadowsocksR | ✅ | Mihomo | — |
| ShadowTLS | ⚠️ UoT | Mihomo | sing-box (v1 / custom PEM) |
| Hysteria2 / TUIC / AnyTLS | ✅ | Mihomo | sing-box |
| TrustTunnel / Mieru / ShadowQUIC | ✅ | Mihomo | — |
| WireGuard / AmneziaWG | ✅ | Mihomo | sing-box (WireGuard multiple addresses) |
| NaiveProxy | ❌ | sing-box | Bundled with `libcronet.dll` |
| MASQUE | ✅ | sing-box | Update sing-box to `>= 1.15.0-alpha.7` in Downloads |
| SOCKS5 | ✅ UoT | Direct / Mihomo | sing-box (UoT) |
| HTTP / HTTPS / SSH | ❌ | Mihomo | sing-box |
| External CLI | Depends on core | Third-party CLI | Direct SOCKS5 output; Web Proxy bridged to HTTP via Mihomo |

✅ Native UDP · ✅ UoT supports UDP and UoT · ⚠️ UoT requires UoT enabled · ❌ No UDP support

## Multiple cores

Mihomo is the default. Netch selects sing-box or Xray-core based on the protocol and transport, and can bind a custom core to a protocol in Settings.

Cores live in `bin/`. In-app updates preserve a local core that is newer than the bundled version.

## Subscription formats and settings {#subscription-formats}

| Source | What Netch imports |
| --- | --- |
| Share links | Plain text, whole or per-line Base64, mixed lists and HTML-escaped query separators |
| Clash / Mihomo | Top-level `proxies` and the `payload` of inline `proxy-providers`, including YAML merge keys |
| Shadowsocks | SIP008, JSON server arrays, SS share links and SSD |
| sing-box / Xray | Standalone nodes from JSON configurations, configuration arrays, individual outbounds or outbound arrays, including sing-box `endpoints` |
| WireGuard / AmneziaWG | Single-peer `.conf` files, share links and compatible settings. Supported allowed IPs, keepalive, preshared keys and peer DNS are preserved |

Netch extracts nodes only. It does not apply global DNS, routing or inbound settings, execute system scripts, fetch remote providers or load external files. It skips nodes that depend on a proxy chain, multiple peers or settings the selected core cannot preserve.

Netch keeps per-node UDP, TCP Fast Open, Multipath TCP, WebSocket headers and early data settings. It also reads separate Shadowsocks plugin options, TUIC heartbeats and UDP over Stream, Hysteria2 Gecko packet sizes and AnyTLS idle durations.

VMess nodes use their own mKCP values and inherit any unspecified values from the global settings. The read and write buffers in Settings use MiB. In Clash YAML, `read-buffer` and `write-buffer` use bytes.

VLESS and VMess support custom IDs and UDP packet encoding. Netch handles SHA-256 certificate pins separately from TLS client fingerprints. If the selected core cannot preserve a requested certificate pin or ECH setting, Netch skips the node and shows the reason.

### Node formats and defaults

- VLESS links can encode `host:port` together in Base64. Enclose IPv6 addresses in brackets, as in `[2001:db8::1]:443`.
- VMess QR code JSON accepts an array for `alpn` and an object for XHTTP `extra`. The packet encoding field can be `packet-encoding`, `packet_encoding` or `packetEncoding`.
- For sing-box SSH nodes, the username defaults to `root` and the port defaults to `22` when omitted.

### Mihomo transport settings

VLESS and VMess support Clash HTTP camouflage with `network: http` and `http-opts`. In the node editor, set **Transport** to `tcp` and enter `http` in **Header type**. Put `Host` in **Request host** and the first path in **Path / service name**. Enter each additional path on its own line and each header on a separate line in `Name: Value` format.

Mihomo and Xray preserve commas in newly imported paths. For example, `/a,b` is one path. When loading older Xray profiles, Netch automatically moves previously comma-separated paths into the corresponding fields.

**HTTP camouflage example** (node editor detail)

<img class="guide-preview light-only" src="/http-editor-en.png" alt="Example HTTP camouflage settings with GET, the primary path /api and additional paths /news and /assets" />
<img class="guide-preview dark-only" src="/http-editor-en-dark.png" alt="Example HTTP camouflage settings with GET, the primary path /api and additional paths /news and /assets" />

- XHTTP accepts `headers`, `no-grpc-header`, `x-padding-bytes` and `reuse-settings` under `xhttp-opts`. Netch keeps the request host and the TLS verification name separate.
- gRPC supports `grpc-opts.grpc-user-agent`. The Shadowsocks `v2ray-plugin` supports `plugin-opts.headers` in WebSocket mode.

VLESS and VMess can keep `method` in their usual share formats. Netch uses a `Netch://` link to preserve multiple paths, custom headers or other advanced settings.

### Certificate checks and node sharing

- TUIC can verify certificates with SNI disabled. When a sing-box configuration omits `server_name`, Netch uses the server address for certificate checks and keeps the WebSocket `Host` header separate.
- VMess share links accept both `insecure` and `allowInsecure`. Setting either to `false` enables certificate checks even when the global setting skips them.
- WireGuard and AmneziaWG share links with `remote-dns-resolve=false` keep remote DNS resolution off even if the link includes DNS addresses.
- When a SOCKS5 username contains a colon, Netch generates a `Netch://` link to keep the credentials intact. Share it only with trusted Netch users.
