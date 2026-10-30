---
title: Long Dragon
slug: long-dragon-desktop-pet
year: '2026'
status: released
tagline: A dragon that lives on your desktop. It wanders, naps, breathes fire — and you can grab it and fling it at a wall.
summary: A transparent always-on-top Electron desktop pet. The whole dragon is one static image warped column by column to walk, dash, crouch and take off; behaviour alternates between active and quiet phases with randomised durations, so it never looks like a loop.
tags: ['Chinese', 'English']
thumbnail:
  image: /thumbnails/long-dragon-desktop-pet.jpg
  accent: '#2be0ff'
  pattern: grid
links:
  - label: Download
    href: 'https://github.com/RockeyLD/long-dragon-desktop-pet/releases/latest'
  - label: Source
    href: 'https://github.com/RockeyLD/long-dragon-desktop-pet'
order: 0
draft: false
---

## What it is

Install the `.exe` on Windows or drop the app into Applications on macOS, and it starts roaming the bottom of your screen. Transparent window, always on top, never steals focus. You work; it finds something to do.

## One image, and it moves

No skeleton, no sprite sheets — the entire project ships exactly one dragon PNG.

The trick is slicing it into 2px columns and offsetting each column by a travelling wave, with 2.15 waves alive across the body at once. Walking runs the wave fast and wide; sleeping runs the same function at 0.62 speed and 0.3 amplitude, which reads as breathing. All nine actions share that one function and only swap parameters.

Which means no transition blending is needed — the parameters change continuously, so the body does too.

## What it's thinking about

Two phases alternate: **active** (walk, dash, fire, hop, take off) and **quiet** (rest, sleep, crouch, look around).

Every action's duration, speed and direction are drawn from a range, so no stretch ever repeats visibly. The behaviour layer, `roam.js`, is pure functions with no Electron dependency, so it runs and unit-tests without the UI — and yes, there are tests.

## Fly up, glide down

Flying is the only action that leaves the ground: a polyline cruise over the whole screen, then gravity takes over. Descent speed is capped (240px/s, wings out) — otherwise free fall at 1600px/s² from the top of the screen looks less like flying and more like being dropped.

Hop velocity is 430, peaking around 58px. Every number here was tuned by eye; none of it is physically honest.

## Walls are for climbing

Grab it and throw it — the harder the fling, the further it goes, and it sticks to the left or right edge or the ceiling on impact, then starts climbing, upside down included. Up to eight dragons at once, stacked in a row.

Sleepy mode lies them all down at half size to clear your desktop.

## Download

Currently `0.2.1`; it updates itself after that.

- **Windows**: `Long-Dragon-Setup-0.2.1.exe`. Double-click and you're done; a desktop shortcut appears. Can't see the dragon? Check the system tray — right-click the icon for all options.
- **macOS**: `Long-Dragon-0.2.1-arm64-mac.zip`, unzip and drag into Applications. The build is not notarized, so right-click → Open the first time.

MIT licensed, source on GitHub.
