---
title: Shrimp's Alchemy Encyclopedia
slug: shrimps-alchemy
year: '2025'
status: released
tagline: 把一款合成游戏的全部配方摊成一张可以拖拽、缩放、搜索的星图。
summary: 一款合成类游戏的民间百科。所有元素和配方都是从游戏源码里实时解析出来的，不手抄一份数据——游戏更新，它跟着更新。
tags: ['Web', 'Canvas', 'Data']
thumbnail:
  image: /thumbnails/shrimps-alchemy.jpg
  accent: '#4fc3f7'
  pattern: orbit
links:
  - label: Live
    href: 'https://rockeyld.github.io/Shrimp-s-Alchemy-Encyclopedia/'
  - label: Source
    href: 'https://github.com/RockeyLD/Shrimp-s-Alchemy-Encyclopedia'
order: 2
draft: false
---

## 这是什么

一款合成游戏里，"A + B = C" 这样的关系有几百条。文档式的配方表没人看得下去，所以做成了一张力导向的图：每个元素是一个节点，每条配方是两条有方向的边。

拖拽平移，滚轮缩放，点一个元素就会亮起它上游的原料和下游的产物。

## 数据是活的

这是整个项目最关键的一条：**不硬编码配方**。

页面加载时去抓游戏本体的源码，用正则把配方、加密配方、元素名和图标、终局物品全部解析出来。抓不到就退回本地缓存，界面上会有一个小徽章告诉你当前是实时数据、缓存还是出错。

游戏作者改一次东西，这个百科不用动。

## 图上的颜色是有含义的

- 有配方但游戏里没有名字的"幽灵元素"：透明节点 + 青色虚线
- 游戏明确标记的终局物品：金色虚线 + 星标
- 从没被当作原料用过的元素：红色虚线
- 分类没覆盖到的元素：半透明绿，一眼能看出是漏网的

## 技术上值得说的

- 单文件，Canvas 手写力导向布局，没有引任何图可视化库
- 布局稳定后持续跑一个很轻的漂浮动画，图不会死板
- 暗/亮双主题，Canvas 颜色单独一套
- 图标走 CSS mask，新增图标只要丢一个 SVG 进 `Image/`

## 一个诚实的提醒

这个项目的生死取决于游戏作者。对方哪天改了源码格式，解析器就得跟着改。
