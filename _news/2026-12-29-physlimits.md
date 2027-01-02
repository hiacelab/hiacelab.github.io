---
layout: news-item
project: physlimits
topic: Research
title: "Introducing PhysLimits for Physical Reasoning and Planning"
date: 2026-12-29 00:00:00-0600
description: PhysLimits tests how models adapt a winning plan when the controls change.
---

A model frees a ball by removing two blocks half a second apart. Now it must wait a full second between removals. Can it still solve the puzzle?

In **PhysLimits**, we replay each model’s own winning plan under a new constraint. The scene and goal stay the same. We measure how often models keep a plan that still works and how often they find a new solution when it fails.

We evaluated six vision-language models on 887 puzzles and 2,092 puzzle–constraint pairs across five simulators. In the five complete runs, models kept **98.9%** of wins when the plan still worked and repaired **127 of 486 failed plans (26.1%)**.

In a separate comparison on 485 failed replays, showing the replay outcome raised repair from **27.6% to 39.4%**. Models solved 57 more cases.

[Watch the 29-second demo]({{ '/assets/video/projects/physlimits-blocks.mp4' | relative_url }}) · [Explore the results](https://kaiser-75.github.io/physlimits.github.io/)
