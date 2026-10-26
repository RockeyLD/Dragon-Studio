---
title: Tear Cipher
slug: tear-cipher
year: '2026'
status: released
tagline: 一条印满乱码的纸带，对半撕开，下半截露出真正的字母。
summary: Tear Cipher 是一个单文件网页工具：把想说的话变成一条看起来像乱码的纸带，撕开的瞬间才读出英文。字形可以自己手写画出来。
tags: ['Web', 'Canvas', 'Generative']
thumbnail:
  image: /thumbnails/tear-cipher.jpg
  accent: '#2be0ff'
  pattern: diagonal
links:
  - label: Live
    href: 'https://rockeyld.github.io/Tear-Cipher/'
  - label: Source
    href: 'https://github.com/RockeyLD/Tear-Cipher'
featured: true
order: 1
draft: false
---

## 这是什么

一条长条纸，上半截是看不懂的符号，下半截平静地写着英文。不撕开的时候，两截在接缝处严丝合缝地连成一个毫无意义的图案。

它的用途是发暗号：把截图发出去，对方撕一下就知道内容。

## 字形是自己画的

26 个字母不是字体，是矢量笔画。工具里带一个手绘画板，一个字母一格，画完就能用。默认那套是手绘的。

所以这个东西的天花板不在代码，在画得好不好看。

## 技术上值得说的

- **单文件**：CSS、JS、图标、素材全内联，没有构建步骤，双击就能跑。
- **三层 canvas**：整张纸、上半截、下半截各一层。撕之前只显示整张，超过阈值才切成两半——不然接缝会留一条白线。
- **撕痕**：撕裂路径是算出来的折线，两半用互补的裁切路径、互相错开 0.7px，看起来才像纸被撕断而不是切开。
- **导出**：保存 PNG 走 2× 离屏重绘，不是放大截图；微信内置浏览器不让下载，就换成"长按图片保存"的提示层。
- **导出成品页**：可以把一条纸带导出成独立的 HTML，发给别人打开就能撕。

## 还没做的

- 更多字体风格的字形预设
- 手绘画板的撤销栈目前只有一层
