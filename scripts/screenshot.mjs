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

await mkdir(previewDir, { recursive: true })
const browser = await chromium.launch({ headless: true, channel: 'msedge' })

try {
  await captureAppPreview(browser)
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
} finally {
  await browser.close()
}

console.log(`Preview images written to ${previewDir}`)
