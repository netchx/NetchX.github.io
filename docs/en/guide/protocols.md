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

### Certificate checks and node sharing

- TUIC can verify certificates with SNI disabled. When a sing-box configuration omits `server_name`, Netch uses the server address for certificate checks and keeps the WebSocket `Host` header separate.
- VMess share links accept both `insecure` and `allowInsecure`. Setting either to `false` enables certificate checks even when the global setting skips them.
- WireGuard and AmneziaWG share links with `remote-dns-resolve=false` keep remote DNS resolution off even if the link includes DNS addresses.
- When a SOCKS5 username contains a colon, Netch generates a `Netch://` link to keep the credentials intact. Share it only with trusted Netch users.
