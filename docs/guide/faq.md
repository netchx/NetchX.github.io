# 常见问题

## 为什么需要管理员权限？

进程模式需要加载 NetFilter 驱动，TUN 模式需要创建虚拟网卡，网页代理需要修改系统代理设置。普通权限无法完成这些操作。

## 支持哪些 Windows 版本？

支持 Windows 10 1809+ 与 Windows 11 x64。ARM64 设备无法加载随包提供的 x64 驱动。

## 为什么同一个订阅链接在其他客户端能导入，Netch 却找不到节点？

如果只有部分节点缺失，在「节点」页选择该订阅查看跳过原因。打开 `logging/application.log` 搜索 `Skipped`，可按分享链接行号或 YAML、JSON 条目序号定位出错的协议和参数。无需把完整订阅链接、密码或密钥发给他人。

遇到“参数有误”时，检查端口是否写成了 `0`，以及同一链接里的 `type`、`path` 等参数是否重复且取值不同。使用 UDP over TCP（UoT）时，Netch 支持版本 2。若链接明确要求版本 1，请向服务商索取兼容的节点配置。

如果订阅只包含远程 `proxy-providers`，请将提供者的节点列表地址单独添加为订阅。网页链接和登录页无法作为节点导入。订阅正文中的匿名 HTTP 或 HTTPS 代理需写明端口，例如 `https://proxy.example:443`。

部分服务会根据 [User-Agent](./getting-started.md#subscription-user-agent) 返回不同格式的内容。在「节点」页编辑这条订阅，按服务商建议选择预设或填写自定义 User-Agent，例如 `clash-verge/v2.5.10` 或 `v2rayN/7.25.6`。保存后更新这条订阅即可。

## 进程模式启动失败怎么办？

先确认系统 BFE 服务正在运行，再检查杀毒软件是否拦截了 Netch 的驱动或 Redirector 组件。Netch 的环境诊断会列出缺失或过期的文件。

## 反作弊软件提示 netfilter2.sys 不兼容怎么办？

进程模式使用 NetFilter 驱动。首次启用进程模式时，Netch 可能安装并注册 `netfilter2.sys`；断开连接不会自动卸载该驱动。部分反作弊软件（例如 Riot Vanguard）会把它识别为不兼容软件，出现 `VAN: INCOMPATIBLE SOFTWARE`。

- Netch 不提供绕过反作弊检测的方案，也不能保证与所有反作弊软件兼容。
- 如果不再使用进程模式，可在「设置」的维护操作中执行「卸载 NF 驱动服务」，然后重启系统。
- 仅切换到 TUN 或网页代理并不保证通过反作弊检查；请遵循游戏与反作弊服务的官方说明。
- 相关反馈：[#1218](https://github.com/NetchX/Netch/issues/1218)

## TUN 模式支持老 CPU 吗？

支持。TUN 模式使用通用 x64 版 tun2socks，不要求 AVX2 指令集。

## 共享模式需要安装什么？

需要 Npcap 与 Microsoft Visual C++ v14 (x64) 运行库。下载页会在检测或更新 pcap2socks 前检查依赖。

## 下载哪个版本？

优先选择自带框架版，不需要额外安装运行时。系统框架版体积更小，但需要预先安装 .NET 10 Runtime (x64)。

## 更新会丢失配置吗？

应用内更新会保留 `data/`、`logging/` 和 `mode/`。手动升级时，先解压到新目录，再用旧目录的 `mode/` 和 `data/` 覆盖对应目录。

## 在哪里反馈问题？

在 [GitHub Issues](https://github.com/NetchX/Netch/issues) 提交问题，并附上应用版本、系统版本、运行日志与复现步骤。
