---
title: Shrimp's Alchemy Encyclopedia
slug: shrimps-alchemy
year: '2025'
status: released
tagline: Every recipe in a merging game, laid out as one star map you can drag, zoom and search.
summary: A community encyclopedia for a merging game. Every element and recipe is parsed from the game's own source at runtime — nothing hand-copied, so when the game updates, the encyclopedia follows.
tags: ['English']
thumbnail:
  image: /thumbnails/shrimps-alchemy.jpg
  accent: '#4fc3f7'
  pattern: orbit
links:
  - label: Live
    href: 'https://rockeyld.github.io/Shrimp-s-Alchemy-Encyclopedia/'
  - label: Source
    href: 'https://github.com/RockeyLD/Shrimp-s-Alchemy-Encyclopedia'
order: 3
draft: false
---

## What it is

A merging game has hundreds of "A + B = C" relationships. Nobody reads a recipe table, so it becomes a force-directed graph: every element is a node, every recipe is a pair of directed edges.

Drag to pan, scroll to zoom. Click an element and its inputs light up, along with everything it feeds into.

## The data is alive

This is the one rule the whole project hangs on: **no hardcoded recipes**.

On load, the page fetches the game's own source and parses recipes, encrypted recipes, element names, icons and endgame items out of it. If the fetch fails it falls back to a local cache, and a small badge tells you which of the three states you are looking at: live, cached, or error.

The author changes something, the encyclopedia needs no update.

## Colors on the graph mean things

- "Ghost elements" — recipes that exist but the game never names them: transparent node, dashed cyan border
- Endgame items the game marks explicitly: dashed gold border plus a star
- Elements never used as an ingredient: dashed red border
- Elements outside any category: translucent green, so the gaps are visible

