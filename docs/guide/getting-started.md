# 快速开始

## 1. 下载并解压

从 [下载页](/download.html) 选择发行包。自带框架版不需要额外安装运行时，适合大多数用户。

下载完成后完整解压，保留 `bin/`、`mode/`、`logging/`、`data/` 和 `licenses/` 目录。

## 2. 启动 Netch

以管理员身份运行根目录的 `Netch.App.exe`。

首次启动时，Windows 可能请求管理员权限或提示安装网络组件。进程模式依赖 NetFilter 驱动与系统 BFE 服务，TUN 模式需要创建虚拟网卡。

Netch 随包提供 Mihomo、进程、TUN 和共享模式组件。首次启动需要 sing-box 或 Xray 的节点时，确认下载后会自动继续。也可在「下载 → 程序与核心」提前安装，或从核心行的「更多操作」选择「从 ZIP 安装」。

<img class="guide-preview light-only" src="/downloads.png" alt="下载页中的可选核心" />
<img class="guide-preview dark-only" src="/downloads-dark.png" alt="下载页中的可选核心" />

「设置 → 更新与下载 → 下载通道」默认使用 GitHub。选择「自动」后，GitHub 下载失败时会通过所选 HTTPS 镜像重试一次。手动取消不会触发重试。订阅下载不受此设置影响。

<img class="guide-preview light-only" src="/sources.png" alt="自动下载通道与所选 HTTPS 镜像" />
<img class="guide-preview dark-only" src="/sources-dark.png" alt="自动下载通道与所选 HTTPS 镜像" />

## 3. 导入节点

打开「节点」页面，导入订阅链接、剪贴板中的分享链接，或手动添加节点。

