import { defineConfig } from 'vitepress'

const baseURL = process.env.BASE_URL || '/area/'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base: baseURL,
  title: 'Get Area',
  description: '小学五六年级关于求阴影部分面积的题目',
  appearance: false,
  cleanUrls: true,
  head: [['link', { rel: 'icon', href: `${baseURL}logo.svg` }]],
  markdown: {
    math: true
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: '/logo.svg',
    outline: { label: '本页目录', level: [2, 3] },
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '返回顶部',
    docFooter: { prev: '上一篇', next: '下一篇' },
    nav: [
      { text: '首页', link: '/' },
      {
        text: '多边形',
        items: [
          { text: '练习一', link: '/polygon/01' },
          { text: '练习二', link: '/polygon/02' },
          { text: '练习三', link: '/polygon/03' }
        ]
      },
      {
        text: '圆形',
        items: [
          { text: '练习一', link: '/circle/01' },
          { text: '练习二', link: '/circle/02' },
          { text: '练习三', link: '/circle/03' }
        ]
      }
    ],

    sidebar: [
      {
        text: '多边形',
        items: [
          { text: '练习一', link: '/polygon/01' },
          { text: '练习二', link: '/polygon/02' },
          { text: '练习三', link: '/polygon/03' }
        ]
      },
      {
        text: '圆形',
        items: [
          { text: '练习一', link: '/circle/01' },
          { text: '练习二', link: '/circle/02' },
          { text: '练习三', link: '/circle/03' }
        ]
      }
    ]
  }
})
