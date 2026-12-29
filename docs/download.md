# 下载 Netch

最新版本：[`2.3.1`](https://github.com/netchx/netch/releases/tag/2.3.1)

[前往 GitHub Releases 下载](https://github.com/NetchX/Netch/releases/latest)

## 选择发行包

| 发行包 | 运行时 | 适合 |
| --- | --- | --- |
| [**自带框架版**](https://github.com/netchx/netch/releases/download/2.3.1/Netch-2.3.1-winui-x64-self-contained.7z) | 已内置 .NET 10 与 Windows App SDK | 大多数用户，无需额外安装 |
| [**系统框架版**](https://github.com/netchx/netch/releases/download/2.3.1/Netch-2.3.1-winui-x64-framework-dependent.7z) | 需安装 .NET 10 Runtime (x64) | 已安装运行时、希望使用精简包 |

两个版本均为 `.7z` 压缩包，预装 Mihomo。需要 Xray 或 sing-box 时，可在「下载」页提前安装，也可在首次连接时确认下载。离线安装方法见[常见问题](./guide/faq.md)。

## 系统要求

| 项目 | 要求 |
| --- | --- |
| 系统 | Windows 10 1809+ / Windows 11 x64 |
| 权限 | 管理员权限 |
| 进程模式 | 系统 BFE 服务 |
| 共享模式 | Npcap 与 Visual C++ v14 (x64) |
| 系统框架版 | .NET 10 Runtime (x64) |

## 安装

1. 下载对应发行包。
2. 完整解压，保留目录结构。
3. 以管理员身份运行 `Netch.App.exe`。
4. 导入节点并创建场景。

不要直接在压缩软件中运行，也不要把 `Netch.App.exe` 单独复制到其他目录。

## 校验与更新

从 2.3.1 首次升级时，旧客户端仍可能遇到 GitHub API 限流。请取消未经验证的下载。[了解签名更新与校验失败的处理方法](./guide/faq.md#为什么更新被阻止)。

每个 Release 页面都提供两个压缩包的 SHA256。手动升级时，解压到新目录，再用旧目录的 `mode/` 和 `data/` 替换对应目录。

从 `2.0.0` 进行应用内升级时，需要先安装 `2.1.1`。
