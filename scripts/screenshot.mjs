import { execFileSync } from 'node:child_process'
import { createServer } from 'node:http'
import { readFile, mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { chromium } from 'playwright'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'docs', '.vitepress', 'dist')
const previewDir = path.join(root, 'preview')
const mockupPath = path.resolve(root, '..', 'Netch', 'docs', 'winui3', 'mockups.html')
const port = 4173

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
}

// Each offline example is rendered in both languages and color schemes.
async function captureExample(browser, file, render) {
  const page = await browser.newPage({ offline: true, deviceScaleFactor: 2 })
  try {
    for (const en of [false, true]) {
      await page.setContent(render(en))
      for (const colorScheme of ['light', 'dark']) {
        await page.emulateMedia({ colorScheme })
        const name = `${file}${en ? '-en' : ''}${colorScheme === 'dark' ? '-dark' : ''}.png`
        await page.locator('main').screenshot({
          path: path.join(root, 'docs', 'public', name),
          omitBackground: true
        })
      }
    }
  } finally {
    await page.close()
  }
}

function subscriptionExample(en) {
  return `<!doctype html><html lang="${en ? 'en' : 'zh-CN'}"><style>
      :root { color-scheme: light dark; --accent: light-dark(#005fb8, #60cdff); --line: light-dark(#e5e5e5, #ffffff17) }
      body { margin: 0; color: light-dark(#1b1b1b, white); font: 14px "Segoe UI Variable Text", "Segoe UI", "Microsoft YaHei UI", sans-serif }
      main { width: 440px; box-sizing: border-box; border: 1px solid var(--line); border-radius: 8px; overflow: hidden; background: light-dark(white, #2b2b2b) }
      section { display: grid; gap: 14px; padding: 20px 24px }
      strong { font-size: 20px; font-weight: 600 }
      label, small { display: block; color: light-dark(#616161, #c5c5c5) }
      small { font-size: 12px; line-height: 1.45; margin-top: 5px }
      div, button { padding: 6px 9px; border-radius: 5px; background: light-dark(white, #ffffff0f); border: 1px solid var(--line); color: inherit; font: inherit }
      div { margin-top: 4px; border-bottom-color: light-dark(#8a8a8a, #ffffff8b) }
      .choice { border-bottom: 2px solid var(--accent) }
      .choice::after { content: ""; float: right; width: 7px; height: 7px; margin: 3px; border: solid currentColor; border-width: 0 2px 2px 0; transform: rotate(45deg) }
      b { display: inline-grid; place-content: center; margin-right: 8px; width: 18px; height: 18px; border-radius: 3px; font-weight: 400 }
      footer { display: flex; gap: 8px; padding: 18px 24px; border-top: 1px solid var(--line); background: light-dark(#f3f3f3, #202020) }
      button { flex: 1 }
      b, button:first-child { color: light-dark(white, black); background: var(--accent); border-color: var(--accent) }
    </style><main>
      <section>
        <strong>${en ? 'Subscription' : '订阅'}</strong>
        <article><label>${en ? 'Name' : '名称'}</label><div>Office</div></article>
        <article><label>${en ? 'Subscription URL' : '订阅链接'}</label><div>https://sub.example.com/...</div></article>
        <article><label>${en ? 'Auto-update interval (hours, 0 = manual)' : '自动更新间隔（小时，0 为手动）'}</label><div>6</div></article>
        <article>
          <label>User-Agent</label>
          <div class="choice">${en ? 'Follow global (Chrome · Windows)' : '跟随全局（当前：Chrome · Windows）'}</div>
          <small>Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36</small>
        </article>
        <span><b>✓</b>${en ? 'Enabled' : '启用'}</span>
      </section>
      <footer><button>${en ? 'Save' : '保存'}</button><button>${en ? 'Cancel' : '取消'}</button></footer>
    </main></html>`
}

