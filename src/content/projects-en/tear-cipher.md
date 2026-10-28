---
title: Tear Cipher
slug: tear-cipher
year: '2026'
status: released
tagline: A paper strip covered in noise. Tear it in half and the real letters appear underneath.
summary: Tear Cipher is a single-file web tool — it turns what you want to say into a strip that reads as noise, and only gives up the message when someone tears it. The letterforms are hand-drawn, by you if you want.
tags: ['Chinese', 'English', 'Tool', 'Canvas']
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

## What it is

A long paper strip. The upper half is unreadable symbols, the lower half calmly spells out English. Untorn, the two halves meet at the seam perfectly and form one meaningless pattern.

The point is sending a coded message: screenshot it, send it, and the recipient tears it to read.

## The letterforms are drawn, not typed

Those 26 letters are not a font, they are vector strokes. The tool ships a drawing pad — one cell per letter, draw it and it works. The default set is hand-drawn.

So the ceiling on this thing is not the code. It is how well you draw.

## Worth mentioning technically

- **Single file.** CSS, JS, icons and assets all inlined. No build step, double-click to run.
- **Three canvases.** The whole strip, the top half, the bottom half. Before a tear only the whole strip shows; past a threshold it splits into two — otherwise the seam leaves a white hairline.
- **Tear path.** The edge is a computed polyline; the two halves use complementary clip paths offset by 0.7px, so it reads as torn paper rather than a cut.
- **Export.** PNG saves via a 2× offscreen redraw instead of upscaling a screenshot. Where the WeChat browser blocks downloads, it swaps to a "long-press to save" hint.
- **Standalone export.** A strip can be exported to its own HTML file — send it, and the recipient opens it and tears.

## Not built yet

- More letterform presets
- The drawing pad's undo stack is one level deep
