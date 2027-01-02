---
layout: project
title: PhysLimits
category: Embodied AI
importance: 2
description: Can a model adapt a winning plan when the controls change?
img: assets/img/projects/physlimits-blocks.jpg
mobile_img: assets/img/projects/physlimits-blocks-mobile.jpg
video: assets/video/projects/physlimits-blocks.mp4
audio: true
controls_below: true
poster_caption: Which block should you remove first if you have to wait a second between moves?
caption: Removing A first traps the ball when the controls impose a one-second wait. Removing B first frees it.
clip_name: Block puzzle
clips:
  - name: Side by side
    video: assets/video/projects/physlimits-examples.mp4
    mobile_video: assets/video/projects/physlimits-examples-mobile.mp4
    caption: Compare the original plan, replay and revision when removals slow down, a motor loses power or a tool snaps to a grid.
website: https://kaiser-75.github.io/physlimits.github.io/
---

PhysLimits covers **887 puzzles** and **2,092 puzzle–constraint pairs** across five simulators. We keep the scene and goal fixed, then replay each model’s winning plan to see whether it still works.

Across five complete runs, models kept **98.9%** of wins when the plan still worked. When it failed, they found a solution in **127 of 486 cases (26.1%)**.

In a separate comparison on 485 failed replays, showing the outcome raised repair from **27.6% to 39.4%**.
