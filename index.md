---
# https://vitepress.dev/reference/default-theme-home-page
layout: home

hero:
  name: '求面积'
  text: 阴影部分面积的题目
  tagline: 周静宸小朋友，你加油！
  actions:
    - theme: brand
      text: 多边形
      link: /polygon/01
    - theme: brand
      text: 圆形
      link: /circle/01
  image:
    src: /logo.svg

features:
  - icon: ✈️
    title: 图案展示
    details: 高清矢量图片展示，不失真。
  - icon: 🌺
    title: 思路分析
    details: 解题思路分析，一目了然。
  - icon: ✏️
    title: 列式步骤
    details: 解答步骤算式，方便核对。
---

<style>
:root {
  --vp-home-hero-name-color: transparent;
  --vp-home-hero-name-background: -webkit-linear-gradient(-45deg, var(--vp-c-brand-1) 5%, var(--vp-c-brand-next));

  --vp-home-hero-image-background-image: linear-gradient(-45deg, var(--vp-c-brand-1) 15%, var(--vp-c-brand-next) 55%);
  --vp-home-hero-image-filter: blur(40px);
}

@media (min-width: 640px) {
  :root {
    --vp-home-hero-image-filter: blur(56px);
  }
}

@media (min-width: 960px) {
  :root {
    --vp-home-hero-image-filter: blur(72px);
  }
}
</style>
