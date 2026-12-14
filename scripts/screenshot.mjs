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

// npm run screenshot -- --subscription-only works without the local Scenes mockup.
async function captureSubscriptionPreview(browser) {
  const page = await browser.newPage({ offline: true, deviceScaleFactor: 2 })
  for (const en of [false, true]) {
    await page.setContent(`<!doctype html><html lang="${en ? 'en' : 'zh-CN'}"><style>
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
    </main></html>`)
    for (const colorScheme of ['light', 'dark']) {
      await page.emulateMedia({ colorScheme })
      await page.locator('main').screenshot({
        path: path.join(root, 'docs', 'public', `subscription-ua${en ? '-en' : ''}${colorScheme === 'dark' ? '-dark' : ''}.png`),
        omitBackground: true
      })
    }
  }
  await page.close()
}

async function captureImportResult(browser) {
  const page = await browser.newPage({ offline: true, deviceScaleFactor: 2 })
  for (const en of [false, true]) {
    await page.setContent(`<!doctype html><html lang="${en ? 'en' : 'zh-CN'}"><style>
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
    </main></html>`)
    for (const colorScheme of ['light', 'dark']) {
      await page.emulateMedia({ colorScheme })
      await page.locator('main').screenshot({
        path: path.join(root, 'docs', 'public', `subscription-result${en ? '-en' : ''}${colorScheme === 'dark' ? '-dark' : ''}.png`),
        omitBackground: true
      })
    }
  }
  await page.close()
}

// Offline example of the transport fields in NodeEditor. Regenerate with --http-only.
async function captureHttpEditor(browser) {
  const page = await browser.newPage({ offline: true, deviceScaleFactor: 2 })
  for (const en of [false, true]) {
    await page.setContent(`<!doctype html><html lang="${en ? 'en' : 'zh-CN'}"><style>
      :root { color-scheme: light dark; --line: light-dark(#e5e5e5, #ffffff17) }
      body { margin: 0; color: light-dark(#1b1b1b, white); font: 14px/20px "Segoe UI Variable Text", "Segoe UI", "Microsoft YaHei UI", sans-serif }
      main { display: grid; gap: 9px; width: 440px; box-sizing: border-box; padding: 18px 22px 22px; background: light-dark(#fafafa, #2b2b2b); border: 1px solid var(--line); border-radius: 8px }
      div { box-sizing: border-box; margin-top: 4px; min-height: 32px; padding: 5px 10px; background: light-dark(white, #ffffff0e); border: 1px solid var(--line); border-bottom-color: light-dark(#8a8a8a, #ffffff8b); border-radius: 4px }
      .choice { border-bottom-color: light-dark(#ccc, #ffffff2b) }
      .choice::after { content: ""; float: right; width: 7px; height: 7px; margin: 4px; border: solid currentColor; border-width: 0 1.5px 1.5px 0; transform: rotate(45deg) }
      .active { border-bottom: 2px solid light-dark(#005fb8, #60cdff); padding-bottom: 4px; background: light-dark(white, #1f1f1f) }
      .multi { min-height: 56px }
    </style><main>
      <section>${en ? 'Transport' : '传输'}<div class="choice">tcp</div></section>
      <section>${en ? 'Request host' : '请求主机'}<div>cdn.example.com</div></section>
      <section>${en ? 'Path / service name' : '路径 / 服务名'}<div>/api</div></section>
      <section>${en ? 'Header type' : '伪装类型'}<div>http</div></section>
      <section>${en ? 'HTTP method' : 'HTTP 方法'}<div class="active">GET</div></section>
      <section>${en ? 'Additional HTTP paths' : '其他 HTTP 路径'}<div class="multi">/news<br>/assets</div></section>
      <section>${en ? 'HTTP headers' : 'HTTP 请求头'}<div class="multi">Accept: */*<br>User-Agent: Example/1.0</div></section>
    </main></html>`)
    for (const colorScheme of ['light', 'dark']) {
      await page.emulateMedia({ colorScheme })
      await page.locator('main').screenshot({
        path: path.join(root, 'docs', 'public', `http-editor${en ? '-en' : ''}${colorScheme === 'dark' ? '-dark' : ''}.png`),
        omitBackground: true
      })
    }
  }
  await page.close()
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
  await app.screenshot({ path: path.join(root, 'docs', 'public', 'app-preview.png') })
  await page.evaluate(() => document.querySelector('#mk')?.classList.add('dark'))
  await page.waitForTimeout(150)
  await app.screenshot({ path: path.join(root, 'docs', 'public', 'app-preview-dark.png') })

  await page.evaluate(() => document.querySelector('#mk')?.classList.remove('dark'))
  await app.evaluate((element) => {
    const pairs = [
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

const subscriptionOnly = process.argv.includes('--subscription-only')
const importOnly = process.argv.includes('--import-only')
const httpOnly = process.argv.includes('--http-only')
const all = !subscriptionOnly && !importOnly && !httpOnly
const browser = await chromium.launch({ headless: true, channel: 'msedge' })
try {
  if (all || subscriptionOnly) await captureSubscriptionPreview(browser)
  if (all || importOnly) await captureImportResult(browser)
  if (all || httpOnly) await captureHttpEditor(browser)
  if (all) {
    await captureAppPreview(browser)
    await captureSitePreviews(browser)
  }
} finally {
  await browser.close()
}

console.log(`Preview images written to ${all ? previewDir : path.join(root, 'docs', 'public')}`)