选择「导入 → 从文件导入」可打开 `.yaml`、`.yml`、`.txt`、`.json` 和 WireGuard `.conf` 文件。也可从剪贴板导入分享链接、Base64 列表和配置文本。支持的[订阅格式和参数](./protocols.md#subscription-formats)包括 Clash、Shadowsocks SIP008、sing-box 和 Xray。

首次向导会采用服务商提供的订阅名称和建议更新间隔。更新已有订阅时，Netch 保留你的名称和间隔。服务商提供详情页时，订阅卡片会显示「订阅详情」和网站域名，点击后打开。

启动时，Netch 会在后台更新到期的订阅。自动连接使用本地节点，无需等待更新完成。开启「设置 → 更新与下载 → 打开时自动更新订阅」后，每次启动都会在后台更新所有已启用的订阅。

点击标题栏的订阅进度，可查看每个订阅的更新状态。更新期间仍可使用已有节点。更新失败时，点击「重试失败项」只重试失败的订阅。窗口隐藏到托盘时，仅在有失败项时发送一条汇总通知。

部分节点无法导入时，订阅卡片会显示跳过的数量和原因。全部解析失败时，已有节点会保留。部分成功时，分组会更新为本次成功导入的节点。

<img class="guide-preview light-only" src="/subscription-result.png" alt="订阅更新示意，跳过 3 个节点，其中 2 个参数有误、1 个缺少参数" />
<img class="guide-preview dark-only" src="/subscription-result-dark.png" alt="订阅更新示意，跳过 3 个节点，其中 2 个参数有误、1 个缺少参数" />

### 节点测速 {#node-latency}

点击「测速」主按钮，按按钮上显示的方式测试当前列表。分组和搜索筛选都会生效。要更改默认测速方式，请前往「设置 → 网络 → 测速方式 · STUN」。右键测速、批量测速和自动测速也使用这个默认值。

点击按钮右侧的箭头，选择「当前列表」或「全部节点」，再点一种方式即可立即测速。范围和方式仅本次生效。测速期间点击「停止测速」，未完成的节点会恢复上次结果。

<img class="guide-preview light-only" src="/node-test.png" alt="节点测速菜单，当前列表 5 个节点，全部 8 个节点，默认使用智能混合" />
<img class="guide-preview dark-only" src="/node-test-dark.png" alt="节点测速菜单，当前列表 5 个节点，全部 8 个节点，默认使用智能混合" />

测速结果以毫秒显示。TCPing、ICMPing 和智能混合的 TCP 预检在首选 IP 失败后，会尝试该节点自己的备用 IP。

智能混合会对适用的节点先做 TCP 预检。若缺少代理核心而采用了预检结果，测速方式列会显示 TCPing。窗口较窄时，将鼠标悬停在延迟值上即可查看测速方式。

### 订阅 User-Agent {#subscription-user-agent}

Netch 默认使用 Chrome 的 User-Agent 下载订阅。在「设置 → 网络 → 订阅 User-Agent」中，可以更改全局默认值，也可以添加、编辑或删除常用项。此设置只影响订阅请求的 `User-Agent`，不影响其他下载。

在首次向导中导入订阅，或在「节点」页添加、编辑订阅时，可以跟随全局默认，也可以单独选择内置预设、常用项或输入自定义值。在订阅编辑窗口中，还可以给自定义值命名并加入常用。

已有订阅的 User-Agent 留空时，会跟随全局默认。单独选择或手填的值会保留，修改全局默认或编辑、删除常用项都不会覆盖它。

<img class="guide-preview light-only" src="/subscription-ua.png" alt="订阅编辑示意图，User-Agent 跟随全局默认的 Chrome 预设" />
<img class="guide-preview dark-only" src="/subscription-ua-dark.png" alt="订阅编辑示意图，User-Agent 跟随全局默认的 Chrome 预设" />

### 出站 DNS {#outbound-dns}

在「设置 → 网络 → DNS」中，出站 DNS 用于解析节点域名和直接连接的 AioDNS 上游域名。如果本机 DNS 服务监听其他端口，可以填写 `127.0.0.1:5353` 或 `[::1]:5353`。默认使用 UDP，省略端口时使用 53。需要 TCP 时填写 `tcp://127.0.0.1:5353`。

出站 DNS 的服务器地址必须是 IP。使用加密 DNS 时，可填写 `tls://1.1.1.1`（DoT，默认端口 853）或 `https://1.1.1.1/dns-query`（DoH，默认端口 443）。服务器证书需要对该 IP 有效。请按服务商提供的大小写填写 DoH 路径和参数。

如果服务商只提供域名，请在 AioDNS 上游设置中填写。出站 DNS 未返回可用地址时，Netch 会尝试系统 DNS。

## 4. 创建场景

首次使用向导时，在左侧选择「指定程序」「网页代理」或「全部流量（TUN）」，在右侧配置所选模式。

在「场景」页面点击「新建场景」。

1. 在左侧勾选一个或多个模式，右侧选择一个出口节点。两侧都能搜索，切换搜索词会保留已选项。
2. 按需选择场景图标并填写场景名称。名称留空时，会根据所选模式自动生成。
3. 选好模式和出口节点后，点击「创建」。如需配置分流或前置代理，先点击「分流与前置代理」进入[场景线路](#scene-routes)设置。
4. 创建完成后，在场景页启动场景。

<img class="guide-preview wide light-only" src="/scene-create.png" alt="新建场景，已选择两个模式和出口节点 HKG 01" />
<img class="guide-preview wide dark-only" src="/scene-create-dark.png" alt="深色主题下新建场景，已选择两个模式和出口节点 HKG 01" />

编辑已有场景时会直接打开线路编辑窗口，可调整模式归组、前置代理、出口节点、TCP / UDP 线路和优先级。

### 场景线路 {#scene-routes}

从新建场景窗口的「分流与前置代理」进入，或编辑已有场景时，都会打开这套线路编辑界面。进程模式使用相同的独立线路设置时，会归在同一张卡片下。手动选定出口的模式会保持独立，即使它与当前默认出口相同。希望模式随默认线路一起切换时，点击模式行并选「跟随默认」。

- 每个模式独占一行。点击线路标题右侧的「＋」添加或移入模式。用「新建线路」单独设置出口。
- 点击线路标题编辑整组。设置前置 A 和出口 B 后，流量从本机经过 A、B 到达目标。每条线路最多一个前置。
- 按需分别选择 TCP 和 UDP 出口。默认卡片还可单独设置 DNS。开启 DNS 代理时，DNS 跟随默认 UDP 线路。若默认 UDP 直连，请显式指定 DNS 线路。
- 拖动进程模式行可以换组。网页代理、TUN 和共享模式固定跟随默认线路。TUN 的两个协议都需要代理节点，直连目标请用 TUN 绕过规则。

换组不改变优先级。点击「优先级」调整顺序。多个模式命中同一进程时，目标 IP 也要符合对应模式的规则。多进程场景中新增的临时进程规则使用默认线路，需要代理 UDP 时请先确认默认线路支持 UDP。

点击「测试线路」，卡片会显示 TCP 的 HTTP 测速和 UDP 的 NAT 测试结果。结果不会改写节点列表中的延迟。

<img class="guide-preview light-only" src="/scene-routes.png" alt="编辑场景，按行显示 2 条线路、3 个模式，默认卡片为 HKG 02 → HKG 01，包含 Age of Empires IV 和锁定的 PAC 网页代理，另一张卡片为 HKG 03 与 COD18" />
<img class="guide-preview dark-only" src="/scene-routes-dark.png" alt="编辑场景，按行显示 2 条线路、3 个模式，默认卡片为 HKG 02 → HKG 01，包含 Age of Empires IV 和锁定的 PAC 网页代理，另一张卡片为 HKG 03 与 COD18" />

这些独立线路和前置代理只能由单个兼容的 Mihomo 核心承载，不能在同一场景中混用 sing-box、Xray 或其他核心。若线路引用的节点失效，请在编辑场景中重新选择有效节点后再启动。

点击标题栏的选项图标，可将场景固定到托盘或设置全局快捷键；场景也可以在开机后自动连接。

## 目录说明

| 目录 | 内容 |
| --- | --- |
| `bin/` | 代理内核、驱动与辅助程序 |
| `mode/` | 内置规则与模式配置 |
| `logging/` | 运行日志 |
| `data/` | 用户配置、订阅与场景 |
| `licenses/` | 许可证与组件说明 |

## 更新

Netch 默认每 24 小时自动检查一次程序、核心和模式规则的更新，常驻托盘时也会检查。你可以在「设置 → 更新与下载 → 自动检查更新」中调整间隔或关闭自动检查。

自动检查失败后，Netch 会等到下个检查周期再试。如需立即重试，请点击「下载 → 检查更新」。

应用内更新会保留 `data/`、`logging/` 与 `mode/`。手动升级时，建议解压到新目录，再用旧目录的 `mode/` 和 `data/` 覆盖对应目录。

从 `2.0.0` 进行应用内升级时，需要先安装 `2.1.1`。
