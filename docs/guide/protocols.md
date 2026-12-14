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

## 订阅格式和参数 {#subscription-formats}

| 来源 | 导入范围 |
| --- | --- |
| 分享链接 | 明文、整份或逐行 Base64、混合列表、HTML 转义的查询参数 |
| Clash / Mihomo | 顶层 `proxies`、内联 `proxy-providers` 的 `payload`，包括 YAML 合并键 |
| Shadowsocks | SIP008、JSON 节点数组、SS 分享链接和 SSD |
| sing-box / Xray | 从 JSON 配置、配置数组、单个出站或出站数组中提取可独立运行的节点，也读取 sing-box `endpoints` |
| WireGuard / AmneziaWG | 单个对端的 `.conf`、分享链接和兼容的配置项。保留可映射的允许地址、保活间隔、预共享密钥和节点 DNS |

导入配置时只提取节点。Netch 不应用原配置的全局 DNS、路由或入站，不执行系统脚本，也不加载远程提供者或外部文件。依赖前置代理、多对端或当前核心无法保留的参数时，相应节点会被跳过。

Netch 会保留节点指定的 UDP 开关、TCP Fast Open、Multipath TCP、WebSocket 请求头和早期数据。导入还支持 SS 分离式插件参数、TUIC 心跳与 UDP over Stream、Hysteria2 Gecko 包长及 AnyTLS 空闲时长。

VMess 的 mKCP 参数以节点设置为先，未指定的项沿用全局设置。设置页的读写缓冲区以 MiB 为单位，Clash YAML 的 `read-buffer` 和 `write-buffer` 以字节为单位。

VLESS 和 VMess 支持自定义 ID 和 UDP 封装设置。证书 SHA-256 指纹与客户端 TLS 指纹分别处理。若所选内核无法保留指定的证书指纹或 ECH 设置，Netch 会跳过该节点并提示原因。

### 节点格式与默认值

- VLESS 支持将 `主机:端口` 一起用 Base64 编码的链接。IPv6 地址要加方括号，例如 `[2001:db8::1]:443`。
- VMess 二维码的 JSON 可以使用数组形式的 `alpn`、对象形式的 XHTTP `extra`，以及 `packet-encoding`、`packet_encoding` 或 `packetEncoding`。
- 导入 sing-box SSH 节点时，省略用户名或端口会分别使用 `root` 和 `22`。

### Mihomo 传输参数

VLESS 和 VMess 支持 Clash 的 `network: http` 与 `http-opts`。在节点编辑器中，把「传输」设为 `tcp`，在「伪装类型」中填入 `http`。将 `Host` 填入「请求主机」，在「路径 / 服务名」填写首条路径。其他路径每行一条，请求头按 `名称: 值` 的格式逐行填写。

Mihomo 和 Xray 都会保留新导入路径中的逗号。例如 `/a,b` 表示一条路径。加载旧版 Xray 节点时，Netch 会自动将原先用逗号分隔的路径拆分到相应字段。

**HTTP 伪装示例图**（节点编辑器局部）

<img class="guide-preview light-only" src="/http-editor.png" alt="HTTP 伪装设置示例图，方法为 GET，主路径为 /api，其他路径为 /news 和 /assets" />
<img class="guide-preview dark-only" src="/http-editor-dark.png" alt="HTTP 伪装设置示例图，方法为 GET，主路径为 /api，其他路径为 /news 和 /assets" />

- XHTTP 可读取 `xhttp-opts` 中的 `headers`、`no-grpc-header`、`x-padding-bytes` 和 `reuse-settings`。请求主机与 TLS 验证域名分别保留。
- gRPC 支持 `grpc-opts.grpc-user-agent`。Shadowsocks 的 `v2ray-plugin` 在 WebSocket 模式下支持 `plugin-opts.headers`。

VLESS 和 VMess 可在原分享格式中保留 HTTP 方法 `method`。若还需保留多条路径、自定义请求头或其他专用参数，Netch 会生成 `Netch://` 链接。

### 证书校验与节点分享

- TUIC 可以关闭 SNI 并继续校验证书。导入 sing-box 配置时，若未指定 `server_name`，Netch 使用服务器地址校验证书，保留独立的 WebSocket `Host` 请求头。
- VMess 分享链接中的 `insecure` 和 `allowInsecure` 都能控制证书校验。显式设为 `false` 会覆盖全局的跳过校验设置。
- WireGuard 和 AmneziaWG 分享链接显式设置 `remote-dns-resolve=false` 时，即使链接含有 DNS 地址，也会关闭远端解析。
- 如果 SOCKS5 用户名含有冒号，Netch 会生成 `Netch://` 链接以保留完整凭据。请仅与可信的 Netch 用户分享。
