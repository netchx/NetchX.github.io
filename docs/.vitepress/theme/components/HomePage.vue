<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const { lang } = useData()
const isEn = computed(() => lang.value.toLowerCase().startsWith('en'))

const releases = 'https://github.com/NetchX/Netch/releases/latest'
const allReleases = 'https://github.com/NetchX/Netch/releases'
const github = 'https://github.com/NetchX/Netch'
const telegram = 'https://t.me/netch_channel'

const copy = {
  zh: {
    eyebrow: 'Windows x64 · 开源',
    lead1: '专为游戏加速打造的',
    lead2: 'Windows 网络代理客户端。',
    sub: '进程、TUN、共享与网页代理四种模式，支持 19 种代理协议。',
    download: '下载最新版',
    docs: '阅读文档',
    meta: 'Windows 10 1809+ · 管理员运行 · GPLv3',
    caption: 'Netch 2.x 开发版 · 场景页',
    facts: [
      { value: '4', label: '工作模式' },
      { value: '19', label: '代理协议' },
      { value: '7', label: '界面语言' },
      { value: 'GPLv3', label: '开源许可' }
    ],
    docEyebrow: '文档',
    docTitle: '安装、配置与排查',
    docSub: '从第一次连接到日常使用，按任务查找。',
    documents: [
      { no: '01', title: '快速开始', desc: '下载、完整解压，以管理员身份运行。', page: 'getting-started' },
      { no: '02', title: '工作模式', desc: '进程、TUN、共享与网页代理的区别。', page: 'modes' },
      { no: '03', title: '支持协议', desc: '协议、UDP 支持与默认核心对照。', page: 'protocols' },
      { no: '04', title: '常见问题', desc: '权限、系统要求与启动失败排查。', page: 'faq' }
    ],
    downloadEyebrow: '下载',
    downloadTitle: '选择发行包',
    allVersions: '所有版本',
    selfBadge: '推荐',
    frameworkBadge: '精简',
    selfTitle: '自带框架版',
    selfDesc: '无需安装额外运行时，适合大多数用户。',
    frameworkTitle: '系统框架版',
    frameworkDesc: '体积更小，需预先安装 .NET 10 Runtime。',
    systemLabel: '系统',
    runtimeLabel: '运行时',
    launchLabel: '启动',
    systemValue: 'Windows 10 1809+ / 11 x64',
    selfRuntime: '已内置 .NET 10 与 Windows App SDK',
    frameworkRuntime: '需安装 .NET 10 Runtime (x64)',
    launchValue: '完整解压后运行 Netch.App.exe',
    goDownload: '前往下载',
    downloadNote: '两个版本均以 .7z 压缩包发布。首次使用请完整解压并保留目录结构。',
    footerDocs: '文档'
  },
  en: {
    eyebrow: 'Windows x64 · Open source',
    lead1: 'A Windows proxy client',
    lead2: 'built for game acceleration.',
    sub: 'Process, TUN, Share and Web Proxy modes, with support for 19 protocols.',
    download: 'Download latest',
    docs: 'Read the docs',
    meta: 'Windows 10 1809+ · Run as administrator · GPLv3',
    caption: 'Netch 2.x development build · Scenes',
    facts: [
      { value: '4', label: 'Modes' },
      { value: '19', label: 'Protocols' },
      { value: '7', label: 'Languages' },
      { value: 'GPLv3', label: 'License' }
    ],
    docEyebrow: 'Documentation',
    docTitle: 'Install, configure, troubleshoot',
    docSub: 'Find what you need, from first launch to daily use.',
    documents: [
      { no: '01', title: 'Getting started', desc: 'Download, extract, and run as administrator.', page: 'getting-started' },
      { no: '02', title: 'Modes', desc: 'Process, TUN, Share and Web Proxy.', page: 'modes' },
      { no: '03', title: 'Protocols', desc: 'Protocol, UDP support and default core.', page: 'protocols' },
      { no: '04', title: 'FAQ', desc: 'Permissions, requirements and startup issues.', page: 'faq' }
    ],
    downloadEyebrow: 'Download',
    downloadTitle: 'Choose a package',
    allVersions: 'All releases',
    selfBadge: 'Recommended',
    frameworkBadge: 'Smaller',
    selfTitle: 'Self-contained',
    selfDesc: 'No extra runtime required. Best for most users.',
    frameworkTitle: 'Framework-dependent',
    frameworkDesc: 'Smaller download. Requires .NET 10 Runtime (x64).',
    systemLabel: 'System',
    runtimeLabel: 'Runtime',
    launchLabel: 'Launch',
    systemValue: 'Windows 10 1809+ / 11 x64',
    selfRuntime: 'Includes .NET 10 and Windows App SDK',
    frameworkRuntime: 'Requires .NET 10 Runtime (x64)',
    launchValue: 'Extract fully, then run Netch.App.exe',
    goDownload: 'Download',
    downloadNote: 'Both packages are published as .7z archives. Extract the entire archive and keep its directory structure.',
    footerDocs: 'Docs'
  }
}