function importExample(en) {
  return `<!doctype html><html lang="${en ? 'en' : 'zh-CN'}"><style>
      :root { color-scheme: light dark; --line: light-dark(#dedede, #ffffff22) }
      body { margin: 0; color: light-dark(#1b1b1b, white); font: 13px/1.55 "Segoe UI Variable Text", "Segoe UI", "Microsoft YaHei UI", sans-serif }
      main { width: 530px; border: 1px solid var(--line); border-radius: 8px; background: light-dark(#fafafa, #2b2b2b); padding: 12px; display: flex; align-items: center; justify-content: space-between; gap: 14px }
      section { color: light-dark(#616161, #c5c5c5) }
      strong { color: light-dark(#1b1b1b, white); font-size: 15px; font-weight: 600 }
      aside { color: light-dark(#915400, #ffce76) }
      .subscription-page { color: light-dark(#005fb8, #60cdff); padding: 2px 0 }
      nav { white-space: nowrap }
      button { font: inherit; color: inherit; padding: 5px 9px; background: light-dark(white, #ffffff0e); border: 1px solid var(--line); border-radius: 5px }
      span { border-left: 1px solid var(--line); padding-left: 8px; margin-left: 8px }
    </style><main>
      <section><strong>Office</strong><div>https://sub.example.com/...</div>
        <div>${en ? 'Updates every 6 h' : '每 6 小时更新'}</div>
        <div class="subscription-page">${en ? 'Subscription page' : '订阅详情'} · panel.example.com</div>
        <aside>${en ? 'Skipped 3 (invalid values 2, missing fields 1).' : '跳过 3 个（参数有误 2、缺少参数 1）。'}</aside>
      </section>
      <nav><button>⟳　${en ? 'Update' : '更新'}<span>⌄</span></button>　···</nav>
    </main></html>`
}

