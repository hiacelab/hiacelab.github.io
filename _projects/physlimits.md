---
layout: project
title: PhysLimits
category: Embodied AI
importance: 2
description: Can an agent adapt its plan when the controls change?
img: assets/img/projects/physlimits.jpg
mobile_img: assets/img/projects/physlimits-mobile.jpg
video: assets/video/projects/physlimits.mp4
mobile_video: assets/video/projects/physlimits-mobile.mp4
caption: Each puzzle shows the original solution, a replay with new limits, and a revised plan. In the first puzzle, a longer delay between actions traps the ball.
website: https://kaiser-75.github.io/physlimits.github.io/
---

PhysLimits changes what an agent can do while keeping the starting scene and the goal the same. Replaying the agent’s own solution tells us whether the new controls actually require a different plan.

Across 887 puzzles and five simulators, agents kept **99.4%** of solutions that still worked. When the original solution failed, they found a working alternative in only **15.8%** of cases.