const t = computed(() => (isEn.value ? copy.en : copy.zh))
const guideHome = computed(() => withBase(isEn.value ? '/en/guide/' : '/guide/'))

function guideHref(page: string) {
  return withBase(`${isEn.value ? '/en' : ''}/guide/${page}.html`)
}

const downloads = computed(() => [
  {
    featured: true,
    badge: t.value.selfBadge,
    title: t.value.selfTitle,
    desc: t.value.selfDesc,
    runtime: t.value.selfRuntime
  },
  {
    featured: false,
    badge: t.value.frameworkBadge,
    title: t.value.frameworkTitle,
    desc: t.value.frameworkDesc,
    runtime: t.value.frameworkRuntime
  }
])
</script>

<template>
  <main class="home">
    <section class="hero shell">
      <div class="hero-copy">
        <p class="eyebrow"><span class="status-dot"></span> {{ t.eyebrow }}</p>
        <h1>Netch</h1>
        <p class="lead">{{ t.lead1 }}<br />{{ t.lead2 }}</p>
        <p class="sub">{{ t.sub }}</p>
        <div class="actions">
          <a class="button primary" :href="releases">
            {{ t.download }}
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v7M4.8 6.6 8 9.8l3.2-3.2M3 11.5v1.2a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1.2" /></svg>
          </a>
          <a class="button secondary" :href="guideHref('getting-started')">{{ t.docs }}</a>
        </div>
        <p class="meta">{{ t.meta }}</p>
      </div>

      <div class="hero-visual">
        <div class="preview-shell">
          <img class="preview-light" :src="withBase(isEn ? '/app-preview-en.png' : '/app-preview.png')" :alt="isEn ? 'Netch Scenes screen preview' : 'Netch 场景页界面预览'" />
          <img class="preview-dark" :src="withBase(isEn ? '/app-preview-en-dark.png' : '/app-preview-dark.png')" :alt="isEn ? 'Netch Scenes screen dark preview' : 'Netch 场景页深色界面预览'" />
        </div>
        <p class="preview-caption">{{ t.caption }}</p>
      </div>
    </section>

    <section class="facts shell" aria-label="Netch overview">
      <div v-for="fact in t.facts" :key="fact.label" class="fact">
        <strong>{{ fact.value }}</strong><span>{{ fact.label }}</span>
      </div>
    </section>

    <section class="section shell">
      <div class="section-head">
        <p class="eyebrow">{{ t.docEyebrow }}</p>
        <h2>{{ t.docTitle }}</h2>
        <p>{{ t.docSub }}</p>
      </div>
      <div class="doc-grid">
        <a v-for="doc in t.documents" :key="doc.no" class="doc-card" :href="guideHref(doc.page)">
          <span class="doc-no">{{ doc.no }}</span>
          <h3>{{ doc.title }}</h3>
          <p>{{ doc.desc }}</p>
          <span class="doc-arrow">→</span>
        </a>
      </div>
    </section>

    <section id="download" class="section download-section">
      <div class="shell">
        <div class="section-head split">
          <div>
            <p class="eyebrow">{{ t.downloadEyebrow }}</p>
            <h2>{{ t.downloadTitle }}</h2>
          </div>
          <a class="text-link" :href="allReleases">{{ t.allVersions }} <span>→</span></a>
        </div>
        <div class="download-grid">
          <article v-for="plan in downloads" :key="plan.title" class="download-card" :class="{ featured: plan.featured }">
            <div class="badge" :class="{ muted: !plan.featured }">{{ plan.badge }}</div>
            <h3>{{ plan.title }}</h3>
            <p class="download-desc">{{ plan.desc }}</p>
            <dl>
              <div><dt>{{ t.systemLabel }}</dt><dd>{{ t.systemValue }}</dd></div>
              <div><dt>{{ t.runtimeLabel }}</dt><dd>{{ plan.runtime }}</dd></div>
              <div><dt>{{ t.launchLabel }}</dt><dd>{{ t.launchValue }}</dd></div>
            </dl>
            <a class="button full" :class="plan.featured ? 'primary' : 'secondary'" :href="releases">{{ t.goDownload }}</a>
          </article>
        </div>
        <p class="download-note">{{ t.downloadNote }}</p>
      </div>
    </section>

    <footer class="home-footer shell">
      <span>Netch · GPLv3</span>
      <nav>
        <a :href="github">GitHub</a>
        <a :href="telegram">Telegram</a>
        <a :href="guideHome">{{ t.footerDocs }}</a>
      </nav>
    </footer>
  </main>
