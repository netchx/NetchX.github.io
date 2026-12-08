import { defineConfig } from 'vitepress'

const editLink = {
  pattern: 'https://github.com/NetchX/NetchX.github.io/edit/main/docs/:path'
}

const zhTheme = {
  nav: [
    { text: '文档', link: '/guide/' },
    { text: '下载', link: '/download.html' },
    { text: '更新日志', link: '/changelog.html' }
  ],
  sidebar: {
    '/guide/': [
      {
        text: '开始',
        items: [
          { text: '文档首页', link: '/guide/' },
          { text: '快速开始', link: '/guide/getting-started.html' }
        ]
      },
      {
        text: '使用',
        items: [
          { text: '工作模式', link: '/guide/modes.html' },
          { text: '支持协议', link: '/guide/protocols.html' },
          { text: '常见问题', link: '/guide/faq.html' }
        ]
      }
    ]
  },
  footer: {
    message: '基于 GPLv3 发布',
    copyright: 'Netch'
  },
  docFooter: {
    prev: '上一页',
    next: '下一页'
  },
  outline: {
    level: [2, 3],
    label: '本页目录'
  },
  lastUpdated: {
    text: '最后更新'
  },
  darkModeSwitchLabel: '主题',
  lightModeSwitchTitle: '切换到浅色模式',
  darkModeSwitchTitle: '切换到深色模式',
  sidebarMenuLabel: '菜单',
  returnToTopLabel: '回到顶部',
  editLink: {
    ...editLink,
    text: '在 GitHub 编辑此页'
  }
}

const enTheme = {
  nav: [
    { text: 'Docs', link: '/en/guide/' },
    { text: 'Download', link: '/en/download.html' },
    { text: 'Changelog', link: '/en/changelog.html' }
  ],
  sidebar: {
    '/en/guide/': [
      {
        text: 'Get started',
        items: [
          { text: 'Documentation', link: '/en/guide/' },
          { text: 'Getting started', link: '/en/guide/getting-started.html' }
        ]
      },
      {
        text: 'Usage',
        items: [
          { text: 'Modes', link: '/en/guide/modes.html' },
          { text: 'Protocols', link: '/en/guide/protocols.html' },
          { text: 'FAQ', link: '/en/guide/faq.html' }
        ]
      }
    ]
  },
  footer: {
    message: 'Released under GPLv3',
    copyright: 'Netch'
  },
  docFooter: {
    prev: 'Previous',
    next: 'Next'
  },
  outline: {
    level: [2, 3],
    label: 'On this page'
  },
  lastUpdated: {
    text: 'Last updated'
  },
  darkModeSwitchLabel: 'Theme',
  lightModeSwitchTitle: 'Switch to light theme',
  darkModeSwitchTitle: 'Switch to dark theme',
  sidebarMenuLabel: 'Menu',
  returnToTopLabel: 'Return to top',
  editLink: {
    ...editLink,
    text: 'Edit this page on GitHub'
  }
}

export default defineConfig({
  lang: 'zh-CN',
  title: 'Netch',
  description: '专为游戏加速打造的 Windows x64 开源网络代理客户端',
  site: 'https://netchx.github.io',
  base: '/',
  cleanUrls: false,
  lastUpdated: true,
  sitemap: {
    hostname: 'https://netchx.github.io'
  },
  head: [
    ['link', { rel: 'icon', href: '/logo.png' }],
    ['meta', { name: 'theme-color', content: '#fbfbfa' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Netch' }],
    ['meta', { property: 'og:title', content: 'Netch' }]
  ],
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      description: '专为游戏加速打造的 Windows x64 开源网络代理客户端',
      themeConfig: zhTheme
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      description: 'A Windows x64 open-source proxy client built for game acceleration',
      themeConfig: enTheme
    }
  },
  themeConfig: {
    logo: '/logo.png',
    siteTitle: 'Netch',
    socialLinks: [
      { icon: 'github', link: 'https://github.com/NetchX/Netch' }
    ],
    langMenuLabel: 'Change language'
  }
})
