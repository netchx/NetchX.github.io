# Supported protocols

Netch supports 19 proxy protocols, plus External CLI nodes and per-protocol custom cores.

| Protocol | UDP | Default core | Extensions / notes |
| --- | :---: | --- | --- |
| VLESS / VMess / Trojan | ✅ | Mihomo | Xray-core (XHTTP) · sing-box |
| Shadowsocks | ✅ UoT | Mihomo | Xray-core (XHTTP) · sing-box |
| ShadowsocksR | ✅ | Mihomo | Other cipher, protocol or obfuscation combinations require a compatible custom core |
| ShadowTLS | ⚠️ UoT | Mihomo | sing-box (v1 / custom PEM) |
| Hysteria2 / TUIC / AnyTLS | ✅ | Mihomo | sing-box |
| TrustTunnel / ShadowQUIC | ✅ | Mihomo | — |
| Mieru | ✅ | Mihomo | [Port pairs and MTU](#mieru) |
| WireGuard / AmneziaWG | ✅ | Mihomo | sing-box (WireGuard multiple addresses) |
| NaiveProxy | ❌ | sing-box | Installs `libcronet.dll` with sing-box |
| MASQUE | ✅ | sing-box | Requires stable sing-box `>= 1.15.0` with `masque-client`. Stable 1.14.10 cannot run MASQUE. |
| SOCKS5 | ✅ UoT | Direct / Mihomo | sing-box (UoT) |
| HTTP / HTTPS / SSH | ❌ | Mihomo | sing-box |
| External CLI | Depends on core | Third-party CLI | Direct SOCKS5 output; Web Proxy bridged to HTTP via Mihomo |

✅ Native UDP · ✅ UoT supports UDP and UoT · ⚠️ UoT requires UoT enabled · ❌ No UDP support

## Multiple cores

Netch includes Mihomo and the components for Process, TUN and Share modes. When a node first needs sing-box or Xray, confirm the download to continue. You can also install cores in advance under **Downloads → App and cores**, or choose **More actions → Install from ZIP** on the core row.

Mihomo is the default. Netch selects sing-box or Xray-core based on the protocol and transport, and can bind a custom core to a protocol in Settings.

In development builds, scenes with independent process routes, split TCP/UDP routing or front proxies run on one compatible Mihomo core and cannot mix in sing-box, Xray or different custom cores.

Cores live in `bin/`. In-app updates preserve a local core that is newer than the bundled version.

## Subscription formats and settings {#subscription-formats}

| Source | What Netch imports |
| --- | --- |
| Share links | Plain text, whole or per-line Base64, mixed lists and HTML-escaped query separators. A Base64 document can wrap across lines and have separate comments before or after it |
| Clash / Mihomo | Top-level `proxies` and the `payload` of inline `proxy-providers`, including YAML merge keys |
| Shadowsocks | SIP008, JSON server arrays, SS share links and SSD |
| Mieru | Full `mieru://` profiles and simple `mierus://` links |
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
- HTTP, HTTPS and MASQUE support custom headers. Enter one header per line in the node editor. Netch preserves semicolons and vertical bars in `Cookie` values.
- Hysteria2 Gecko packet sizes default to 512–1200 bytes with an upper limit of 2048 bytes. If you specify both a hop interval range and `hop-interval-max`, their maximum values must match.

### Mieru port pairs and MTU {#mieru}

One link can import multiple nodes. For each server, Netch pairs a port or port range with a transport protocol. Simple links need the same number of `port` and `protocol` entries, paired in order. For example, `port=443&port=2010-2020&protocol=TCP&protocol=UDP` creates one node for TCP 443 and another for UDP 2010–2020.

Full links import server profiles only. Your local listeners, proxy and routing settings stay unchanged. Sharing a node creates a simple link with its profile name. Netch skips profiles that require an upstream proxy or supply only a password hash.

TCP ignores MTU. For UDP with the bundled Mihomo core, leave MTU blank or enter the default `1400`. Other values require a compatible custom command-line core with `{mtu}` in its launch arguments or config file template. Netch skips the node if a template condition prevents the placeholder from taking effect.

**Mieru settings example** (node editor detail)

<img class="guide-preview light-only" src="/mieru-editor-en.png" alt="Mieru profile Office with UDP transport, ports 2010–2020 and MTU 1400" />
<img class="guide-preview dark-only" src="/mieru-editor-en-dark.png" alt="Mieru profile Office with UDP transport, ports 2010–2020 and MTU 1400" />

### Mihomo and Xray transport settings {#mihomo-transport-settings}

VLESS and VMess support Clash HTTP camouflage with `network: http` and `http-opts`. In the node editor, set **Transport** to `tcp` and enter `http` in **Header type**. Put `Host` in **Request host** and the first path in **Path / service name**. Enter each additional path on its own line and each header on a separate line in `Name: Value` format.

Mihomo and Xray preserve commas in newly imported paths. For example, `/a,b` is one path. When loading older Xray profiles, Netch automatically moves previously comma-separated paths into the corresponding fields.

**HTTP camouflage example** (node editor detail)

<img class="guide-preview light-only" src="/http-editor-en.png" alt="Example HTTP camouflage settings with GET, the primary path /api and additional paths /news and /assets" />
<img class="guide-preview dark-only" src="/http-editor-en-dark.png" alt="Example HTTP camouflage settings with GET, the primary path /api and additional paths /news and /assets" />

- XHTTP accepts `headers`, `no-grpc-header`, `x-padding-bytes` and `reuse-settings` under `xhttp-opts`. Netch keeps the request host and the TLS verification name separate.
- Xray JSON can specify options directly under `xhttpSettings`. Netch also reads HTTP camouflage settings under `rawSettings.header.request` or `tcpSettings.header.request`.
- XHTTP's `stream-one` mode does not allow separate `downloadSettings`. In other modes, Netch also checks the transport and TLS fingerprint of a separate download stream. For GET uploads, choose `packet-up`.
- gRPC supports `grpc-opts.grpc-user-agent`. The Shadowsocks `v2ray-plugin` supports `plugin-opts.headers` in WebSocket mode.

VLESS and VMess can keep `method` in their usual share formats. Netch uses a `Netch://` link to preserve multiple paths, custom headers or other advanced settings.

### Certificate checks and node sharing

NaiveProxy always verifies the server certificate. Leave **CA certificate (PEM, optional)** blank for a publicly trusted certificate. For a private CA, paste its root certificate. If you connect by IP and the certificate covers a domain name, enter that name in **SNI**.

NaiveProxy links can use `sni`, `servername`, `server_name` or `server-name` for the same domain. If the names conflict, or a node disables TLS or certificate checks, sets ALPN or specifies a custom TLS client fingerprint, Netch skips that node and continues importing the others.

The certificate field accepts one or more complete PEM certificate blocks. Remove private keys and other text from existing entries before sharing them. When you share a NaiveProxy node with a CA certificate, Netch includes the certificate in a `Netch://` link.

- TUIC can verify certificates with SNI disabled. When a sing-box configuration omits `server_name`, Netch uses the server address for certificate checks and keeps the WebSocket `Host` header separate.
- Xray WebSocket and XHTTP nodes and Mihomo H2 nodes use the server address for certificate checks when no TLS server name is set. The request’s `Host` header stays separate.
- VLESS and Trojan share links preserve the order of ALPN protocols when using REALITY.
- For VMess nodes imported from sing-box JSON with TLS enabled, Netch maps omitted or `auto` encryption to `zero` and preserves other explicit settings.
- VMess share links accept both `insecure` and `allowInsecure`. Setting either to `false` enables certificate checks even when the global setting skips them.
- WireGuard and AmneziaWG share links with `remote-dns-resolve=false` keep remote DNS resolution off even if the link includes DNS addresses.
- When a SOCKS5 username contains a colon, Netch generates a `Netch://` link to keep the credentials intact. Share it only with trusted Netch users.

### Core compatibility

- When connecting to public addresses with Xray, Trojan requires TLS or REALITY. VLESS can also use its own encryption. This restriction does not apply to local or private addresses.
- Netch matches Shadowsocks cipher names for Xray without regard to case. If Xray cannot use the specified cipher or plugin, Netch skips the node.
- Current Xray versions have removed the legacy H2 and QUIC transports. Leave core selection on automatic when importing those nodes.
- The ShadowsocksR editor lists options supported by the bundled Mihomo core. For other values such as `table`, `verify_deflate` or `auth_chain_c`, select a compatible custom core before entering them.
