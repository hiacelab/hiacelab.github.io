---
layout: project
title: PhysLimits
category: Embodied AI
importance: 2
description: Can a model adapt a winning plan when the controls change?
img: assets/img/projects/physlimits.jpg
mobile_img: assets/img/projects/physlimits-mobile.jpg
video: assets/video/projects/physlimits.mp4
mobile_video: assets/video/projects/physlimits-mobile.mp4
caption: Each example shows the original plan, its replay and the revision. In the first puzzle, a longer wait between block removals traps the ball.
website: https://kaiser-75.github.io/physlimits.github.io/
---

A weaker motor or a longer wait between actions can break a winning plan. PhysLimits keeps the scene and goal fixed, then replays the model’s own plan to see whether it still works.

The benchmark covers **887 puzzles** and **2,092 puzzle–constraint pairs** across five simulators. In the five complete runs, models kept **98.9%** of wins when the original plan still worked. They repaired **26.1%** of failed plans. In a separate comparison, showing the replay outcome raised repair from **27.6% to 39.4%**.
