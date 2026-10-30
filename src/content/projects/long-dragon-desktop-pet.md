---
title: Long Dragon
slug: long-dragon-desktop-pet
year: '2026'
status: released
tagline: 一只住在你桌面上的龙。它自己散步、发呆、喷火，你还能把它抓起来甩到墙上。
summary: 透明置顶的 Electron 桌面宠物。整只龙就是一张静态图，靠逐列软体变形走出走路、冲刺、下蹲、起飞的味道；行为是活跃期和安静期交替，时长和方向都不固定，所以看起来不像循环录像。
tags: ['中文', '英文']
thumbnail:
  image: /thumbnails/long-dragon-desktop-pet.jpg
  accent: '#2be0ff'
  pattern: grid
links:
  - label: 下载安装
    href: 'https://github.com/RockeyLD/long-dragon-desktop-pet/releases/latest'
  - label: 源码
    href: 'https://github.com/RockeyLD/long-dragon-desktop-pet'
order: 0
draft: false
---

## 这是什么

Windows 装 `.exe`，macOS 解压拖进 Applications，然后它就在你屏幕底层走来走去了。透明窗口、永远置顶、不抢焦点，你干活它自己找事做。

## 一张图，怎么动起来

没有骨骼，没有序列帧，全项目只有一张龙的 PNG。

做法是把图按 2px 一列切开，每列按一条行进波独立上下偏移，身上同时挂 2.15 个波。走路时波跑得快、幅度大；睡觉时同一个函数把速度压到 0.62、幅度压到 0.3，就变成呼吸。九个动作共用这一套，只换参数。

好处是动作之间不用做过渡——参数是连续变的，龙的身体自然也连得上。

## 它脑子里在想什么

两个阶段来回切：**活跃期**（走、冲刺、喷火、蹦、起飞）和**安静期**（歇、睡、蹲、张望）。

每个动作的时长、速度、方向都是区间里随机取的，所以没有一段能看出循环。行为逻辑 `roam.js` 是纯函数，不依赖 Electron，能脱离界面单独跑单测——这部分我真写了测试。

## 飞起来，再滑下来

飞行是唯一会离开地面的动作：在整块屏幕里折线巡航，飞完交给重力。但落地速度封了顶（240px/s，张翅膀滑翔），否则按 1600px/s² 的自由落体从屏幕顶上砸下来，看着不像会飞，像被扔下去了。

起跳初速 430，峰值约 58px。数字都是调到看起来对为止，没有物理正确性可言。

## 甩墙

抓住它、甩出去，甩得越用力飞得越远，撞到左右墙或天花板会粘住并开始爬——包括倒着爬。最多同时养 8 只，可以排成一行。

Sleepy mode 一开，全部躺下、缩到一半大小，让出桌面。

## 下载

当前版本 `0.2.1`，装完会自动更新。

- **Windows**：`Long-Dragon-Setup-0.2.1.exe`，双击装完桌面有快捷方式。找不到龙就看系统托盘，右键出所有选项。
- **macOS**：`Long-Dragon-0.2.1-arm64-mac.zip`，解压拖进 Applications。没做公证，第一次要右键 → 打开。

MIT 协议，源码在 GitHub。
