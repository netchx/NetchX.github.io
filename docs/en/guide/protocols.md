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
