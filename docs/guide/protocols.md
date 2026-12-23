# 支持协议

Netch 内置支持 19 种代理协议，并支持 External CLI 外部节点与按协议自定义核心。

| 协议 | UDP | 默认核心 | 扩展 / 备注 |
| --- | :---: | --- | --- |
| VLESS / VMess / Trojan | ✅ | Mihomo | Xray-core（XHTTP）· sing-box |
| Shadowsocks | ✅ UoT | Mihomo | Xray-core（XHTTP）· sing-box |
| ShadowsocksR | ✅ | Mihomo | 其他加密、协议或混淆组合需使用兼容的自定义核心 |
| ShadowTLS | ⚠️ UoT | Mihomo | sing-box（v1 / 自定义 PEM） |
| Hysteria2 / TUIC / AnyTLS | ✅ | Mihomo | sing-box |
| TrustTunnel / ShadowQUIC | ✅ | Mihomo | — |
| Mieru | ✅ | Mihomo | [端口配对与 MTU](#mieru) |
| WireGuard / AmneziaWG | ✅ | Mihomo | sing-box（WireGuard 多接口地址） |
| NaiveProxy | ❌ | sing-box | 随 sing-box 安装 `libcronet.dll` |
| MASQUE | ✅ | sing-box | 需要支持 `masque-client` 的 sing-box 正式版 `>= 1.15.0`，正式版 1.14.10 暂不支持。 |
| SOCKS5 | ✅ UoT | 直连 / Mihomo | sing-box（UoT） |
| HTTP / HTTPS / SSH | ❌ | Mihomo | sing-box |
| External CLI | 按核心而定 | 第三方 CLI | 可直出 SOCKS5；网页代理经 Mihomo 桥接 HTTP |

✅ 原生支持 UDP · ✅ UoT 支持 UDP 及 UoT · ⚠️ UoT 需开启 UoT · ❌ 不支持 UDP

## 多核心

Netch 随包提供 Mihomo、进程、TUN 和共享模式组件。首次启动需要 sing-box 或 Xray 的节点时，确认下载后会自动继续。也可在「下载 → 程序与核心」提前安装，或从核心行的「更多操作」选择「从 ZIP 安装」。

默认使用 Mihomo。Netch 会按协议与传输特性调度 sing-box 或 Xray-core；也可以在设置中为单个协议指定自定义核心。

开发版中，使用进程独立线路、协议分流或前置代理的场景由单个兼容的 Mihomo 核心承载，不能混用 sing-box、Xray 或不同的自定义核心。

核心文件位于 `bin/`。更新核心时，应用内更新会保留比发行包更新的本地内核。

## 订阅格式和参数 {#subscription-formats}

| 来源 | 导入范围 |
| --- | --- |
| 分享链接 | 明文、整份或逐行 Base64、混合列表、HTML 转义的查询参数。整份 Base64 可折行，首尾可带独立注释 |
| Clash / Mihomo | 顶层 `proxies`、内联 `proxy-providers` 的 `payload`，包括 YAML 合并键 |
| Shadowsocks | SIP008、JSON 节点数组、SS 分享链接和 SSD |
| Mieru | 完整配置链接 `mieru://` 和简易链接 `mierus://` |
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
- HTTP、HTTPS 和 MASQUE 支持自定义请求头。在节点编辑器中每行填写一个请求头，`Cookie` 值中的分号和竖线会保留。
- Hysteria2 的 Gecko 混淆包长默认为 512–1200 字节，上限为 2048 字节。如果同时用范围和 `hop-interval-max` 指定跳跃间隔，两处的最大值必须相同。

### Mieru 端口配对与 MTU {#mieru}

同一条链接可以导入多个节点。Netch 将每个服务器的端口或端口范围与对应的传输协议配对。简易链接中的 `port` 和 `protocol` 数量应相同，按出现顺序配对。例如 `port=443&port=2010-2020&protocol=TCP&protocol=UDP` 会生成两个节点，分别使用 TCP 443 和 UDP 2010–2020。

完整链接只导入服务器配置，不修改本机监听端口、代理或路由。再次分享时，每个节点生成一条带配置名称的简易链接。需要前置代理或只提供密码哈希的配置会跳过。

TCP 不使用 MTU。使用内置 Mihomo 时，UDP 的 MTU 可留空或填默认值 `1400`。其他值需使用兼容的自定义命令行核心，并在启动参数或配置文件模板中使用 `{mtu}`。如果该占位符所在的条件未满足，导入时会跳过这个节点。

**Mieru 设置示例图**（节点编辑器局部）

<img class="guide-preview light-only" src="/mieru-editor.png" alt="Mieru 配置 Office，传输协议为 UDP，端口范围 2010–2020，最大传输单元 1400" />
<img class="guide-preview dark-only" src="/mieru-editor-dark.png" alt="Mieru 配置 Office，传输协议为 UDP，端口范围 2010–2020，最大传输单元 1400" />

### Mihomo 和 Xray 传输参数 {#mihomo-传输参数}

VLESS 和 VMess 支持 Clash 的 `network: http` 与 `http-opts`。在节点编辑器中，把「传输」设为 `tcp`，在「伪装类型」中填入 `http`。将 `Host` 填入「请求主机」，在「路径 / 服务名」填写首条路径。其他路径每行一条，请求头按 `名称: 值` 的格式逐行填写。

Mihomo 和 Xray 都会保留新导入路径中的逗号。例如 `/a,b` 表示一条路径。加载旧版 Xray 节点时，Netch 会自动将原先用逗号分隔的路径拆分到相应字段。

**HTTP 伪装示例图**（节点编辑器局部）

<img class="guide-preview light-only" src="/http-editor.png" alt="HTTP 伪装设置示例图，方法为 GET，主路径为 /api，其他路径为 /news 和 /assets" />
<img class="guide-preview dark-only" src="/http-editor-dark.png" alt="HTTP 伪装设置示例图，方法为 GET，主路径为 /api，其他路径为 /news 和 /assets" />

- XHTTP 可读取 `xhttp-opts` 中的 `headers`、`no-grpc-header`、`x-padding-bytes` 和 `reuse-settings`。请求主机与 TLS 验证域名分别保留。
- Xray JSON 支持直接写在 `xhttpSettings` 下的参数，也能读取 `rawSettings.header.request` 或 `tcpSettings.header.request` 中的 HTTP 伪装设置。
- XHTTP 使用 `stream-one` 模式时不能单独设置 `downloadSettings`。其他模式如配置了独立下行，Netch 也会检查下行传输方式和 TLS 指纹。使用 GET 上传时请选择 `packet-up` 模式。
- gRPC 支持 `grpc-opts.grpc-user-agent`。Shadowsocks 的 `v2ray-plugin` 在 WebSocket 模式下支持 `plugin-opts.headers`。

VLESS 和 VMess 可在原分享格式中保留 HTTP 方法 `method`。若还需保留多条路径、自定义请求头或其他专用参数，Netch 会生成 `Netch://` 链接。

### 证书校验与节点分享

NaiveProxy 始终校验服务器证书。使用受信任的公网证书时，**CA 证书（PEM，可选）** 留空即可。使用私有 CA 时，请粘贴其根证书。如果节点地址是 IP，而证书签发给了域名，请在 **SNI** 中填写该域名。

NaiveProxy 链接中的 `sni`、`servername`、`server_name` 和 `server-name` 必须指向同一域名。若域名冲突，或节点要求关闭 TLS、跳过证书校验、指定 ALPN 或自定义客户端指纹，Netch 会跳过该节点，继续导入其他节点。

证书框只接受一个或多个完整的 PEM 证书块。旧节点中若混有私钥或其他文本，请先清除这些内容再分享。分享带 CA 证书的 NaiveProxy 节点时，Netch 会生成包含证书的 `Netch://` 链接。

- TUIC 可以关闭 SNI 并继续校验证书。导入 sing-box 配置时，若未指定 `server_name`，Netch 使用服务器地址校验证书，保留独立的 WebSocket `Host` 请求头。
- 导入 Xray 的 WebSocket、XHTTP 或 Mihomo 的 H2 节点时，若未指定 TLS 服务器名称，默认使用服务器地址。请求头中的 `Host` 不改变证书校验目标。
- VLESS 和 Trojan 节点使用 REALITY 时，分享链接会保留 ALPN 协议及其顺序。
- 从 sing-box JSON 导入启用 TLS 的 VMess 节点时，加密方式省略或为 `auto` 时按 `zero` 处理，其他显式设置保留。
- VMess 分享链接中的 `insecure` 和 `allowInsecure` 都能控制证书校验。显式设为 `false` 会覆盖全局的跳过校验设置。
- WireGuard 和 AmneziaWG 分享链接显式设置 `remote-dns-resolve=false` 时，即使链接含有 DNS 地址，也会关闭远端解析。
- 如果 SOCKS5 用户名含有冒号，Netch 会生成 `Netch://` 链接以保留完整凭据。请仅与可信的 Netch 用户分享。

### 核心兼容性

- 使用 Xray 连接公网地址时，Trojan 需要 TLS 或 REALITY。VLESS 也可使用自身的加密方式。本机和私网地址不受此限制。
- Xray 的 Shadowsocks 加密方式名称不区分大小写。如果 Xray 不支持节点指定的加密方式或插件，Netch 会跳过该节点。
- 当前 Xray 已移除旧版 H2 和 QUIC 传输。导入这类节点时，请保留自动核心选择。
- ShadowsocksR 编辑器只列出内置 Mihomo 支持的选项。若服务商指定了 `table`、`verify_deflate` 或 `auth_chain_c` 等其他选项，请切换到支持它们的自定义核心后再填写。