</template>

<style scoped>
.shell {
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  padding-left: 32px;
  padding-right: 32px;
}

.home {
  color: var(--vp-c-text-1);
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 20px;
  color: var(--vp-c-text-2);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #2da44e;
  box-shadow: 0 0 0 3px rgba(45, 164, 78, 0.12);
}

.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
  gap: 72px;
  align-items: center;
  padding-top: 104px;
  padding-bottom: 72px;
}

.hero-copy h1 {
  margin: 0;
  font-size: clamp(64px, 8vw, 104px);
  font-weight: 650;
  line-height: 0.94;
  letter-spacing: -0.065em;
}

.lead {
  margin: 28px 0 0;
  max-width: 620px;
  font-size: clamp(22px, 2.6vw, 30px);
  font-weight: 520;
  line-height: 1.35;
  letter-spacing: -0.035em;
}

.sub {
  max-width: 540px;
  margin: 18px 0 0;
  color: var(--vp-c-text-2);
  font-size: 15px;
  line-height: 1.75;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 34px;
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 20px;
  border: 1px solid transparent;
  border-radius: 9px;
  font-size: 14px;
  font-weight: 550;
  line-height: 1;
  text-decoration: none;
  transition: background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease, transform 0.18s ease;
}

.button:hover {
  transform: translateY(-1px);
}

.button.primary {
  background: var(--vp-c-text-1);
  color: var(--vp-c-bg);
}

.button.primary:hover {
  background: var(--vp-c-brand-1);
  color: #fff;
}

.button.secondary {
  border-color: var(--vp-c-divider);
  background: transparent;
  color: var(--vp-c-text-1);
}

.button.secondary:hover {
  border-color: var(--vp-c-text-3);
  background: var(--vp-c-bg-alt);
}

.button svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.meta {
  margin: 18px 0 0;
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
}

.hero-visual {
  min-width: 0;
}

.preview-shell {
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: var(--vp-c-bg-elv);
  box-shadow: 0 28px 70px rgba(23, 23, 20, 0.12), 0 2px 8px rgba(23, 23, 20, 0.05);
}

.preview-shell img {
  display: block;
  width: 100%;
  height: auto;
}

.preview-shell .preview-dark {
  display: none;
}

.dark .preview-shell .preview-light {
  display: none;
}

.dark .preview-shell .preview-dark {
  display: block;
}

.preview-caption {
  margin: 12px 2px 0;
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
  font-size: 10px;
  letter-spacing: 0.04em;
  text-align: right;
}

.facts {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-top: 1px solid var(--vp-c-divider);
  border-bottom: 1px solid var(--vp-c-divider);
}

.fact {
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 24px 26px;
}

.fact + .fact {
  border-left: 1px solid var(--vp-c-divider);
}

.fact strong {
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.04em;
}

.fact span {
  color: var(--vp-c-text-3);
  font-size: 12px;
}

.section {
  padding-top: 104px;
  padding-bottom: 8px;
}

.section-head {
  max-width: 660px;
}

.section-head h2 {
  margin: 0;
  border: 0;
  padding: 0;
  font-size: clamp(30px, 3.5vw, 42px);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.045em;
}

.section-head > p:last-child:not(.eyebrow) {
  margin: 14px 0 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.7;
}

.section-head .eyebrow {
  margin-bottom: 14px;
}

.doc-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  overflow: hidden;
  margin-top: 34px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-divider);
}

.doc-card {
  position: relative;
  min-height: 190px;
  padding: 22px;
  background: var(--vp-c-bg);
  text-decoration: none;
  transition: background-color 0.18s ease;
}

