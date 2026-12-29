# Netch 官网

Netch 的官方网站与文档，基于 VitePress 构建并通过 GitHub Pages 发布。

## 本地开发

```powershell
npm install
npm run dev
```

## 构建

```powershell
npm run build
```

构建产物位于 `docs/.vitepress/dist`。

## 官方更新清单

主仓库的 `Netch Update Metadata` 在 `docs/public/updates/v1/` 写入签名后的 `update.json`、`cores.json` 和 `rules.json`。VitePress 原样发布这些文件。官网不持有签名私钥。上线前请勿提交示例清单或测试密钥。

稳定版同步会更新双语下载页中的版本与两种包的链接、更新日志和首页版本。更改这些页面的版本格式时，同步修改主仓库 `Other/updates/sync.mjs` 的匹配规则和测试。预发布只更新程序清单。部署失败可在官网单独重跑 Pages 工作流。

下载校验提示的中英文亮色和暗色示例由 `node scripts/screenshot.mjs --updates-only` 生成。
