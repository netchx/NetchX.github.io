# 工作模式

Netch 提供四种工作模式。进程模式适合 PC 游戏，TUN 模式覆盖范围更广，共享模式面向主机和局域网设备，网页代理只处理浏览器流量。

| 模式 | 机制 | 适用场景 | 额外条件 |
| --- | --- | --- | --- |
| **进程模式** | NetFilter（默认）或 [WinDivert](https://github.com/basil00/WinDivert)（开发版），按进程与目标 IP 拦截 | PC 游戏，支持实时连接监控与热规则 | 系统 BFE 服务需运行 |
| **TUN 模式** | WinTUN + tun2socks + 内置 AioDNS | 难捕获游戏、UWP 与全局/分流路由 | 支持无 AVX2 的 x64 CPU |
| **共享模式** | `pcap2socks` 抓包转发 | 主机（PS / Xbox / Switch）及局域网设备 | 需安装 Npcap 与 VC++ x64 |
| **网页代理** | 本地混合端口 + WinINet / PAC 系统代理 | 浏览器与日常网页，免驱动、无 UDP 要求 | 无 |

断开连接后，可在「设置 → 网络 → 进程模式」中切换驱动。

<img class="guide-preview wide light-only" src="/driver.png" alt="选择 WinDivert 后显示未运行，提示缺少组件和管理员权限" />
<img class="guide-preview wide dark-only" src="/driver-dark.png" alt="深色设置页中 WinDivert 的缺件和权限提示" />

## 应用进程规则

可按进程名、目录或正则表达式匹配程序。开启「处理子进程」后，程序本身未命中时会继续匹配父进程。

只按进程代理时，将「代理这些 IP / CIDR」留空即可。TCP 和 UDP 可分别设置为代理或直连，DNS 劫持可单独指定出口。

更新模式规则后，在场景中选择 **ChatGPT / Codex** 可代理这两个应用，默认不处理本地回环连接。使用 Unity 时，选择 **Unity Hub** 可同时覆盖编辑器、授权客户端和 Package Manager。已有场景可以继续使用原来的 Unity 规则。

## 连接与热规则

在「连接」页可查看目标、速率、命中规则和实际出口，也可断开转发连接、添加或撤销临时规则。若要下次继续使用，请保存规则。

<img class="guide-preview wide light-only" src="/forwarded.png" alt="连接页中的 TCP、UDP、DNS 连接和实际出口" />
<img class="guide-preview wide dark-only" src="/forwarded-dark.png" alt="深色连接页中的进程、命中规则和流量" />

## 同步模式规则

在「下载」中检查规则更新时，Netch 会忽略 CRLF 与 LF 的差别以及文件末尾的单个换行。额外的空行、重复项或规则顺序变化仍会显示为差异。

当本地和远端都修改了同一文件时，默认保留本地。选择「使用远端」再同步可覆盖本地文件，选择「另存为副本」可保留两个版本。

## 组合方式

单场景支持多选**进程模式**，并叠加**网页代理**或**共享模式**并发运行。

同一场景中，不同进程模式可以使用独立线路。路径相同的独立线路会合并到同一张卡片。点击线路标题可为整组设置前置代理、出口节点和 TCP / UDP 线路，点击模式行可换组或独立设置；进程模式支持拖拽，非进程模式固定跟随默认线路，匹配顺序可在「优先级」中单独调整。详见[场景线路](./getting-started.md#scene-routes)。

**TUN 模式**可多选合并路由，但与上述三类模式互斥。

## 怎么选

- 只加速指定游戏：优先进程模式。
- 游戏无法被进程模式捕获，或需要全局路由：使用 TUN 模式。
- 主机、Switch 或局域网设备：使用共享模式。
- 只看网页：使用网页代理，不需要安装驱动。