.doc-card:hover {
  background: var(--vp-c-bg-alt);
}

.doc-no {
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
  font-size: 10px;
}

.doc-card h3 {
  margin: 32px 0 8px;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.doc-card p {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 12.5px;
  line-height: 1.65;
}

.doc-arrow {
  position: absolute;
  right: 20px;
  bottom: 18px;
  color: var(--vp-c-text-3);
  font-size: 16px;
  transition: color 0.18s ease, transform 0.18s ease;
}

.doc-card:hover .doc-arrow {
  color: var(--vp-c-text-1);
  transform: translateX(2px);
}

.download-section {
  padding-top: 104px;
  padding-bottom: 88px;
}

.section-head.split {
  display: flex;
  max-width: none;
  align-items: end;
  justify-content: space-between;
  gap: 24px;
}

.text-link {
  color: var(--vp-c-text-2);
  font-size: 13px;
  text-decoration: none;
}

.text-link span {
  display: inline-block;
  transition: transform 0.18s ease;
}

.text-link:hover {
  color: var(--vp-c-text-1);
}

.text-link:hover span {
  transform: translateX(2px);
}

.download-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-top: 34px;
}

.download-card {
  position: relative;
  padding: 26px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg);
}

.download-card.featured {
  border-color: var(--vp-c-text-1);
}

.badge {
  display: inline-flex;
  align-items: center;
  min-height: 22px;
  padding: 0 8px;
  border-radius: 5px;
  background: var(--vp-c-text-1);
  color: var(--vp-c-bg);
  font-family: var(--vp-font-family-mono);
  font-size: 10px;
  letter-spacing: 0.04em;
}

.badge.muted {
  border: 1px solid var(--vp-c-divider);
  background: transparent;
  color: var(--vp-c-text-2);
}

.download-card h3 {
  margin: 22px 0 6px;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.03em;
}

.download-desc {
  min-height: 42px;
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.6;
}

.download-card dl {
  margin: 24px 0 26px;
  border-top: 1px solid var(--vp-c-divider);
}

.download-card dl div {
  display: grid;
  grid-template-columns: 70px 1fr;
  gap: 14px;
  padding: 10px 0;
  border-bottom: 1px solid var(--vp-c-divider);
}

.download-card dt {
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
  font-size: 10px;
  line-height: 1.6;
}

.download-card dd {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 12px;
  line-height: 1.6;
}

.button.full {
  width: 100%;
}

.download-note {
  margin: 18px 0 0;
  color: var(--vp-c-text-3);
  font-size: 11px;
  line-height: 1.6;
}

.home-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding-top: 24px;
  padding-bottom: 40px;
  border-top: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-3);
  font-size: 11px;
}

.home-footer nav {
  display: flex;
  gap: 20px;
}

.home-footer a {
  color: var(--vp-c-text-2);
  text-decoration: none;
}

.home-footer a:hover {
  color: var(--vp-c-text-1);
}

.dark .preview-shell {
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.5), 0 2px 8px rgba(0, 0, 0, 0.3);
}

@media (max-width: 960px) {
  .hero {
    grid-template-columns: 1fr;
    gap: 44px;
    padding-top: 72px;
  }

  .hero-visual {
    max-width: 720px;
  }

  .doc-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .shell {
    padding-left: 20px;
    padding-right: 20px;
  }

  .hero {
    padding-top: 54px;
    padding-bottom: 52px;
  }

  .hero-copy h1 {
    font-size: 64px;
  }

  .lead {
    margin-top: 22px;
    font-size: 22px;
  }

  .actions {
    flex-direction: column;
    align-items: stretch;
  }

  .facts {
    grid-template-columns: repeat(2, 1fr);
  }

  .fact {
    padding: 18px 16px;
  }

  .fact:nth-child(3) {
    border-left: 0;
  }

  .fact:nth-child(n + 3) {
    border-top: 1px solid var(--vp-c-divider);
  }

  .section,
  .download-section {
    padding-top: 72px;
  }

  .doc-grid,
  .download-grid {
    grid-template-columns: 1fr;
  }

  .doc-card {
    min-height: 158px;
  }

  .section-head.split {
    align-items: start;
    flex-direction: column;
  }

  .download-section {
    padding-bottom: 64px;
  }

  .home-footer {
    align-items: start;
    flex-direction: column;
  }
}
</style>
