---
layout: project
title: CoRE
category: Video understanding
importance: 3
description: What makes a moment in a driving video feel risky?
img: assets/img/projects/core.jpg
video: assets/video/projects/core.mp4
caption: As a truck passes on the left, CoRE and human experts select nearly the same stretch of video. The green bars show their selections. The blue bar shows an earlier prediction from a comparison model.
clip_name: Truck
clips:
  - name: Shorter
    video: assets/video/projects/core-2.mp4
    caption: CoRE flags a shorter stretch of the drive. Its entire selection falls inside the time marked by the experts.
  - name: Late
    video: assets/video/projects/core-3.mp4
    caption: CoRE flags the risk late. The two green bars overlap only briefly because the experts identified it earlier.
  - name: Risk curve
    youtube: kY4cfEwwrYU
    caption: The blue curve tracks risk over time. The heatmap below highlights the car passing on the left as the score rises.
website: https://kaiser-75.github.io/core/
paper: https://arxiv.org/abs/2608.25344
---

A viewer might rate a 20-second drive as risky because of a single moment when a truck passes too close. Can we find that moment if we have only one rating for the entire video?

CoRE learns from ratings for whole clips. By checking how its prediction changes when a moment or object is hidden, it learns to identify the parts of the scene that contribute most to perceived risk.

See also our [study of how drivers perceive risk in changing traffic]({{ '/projects/riskperception/' | relative_url }}).