function editorExample(en, editor) {
  return `<!doctype html><html lang="${en ? 'en' : 'zh-CN'}"><style>
      :root { color-scheme: light dark; --line: light-dark(#e5e5e5, #ffffff17) }
      body { margin: 0; color: light-dark(#1b1b1b, white); font: 14px/20px "Segoe UI Variable Text", "Segoe UI", "Microsoft YaHei UI", sans-serif }
      main { display: grid; gap: 9px; width: 440px; box-sizing: border-box; padding: 18px 22px 22px; background: light-dark(#fafafa, #2b2b2b); border: 1px solid var(--line); border-radius: 8px }
      div { box-sizing: border-box; margin-top: 4px; min-height: 32px; padding: 5px 10px; background: light-dark(white, #ffffff0e); border: 1px solid var(--line); border-bottom-color: light-dark(#8a8a8a, #ffffff8b); border-radius: 4px }
      .choice { border-bottom-color: light-dark(#ccc, #ffffff2b) }
      .choice::after { content: ""; float: right; width: 7px; height: 7px; margin: 4px; border: solid currentColor; border-width: 0 1.5px 1.5px 0; transform: rotate(45deg) }
      .active { border-bottom: 2px solid light-dark(#005fb8, #60cdff); padding-bottom: 4px; background: light-dark(white, #1f1f1f) }
      .multi { min-height: 56px }
      .mieru { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 10px }
      .mieru .choice { display: flex; align-items: center; justify-content: space-between }
      .mieru .choice::after { margin: 0 2px 3px 5px }
    </style><main class="${editor}">
      ${editor === 'mieru' ? `
      <section>${en ? 'Profile name' : '配置名称'}<div>Office</div></section>
      <section>${en ? 'MTU' : '最大传输单元'}<div class="active">1400</div></section>
      <section>${en ? 'Transport' : '传输'}<div class="choice">UDP</div></section>
      <section>${en ? 'Port range' : '端口范围'}<div>2010-2020</div></section>
      <section>${en ? 'Multiplexing' : '多路复用'}<div class="choice">MULTIPLEXING_LOW</div></section>
      <section>${en ? 'Handshake mode' : '握手模式'}<div class="choice">HANDSHAKE_NO_WAIT</div></section>
      ` : `
      <section>${en ? 'Transport' : '传输'}<div class="choice">tcp</div></section>
      <section>${en ? 'Request host' : '请求主机'}<div>cdn.example.com</div></section>
      <section>${en ? 'Path / service name' : '路径 / 服务名'}<div>/api</div></section>
      <section>${en ? 'Header type' : '伪装类型'}<div>http</div></section>
      <section>${en ? 'HTTP method' : 'HTTP 方法'}<div class="active">GET</div></section>
      <section>${en ? 'Additional HTTP paths' : '其他 HTTP 路径'}<div class="multi">/news<br>/assets</div></section>
      <section>${en ? 'HTTP headers' : 'HTTP 请求头'}<div class="multi">Accept: */*<br>User-Agent: Example/1.0</div></section>
      `}
    </main></html>`
}

function routeEditorExample(en) {
  const icon = (body, size = 16, stroke = 1.8) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`
  const icons = {
    gamepad: icon(`
      <path d="M7 8h10a4.5 4.5 0 0 1 4.3 5.8l-.8 2.7a2.4 2.4 0 0 1-4.2.8l-1.1-1.3a2.2 2.2 0 0 0-1.7-.8h-3a2.2 2.2 0 0 0-1.7.8l-1.1 1.3a2.4 2.4 0 0 1-4.2-.8l-.8-2.7A4.5 4.5 0 0 1 7 8Z"/>
      <path d="M7.5 11v3M6 12.5h3M15 11.4h.01M17 13.4h.01"/>
    `, 19, 1.7),
    sliders: icon(`
      <path d="M4 7h8M16 7h4M4 12h3M11 12h9M4 17h8M16 17h4"/>
      <circle cx="14" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="14" cy="17" r="2"/>
    `, 15, 1.7),
    globe: icon('<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>'),
    pulse: icon('<path d="M3 12h4l2.2-5.5 4 11L15.5 12H21"/>', 13, 1.9),
    route: icon(`
      <circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/>
      <path d="M6 16V9a3 3 0 0 1 3-3h7"/>
    `, 18, 1.8),
    server: icon(`
      <rect x="4" y="4.5" width="16" height="6.5" rx="2"/><rect x="4" y="13" width="16" height="6.5" rx="2"/>
      <path d="M8 7.7h.01M8 16.2h.01M12 7.7h4.5M12 16.2h4.5"/>
    `, 18, 1.7),
    pencil: icon(`
      <path d="M4.5 19.5h4l10-10a2.1 2.1 0 0 0-3-3l-10 10v3Z"/>
      <path d="M14 8l2.5 2.5"/>
    `, 15, 1.7),
    chevron: icon('<path d="M6 9l6 6 6-6"/>', 11, 2.2),
    lock: icon('<rect x="5.5" y="10" width="13" height="9.5" rx="2.2"/><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10"/>', 11, 2),
    plus: icon('<path d="M12 5v14M5 12h14"/>', 13, 2),
    sort: icon('<path d="M8 9l4-4 4 4M8 15l4 4 4-4"/>', 12, 2)
  }
  return `<!doctype html><html lang="${en ? 'en' : 'zh-CN'}"><style>
      :root {
        color-scheme: light dark;
        --text: light-dark(#1b1b1b, #ffffff);
        --secondary: light-dark(#3f3f3f, #e0e0e0);
        --muted: light-dark(#616161, #c9c9c9);
        --accent: light-dark(#005fb8, #60cdff);
        --accent-soft: light-dark(#edf5fe, #60cdff18);
        --success: light-dark(#0f7b0f, #6ccb5f);
        --line: light-dark(#e4e4e4, #ffffff18);
        --line-strong: light-dark(#b8b8b8, #ffffff52);
        --panel: light-dark(#fafafa, #2b2b2b);
        --card: light-dark(#ffffff, #323232);
        --well: light-dark(#f4f4f4, #393939);
        --primary-text: light-dark(#ffffff, #151515);
      }
      * { box-sizing: border-box; }
      body { margin: 0; color: var(--text); font: 13px/1.45 "Segoe UI Variable Text", "Segoe UI", "Microsoft YaHei UI", "Microsoft YaHei", sans-serif }
      button, input { font: inherit; color: inherit; }
      main { width: 440px; padding: 14px 8px; border: 1px solid var(--line); border-radius: 8px; background: var(--panel); overflow: hidden }
      .content { width: 422px }
      .topbar { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 30px; margin-bottom: 10px }
      h1 { margin: 0; font-size: 19px; line-height: 26px; font-weight: 600; letter-spacing: -.015em }
      .top-actions { display: flex; align-items: center; gap: 4px }
      .test-btn { display: inline-flex; align-items: center; gap: 5px; height: 30px; padding: 0 7px; border: 0; border-radius: 5px; background: transparent; color: var(--accent); font-size: 12.5px; font-weight: 600; white-space: nowrap }
      .options-btn { display: inline-flex; align-items: center; justify-content: center; width: 30px; height: 30px; padding: 0; border: 1px solid var(--line); border-radius: 6px; background: var(--card); color: var(--secondary) }
      .scene-row { display: flex; align-items: center; gap: 8px; margin-bottom: 9px }
      .icon-select { display: inline-flex; align-items: center; justify-content: center; flex: 0 0 38px; width: 38px; height: 38px; padding: 0; border: 1px solid var(--line); border-bottom-color: var(--line-strong); border-radius: 6px; background: var(--card); color: var(--text) }
      .scene-name { flex: 1; min-width: 0; height: 38px; padding: 0 11px; border: 1px solid var(--line); border-bottom-color: var(--line-strong); border-radius: 6px; background: var(--card); color: var(--text); font-size: 13.5px; font-weight: 600; outline: none }
      .summary-row { display: flex; align-items: center; justify-content: space-between; min-height: 24px; padding: 0 2px; margin-bottom: 8px }
      .summary-count { color: var(--muted); font-size: 12px; font-variant-numeric: tabular-nums }
      .priority-btn { display: inline-flex; align-items: center; gap: 4px; height: 24px; padding: 0 4px; border: 0; border-radius: 4px; background: transparent; color: var(--accent); font-size: 12px; font-weight: 600 }
      .routes { display: flex; flex-direction: column; gap: 14px }
      .route-card { padding: 10px 10px 10px 11px; border: 1px solid var(--line); border-radius: 8px; background: var(--card) }
      .route-head { display: flex; align-items: center; gap: 7px; min-height: 26px }
      .route-icon { display: inline-flex; align-items: center; justify-content: center; flex: 0 0 24px; width: 24px; height: 24px }
      .route-icon.route { color: var(--accent) }
      .route-icon.server { color: var(--success) }
      .route-title { font-size: 13.5px; font-weight: 600; letter-spacing: -.005em; white-space: nowrap }
      .route-title .arrow { margin: 0 2px; color: var(--muted); font-weight: 500 }
      .badge-default { display: inline-flex; align-items: center; height: 20px; padding: 0 6px; border-radius: 4px; background: var(--accent-soft); color: var(--accent); font-size: 11px; font-weight: 600; white-space: nowrap }
      .edit-btn { display: inline-flex; align-items: center; justify-content: center; flex: 0 0 26px; width: 26px; height: 26px; margin-left: auto; padding: 0; border: 1px solid transparent; border-radius: 5px; background: transparent; color: var(--muted) }
      .mode-row { display: flex; flex-direction: column; gap: 6px; margin-top: 16px }
      .mode-item { display: inline-flex; align-items: center; gap: 12px; width: 100%; min-height: 40px; padding: 6px 12px; border: 1px solid var(--line); border-radius: 6px; background: var(--well); color: var(--secondary); font-size: 13px; line-height: 18px; white-space: nowrap }
      .mode-item.process { color: var(--text) }
      .mode-item.locked { background: var(--card); color: var(--muted) }
      .mode-item .label { min-width: 0; overflow: hidden; text-overflow: ellipsis }
      .mode-item .glyph { margin-left: auto; flex: 0 0 auto; color: var(--muted) }
      .add-mode { display: inline-flex; align-items: center; justify-content: center; flex: 0 0 36px; width: 36px; height: 30px; padding: 0; border: 1px dashed var(--line-strong); border-radius: 6px; background: transparent; color: var(--muted) }
      .new-route { display: flex; align-items: center; justify-content: center; gap: 6px; width: 100%; height: 35px; margin-top: 8px; padding: 0; border: 1px dashed var(--line-strong); border-radius: 7px; background: transparent; color: var(--secondary); font-size: 12.5px; font-weight: 600 }
      .footer { display: flex; justify-content: flex-end; gap: 8px; margin-top: 12px }
      .dialog-btn { height: 32px; min-width: 74px; padding: 0 16px; border: 1px solid var(--line); border-bottom-color: var(--line-strong); border-radius: 5px; background: var(--card); color: var(--text); font-size: 12.5px; font-weight: 600 }
      .dialog-btn.primary { border-color: var(--accent); background: var(--accent); color: var(--primary-text) }
    </style><main>
      <div class="content">
        <header class="topbar">
          <h1>${en ? 'Edit scene' : '编辑场景'}</h1>
          <div class="top-actions">
            <button class="test-btn" type="button">${icons.pulse}<span>${en ? 'Test route' : '测试线路'}</span></button>
            <button class="options-btn" type="button" aria-label="${en ? 'Options: global hotkey and tray' : '选项：全局热键和托盘'}">${icons.sliders}</button>
          </div>
        </header>
        <div class="scene-row">
          <button class="icon-select" type="button" aria-label="${en ? 'Scene icon' : '场景图标'}">${icons.gamepad}</button>
          <input class="scene-name" type="text" value="${en ? 'PC games' : 'PC 游戏'}" readonly aria-label="${en ? 'Scene name' : '场景名称'}" />
        </div>
        <div class="summary-row">
          <span class="summary-count">${en ? '2 routes · 3 modes' : '2 条线路 · 3 个模式'}</span>
          <button class="priority-btn" type="button">${icons.sort}<span>${en ? 'Priority' : '优先级'}</span></button>
        </div>
        <div class="routes">
          <section class="route-card">
            <div class="route-head">
              <span class="route-icon route">${icons.route}</span>
              <span class="route-title">HKG 02<span class="arrow">→</span>HKG 01</span>
              <span class="badge-default">${en ? 'Default' : '默认'}</span>
              <button class="edit-btn" type="button" aria-label="${en ? 'Edit route' : '编辑线路'}">${icons.pencil}</button>
              <button class="add-mode" type="button" aria-label="${en ? 'Add mode' : '添加模式'}">${icons.plus}</button>
            </div>
            <div class="mode-row">
              <button class="mode-item process" type="button">${icons.gamepad}<span class="label">Age of Empires IV</span><span class="glyph">${icons.chevron}</span></button>
              <span class="mode-item locked">${icons.globe}<span class="label">${en ? 'PAC Web Proxy' : 'PAC 网页代理'}</span><span class="glyph">${icons.lock}</span></span>
            </div>
          </section>
          <section class="route-card">
            <div class="route-head">
              <span class="route-icon server">${icons.server}</span>
              <span class="route-title">HKG 03</span>
              <button class="edit-btn" type="button" aria-label="${en ? 'Edit route' : '编辑线路'}">${icons.pencil}</button>
              <button class="add-mode" type="button" aria-label="${en ? 'Add mode' : '添加模式'}">${icons.plus}</button>
            </div>
            <div class="mode-row">
              <button class="mode-item process" type="button">${icons.gamepad}<span class="label">COD18</span><span class="glyph">${icons.chevron}</span></button>
            </div>
          </section>
        </div>
        <button class="new-route" type="button">${icons.plus}<span>${en ? 'New route' : '新建线路'}</span></button>
        <footer class="footer">
          <button class="dialog-btn" type="button">${en ? 'Cancel' : '取消'}</button>
          <button class="dialog-btn primary" type="button">${en ? 'Save' : '保存'}</button>
        </footer>
      </div>
    </main></html>`
}

async function captureAppPreview(browser) {
  if (!existsSync(mockupPath)) {
    throw new Error(`WinUI mockup not found: ${mockupPath}`)
  }

  const page = await browser.newPage({
    viewport: { width: 1200, height: 900 },
    deviceScaleFactor: 2
  })
  await page.goto(pathToFileURL(mockupPath).href, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)

  const appLocator = page.locator('.w').filter({ hasText: '全局 TUN' }).first()
  await appLocator.waitFor({ state: 'visible' })
  const app = await appLocator.elementHandle()
  if (!app) throw new Error('WinUI scene preview not found')
  await app.evaluate(element => {
    const spacer = element.querySelector('.tb .s')
    const status = document.createElement('span')
    status.style.cssText = 'display:inline-flex;align-items:center;gap:7px;background:var(--ctl);border:1px solid var(--ctlb);border-radius:5px;padding:3px 9px;color:var(--ac)'
    status.innerHTML = '<span style="width:12px;height:12px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%"></span>2 个任务进行中 <span>⌄</span>'
    spacer.before(status)
  })
  await app.screenshot({ path: path.join(root, 'docs', 'public', 'app-preview.png') })
  await page.evaluate(() => document.querySelector('#mk')?.classList.add('dark'))
  await page.waitForTimeout(150)
  await app.screenshot({ path: path.join(root, 'docs', 'public', 'app-preview-dark.png') })

  await page.evaluate(() => document.querySelector('#mk')?.classList.remove('dark'))
  await app.evaluate((element) => {
    const pairs = [
      ['2 个任务进行中', '2 tasks in progress'],
      ['新建场景', 'New scene'],
      ['节点不可用', 'Node unavailable'],
      ['Steam / Apex 加速', 'Steam / Apex'],
      ['进程模式', 'Process'],
      ['路由规则', 'Routing'],
      ['仅浏览器', 'Browser only'],
      ['最近使用', 'Recent'],
      ['运行中', 'Running'],
      ['全局', 'Global'],
      ['联机', 'Console'],
      ['开发', 'Dev'],
      ['语音', 'Voice'],
      ['流媒体', 'Streaming'],
      ['共享', 'Share'],
      ['进程', 'Process'],
      ['场景', 'Scenes'],
      ['节点', 'Nodes'],
      ['模式', 'Modes'],
      ['下载', 'Downloads'],
      ['日志', 'Logs'],
      ['关于', 'About'],
      ['设置', 'Settings'],
      ['已运行', 'Uptime'],
      ['延迟', 'Latency'],
      ['小时前', 'hours ago'],
      ['天前', 'days ago'],
      ['昨天', 'Yesterday'],
      ['上周', 'Last week']
    ]
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
    let node
    while ((node = walker.nextNode())) {
      let text = node.nodeValue
      for (const [from, to] of pairs) text = text.split(from).join(to)
      node.nodeValue = text
    }
  })
  await app.screenshot({ path: path.join(root, 'docs', 'public', 'app-preview-en.png') })
  await page.evaluate(() => document.querySelector('#mk')?.classList.add('dark'))
  await page.waitForTimeout(150)
  await app.screenshot({ path: path.join(root, 'docs', 'public', 'app-preview-en-dark.png') })
  await page.close()
}

function startServer() {
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url, `http://127.0.0.1:${port}`)
      let filePath = path.join(dist, decodeURIComponent(url.pathname))
      if (url.pathname.endsWith('/')) filePath = path.join(filePath, 'index.html')
      if (!path.extname(filePath)) filePath += '.html'
      if (!existsSync(filePath)) filePath = path.join(dist, '404.html')

      const data = await readFile(filePath)
      res.writeHead(200, { 'Content-Type': mime[path.extname(filePath)] || 'application/octet-stream' })
      res.end(data)
    } catch {
      res.writeHead(404)
      res.end('Not found')
    }
  })

  return new Promise((resolve) => {
    server.listen(port, '127.0.0.1', () => resolve(server))
  })
}

async function capturePage(browser, url, output, viewport, dark = false, fullPage = true) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 1.5,
    colorScheme: dark ? 'dark' : 'light'
  })
  const page = await context.newPage()
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  if (dark) {
    await page.evaluate(() => document.documentElement.classList.add('dark'))
    await page.waitForTimeout(150)
  }
  await page.screenshot({
    path: output,
    fullPage
  })
  await context.close()
}

async function captureHeading(browser, url, heading, output) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1.5
  })
  const page = await context.newPage()
  await page.goto(url, { waitUntil: 'networkidle' })
  const target = page.locator('h2', { hasText: heading }).first()
  await target.waitFor({ state: 'visible' })
  const targetHandle = await target.elementHandle()
  if (!targetHandle) throw new Error(`Heading not found: ${heading}`)
  await page.evaluate((element) => {
    const top = element.getBoundingClientRect().top + window.scrollY - 120
    window.scrollTo(0, top)
  }, targetHandle)
  await page.waitForTimeout(150)
  await page.screenshot({ path: output, fullPage: false })
  await context.close()
}

async function captureSitePreviews(browser) {
  await mkdir(previewDir, { recursive: true })
  execFileSync('npm', ['run', 'build'], { cwd: root, stdio: 'inherit', shell: true })

  const server = await startServer()
  try {
    await capturePage(
      browser,
      `http://127.0.0.1:${port}/`,
      path.join(previewDir, 'home-desktop.png'),
      { width: 1440, height: 1000 }
    )
    await capturePage(
      browser,
      `http://127.0.0.1:${port}/`,
      path.join(previewDir, 'home-desktop-hero.png'),
      { width: 1440, height: 1000 },
      false,
      false
    )
    await capturePage(
      browser,
      `http://127.0.0.1:${port}/`,
      path.join(previewDir, 'home-desktop-dark.png'),
      { width: 1440, height: 1000 },
      true
    )
    await capturePage(
      browser,
      `http://127.0.0.1:${port}/`,
      path.join(previewDir, 'home-mobile.png'),
      { width: 390, height: 844 }
    )
    await capturePage(
      browser,
      `http://127.0.0.1:${port}/`,
      path.join(previewDir, 'home-mobile-hero.png'),
      { width: 390, height: 844 },
      false,
      false
    )
    await capturePage(
      browser,
      `http://127.0.0.1:${port}/guide/getting-started.html`,
      path.join(previewDir, 'docs-desktop.png'),
      { width: 1440, height: 1000 }
    )
    await capturePage(
      browser,
      `http://127.0.0.1:${port}/en/`,
      path.join(previewDir, 'home-en-desktop-hero.png'),
      { width: 1440, height: 1000 },
      false,
      false
    )
    await capturePage(
      browser,
      `http://127.0.0.1:${port}/en/`,
      path.join(previewDir, 'home-en-desktop.png'),
      { width: 1440, height: 1000 }
    )
    await capturePage(
      browser,
      `http://127.0.0.1:${port}/en/`,
      path.join(previewDir, 'home-en-mobile-hero.png'),
      { width: 390, height: 844 },
      false,
      false
    )
    await capturePage(
      browser,
      `http://127.0.0.1:${port}/en/guide/getting-started.html`,
      path.join(previewDir, 'docs-en-desktop.png'),
      { width: 1440, height: 1000 }
    )
    await capturePage(
      browser,
      `http://127.0.0.1:${port}/guide/faq.html`,
      path.join(previewDir, 'faq-zh-desktop.png'),
      { width: 1440, height: 1000 }
    )
    await capturePage(
      browser,
      `http://127.0.0.1:${port}/en/guide/faq.html`,
      path.join(previewDir, 'faq-en-desktop.png'),
      { width: 1440, height: 1000 }
    )
    await captureHeading(
      browser,
      `http://127.0.0.1:${port}/guide/faq.html`,
      '反作弊软件提示 netfilter2.sys 不兼容怎么办？',
      path.join(previewDir, 'faq-zh-anticheat.png')
    )
    await captureHeading(
      browser,
      `http://127.0.0.1:${port}/en/guide/faq.html`,
      'Anti-cheat software reports netfilter2.sys as incompatible',
      path.join(previewDir, 'faq-en-anticheat.png')
    )
  } finally {
    server.close()
  }
}

function updateExample(en) {
  return `<!doctype html><html lang="${en ? 'en' : 'zh-CN'}"><style>
    :root { color-scheme: light dark; --line: light-dark(#dedede,#494949); --muted: light-dark(#626262,#ccc) }
    body { margin:0; font:14px "Segoe UI","Microsoft YaHei UI",sans-serif; color:light-dark(#202020,#fff) }
    main { box-sizing:border-box; width:680px; padding:22px; background:light-dark(#f5f5f5,#202020); border-radius:10px }
    header,section { display:flex; align-items:center; gap:14px }
    header { font-size:22px; font-weight:600; margin-bottom:16px }
    small { margin-left:auto; font-size:13px; font-weight:400; color:var(--muted) }
    button,section,aside { background:light-dark(#fff,#2b2b2b); border:1px solid var(--line); border-radius:7px; padding:14px }
    button { color:inherit; font:14px "Segoe UI","Microsoft YaHei UI",sans-serif; padding:7px 14px }
    aside { background:light-dark(#fff4ce,#433519); line-height:1.6; margin-bottom:12px }
    div { font:13px Consolas,monospace; color:var(--muted); margin-top:5px }
    span { margin-left:auto; color:light-dark(#005fb8,#60cdff) }
    section+section { margin-top:8px }
  </style><main>
    <header>${en ? 'Downloads' : '下载'}<small>${en ? 'Last checked 18:20' : '上次检查 18:20'}</small><button>⟳　${en ? 'Check for updates' : '检查更新'}</button></header>
    <aside>${en ? 'Showing cached versions. Check again to confirm the latest version.' : '显示的是缓存版本。请重新检查以确认最新版本。'}</aside>
    <section><article><b>Netch</b><div>${en ? 'Development build' : '开发版'}</div></article><span>${en ? 'Release notes' : '更新日志'}</span></section>
    <section><article><b>Mihomo</b><div>1.19.36</div></article><small>•••</small></section>
  </main></html>`
}

const examples = [
  ['--updates-only', 'verify-download', updateExample],
  ['--subscription-only', 'subscription-ua', subscriptionExample],
  ['--import-only', 'subscription-result', importExample],
  ['--http-only', 'http-editor', en => editorExample(en, 'http')],
  ['--mieru-only', 'mieru-editor', en => editorExample(en, 'mieru')],
  ['--route-only', 'scene-routes', routeEditorExample]
]
const selected = examples.filter(([flag]) => process.argv.includes(flag))
const appOnly = process.argv.includes('--app-only')
const all = selected.length === 0 && !appOnly
const browser = await chromium.launch({ headless: true, channel: 'msedge' })
try {
  for (const [, file, render] of all ? examples : selected) {
    await captureExample(browser, file, render)
  }
  if (all || appOnly) await captureAppPreview(browser)
  if (all) await captureSitePreviews(browser)
} finally {
  await browser.close()
}

console.log(`Preview images written to ${all ? previewDir : path.join(root, 'docs', 'public')}`)
