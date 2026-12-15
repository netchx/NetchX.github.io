# 更新日志

完整版本与校验信息见 [GitHub Releases](https://github.com/NetchX/Netch/releases)。

## 2.2.0

- 两种发行包都只预装 Mihomo，减小下载体积。Xray 和 sing-box 可在「下载」页安装，也可在首次连接需要该核心的节点时确认下载。卸载核心会保留节点和设置。
- 新增 SIP008、sing-box、Xray 和 WireGuard 配置导入。导入时会说明跳过节点的原因，刷新订阅时更好地保留节点、证书校验和传输设置。
- 出站 DNS 新增 DNS over TLS 和 DNS over HTTPS 支持。修复 IPv6 地址和 DoH 路径大小写处理，避免使用与查询无关的 DNS 记录。
- 节点页测速沿用默认方式，也可为单次测速临时选择其他方式。
- 修复自定义模式规则因换行符不同而被误判为本地修改的问题，保留已验证的同步记录。

## 2.1.6

- 订阅支持全局默认、常用和单独指定的 User-Agent。首次向导会在保存成功后再替换节点，写入失败时保留原配置。
- 出站 DNS 支持自定义端口及 UDP、TCP。修复直连 SOCKS5 的 NAT 和连通性测试使用错误 DNS 的问题。
- TUN 模式按代理实际连接的 IP 设置绕行路由。使用 Xray 的 XHTTP 节点在 Host 留空时继续沿用 SNI。
- 优化大批量模式规则的加载和编辑，自动去除重复项。新增 ChatGPT / Codex 进程规则，扩展 Unity Hub 规则以覆盖授权客户端和 Package Manager。
- 卸载 NetFilter 驱动前先停止服务，确认注销成功后再删除驱动文件。加强应用更新包解压时的路径检查。
- 更新 Mihomo 至 `1.19.35`、sing-box 至 `1.14.9`，刷新 PAC 规则并补齐直连列表。

## 2.1.5

- 修复打开核心设置页面时意外开启全局 Mux 的问题，并保留订阅更新时的节点 Mux 设置。
- 完善 TLS、REALITY、ECH 与 Hysteria2 证书固定的导入、分享和配置生成。
- 修复进程模式 UDP 分流、连接跟踪与中继资源释放问题。
- TUN 模式改用通用 x64 版 tun2socks，支持不具备 AVX2 的处理器。
- 更新 sing-box 至 `1.14.8`、NetFilter SDK 至 `1.7.9.8`。

## 2.1.4

- 应用内更新保留比发行包更新的本地内核，包括 sing-box 对应的 `libcronet.dll`。
- 下载页在检测或更新 pcap2socks 前检查抓包驱动与 Visual C++ v14 (x64) 运行库。

## 2.1.3

- 内置模式规则改用 JSON，并在升级后迁移旧版文本规则。
- 下载页显示解压、校验和替换进度，失败时尝试恢复已替换文件。
- 设置页新增 GitHub 镜像预设，修复关于页、下载页和节点列表的显示裁切。

## 2.1.2

见 [2.1.2 Release](https://github.com/NetchX/Netch/releases/tag/2.1.2)。

## 2.1.1

见 [2.1.1 Release](https://github.com/NetchX/Netch/releases/tag/2.1.1)。
