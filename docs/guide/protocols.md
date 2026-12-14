# 支持协议

Netch 内置支持 19 种代理协议，并支持 External CLI 外部节点与按协议自定义核心。

| 协议 | UDP | 默认核心 | 扩展 / 备注 |
| --- | :---: | --- | --- |
| VLESS / VMess / Trojan | ✅ | Mihomo | Xray-core（XHTTP）· sing-box |
| Shadowsocks | ✅ UoT | Mihomo | Xray-core（XHTTP）· sing-box |
| ShadowsocksR | ✅ | Mihomo | — |
| ShadowTLS | ⚠️ UoT | Mihomo | sing-box（v1 / 自定义 PEM） |
| Hysteria2 / TUIC / AnyTLS | ✅ | Mihomo | sing-box |
| TrustTunnel / Mieru / ShadowQUIC | ✅ | Mihomo | — |
| WireGuard / AmneziaWG | ✅ | Mihomo | sing-box（WireGuard 多接口地址） |
| NaiveProxy | ❌ | sing-box | 随附 `libcronet.dll` |
| MASQUE | ✅ | sing-box | 需在下载页替换为 `>= 1.15.0-alpha.7` |
| SOCKS5 | ✅ UoT | 直连 / Mihomo | sing-box（UoT） |
| HTTP / HTTPS / SSH | ❌ | Mihomo | sing-box |
| External CLI | 按核心而定 | 第三方 CLI | 可直出 SOCKS5；网页代理经 Mihomo 桥接 HTTP |

✅ 原生支持 UDP · ✅ UoT 支持 UDP 及 UoT · ⚠️ UoT 需开启 UoT · ❌ 不支持 UDP

## 多核心

默认使用 Mihomo。Netch 会按协议与传输特性调度 sing-box 或 Xray-core；也可以在设置中为单个协议指定自定义核心。

核心文件位于 `bin/`。更新核心时，应用内更新会保留比发行包更新的本地内核。

## 订阅参数

导入 Clash YAML 时，Netch 会读取合并键（`<<`）和别名，保留节点指定的 UDP 开关、TCP Fast Open、Multipath TCP、WebSocket 请求头和早期数据。

VMess 的 mKCP 参数以节点设置为先，未指定的项沿用全局设置。设置页的读写缓冲区以 MiB 为单位，Clash YAML 的 `read-buffer` 和 `write-buffer` 以字节为单位。

VLESS 和 VMess 支持自定义 ID 和 UDP 封装设置。证书 SHA-256 指纹与客户端 TLS 指纹分别处理。若所选内核无法保留指定的证书指纹或 ECH 设置，Netch 会跳过该节点并提示原因。
