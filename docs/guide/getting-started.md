# 快速开始

## 1. 下载并解压

从 [下载页](/download.html) 选择发行包。自带框架版不需要额外安装运行时，适合大多数用户。

下载完成后完整解压，保留 `bin/`、`mode/`、`logging/`、`data/` 和 `licenses/` 目录。

## 2. 启动 Netch

以管理员身份运行根目录的 `Netch.App.exe`。

首次启动时，Windows 可能请求管理员权限或提示安装网络组件。进程模式依赖 NetFilter 驱动与系统 BFE 服务，TUN 模式需要创建虚拟网卡。

## 3. 导入节点

打开「节点」页面，导入订阅链接、剪贴板中的分享链接，或手动添加节点。

支持 Clash YAML、常见代理 URI 与二维码导入。订阅更新后，节点列表会按当前配置刷新。

### 订阅 User-Agent {#subscription-user-agent}

Netch 默认使用 Chrome 的 User-Agent 下载订阅。在「设置 → 网络 → 订阅 User-Agent」中，可以更改全局默认值，也可以添加、编辑或删除常用项。此设置只影响订阅请求的 `User-Agent`，不影响其他下载。

在首次向导中导入订阅，或在「节点」页添加、编辑订阅时，可以跟随全局默认，也可以单独选择内置预设、常用项或输入自定义值。在订阅编辑窗口中，还可以给自定义值命名并加入常用。

已有订阅的 User-Agent 留空时，会跟随全局默认。单独选择或手填的值会保留，修改全局默认或编辑、删除常用项都不会覆盖它。

<img class="subscription-preview light-only" src="/subscription-ua.png" alt="订阅编辑示意图，User-Agent 跟随全局默认的 Chrome 预设" />
<img class="subscription-preview dark-only" src="/subscription-ua-dark.png" alt="订阅编辑示意图，User-Agent 跟随全局默认的 Chrome 预设" />

### 出站 DNS {#outbound-dns}

在「设置 → 网络 → DNS」中，出站 DNS 用于解析节点域名和直接连接的 AioDNS 上游域名。如果本机 DNS 服务监听其他端口，可以填写 `127.0.0.1:5353` 或 `[::1]:5353`。默认使用 UDP，省略端口时使用 53。需要 TCP 时填写 `tcp://127.0.0.1:5353`。

出站 DNS 只接受 IP 地址。DoH 和 DoT 地址请填在 AioDNS 上游设置中。指定的出站 DNS 未返回可用地址时，Netch 会尝试系统 DNS。

## 4. 创建场景

在「场景」页面新建场景：

1. 选择节点。
2. 选择工作模式。
3. 选择要加速的进程或路由范围。
4. 保存并启动。

场景可以固定到托盘、设置全局快捷键，或在开机后自动连接。

## 目录说明

| 目录 | 内容 |
| --- | --- |
| `bin/` | 代理内核、驱动与辅助程序 |
| `mode/` | 内置规则与模式配置 |
| `logging/` | 运行日志 |
| `data/` | 用户配置、订阅与场景 |
| `licenses/` | 许可证与组件说明 |

## 更新

应用内更新会保留 `data/`、`logging/` 与 `mode/`。手动升级时，建议解压到新目录，再用旧目录的 `mode/` 和 `data/` 覆盖对应目录。

从 `2.0.0` 进行应用内升级时，需要先安装 `2.1.1`。
