// The homepage calls this only during the New Year celebration.
export function showNewYear(hero, calendarYear) {
  const wordmark = document.querySelector(".identity");
  if (!wordmark || !window.Path2D) return;
  const style = document.createElement("style");
  style.textContent = `
    .ny-replay {
      flex: none; position: relative; height: 48px; width: 104px; margin-left:-12px; border-radius:8px;
      display:flex; align-items:center; gap:1px; color:var(--sub);
    }
    .ny-replay canvas {width:85px; height:42px; transition:transform .25s;}
    .ny-replay svg {width:16px; height:16px; stroke-width:2; transition:transform .4s;}
    .ny-replay:hover svg, .ny-replay:focus-visible svg {color:var(--red);transform:rotate(-30deg)}
    .ny-replay:hover canvas {transform:translateY(-2px) rotate(-3deg)}
    .ny-frame {position:absolute; inset:0; pointer-events:none; overflow:hidden; z-index:0;}
    .ny-frame canvas {display:block;width:100%;height:100%}
    .ny-frame[hidden]{display:none}
    .hero:has(.ny-frame) .intro {z-index:1}
    @media(max-width:1060px){ .ny-replay {margin-left:-9px} }
    @media(max-width:960px) and (min-width:851px){
      .ny-replay {width:80px; margin-left:-12px}
      .ny-replay canvas {width:66px;height:33px}
      .ny-replay svg {width:14px;height:14px}
      .bar:has(.ny-replay) {gap:16px}
    }
    @media(max-width:850px) { .ny-replay {margin-left:3px; width:92px} .ny-replay canvas {width:74px;height:37px} }
    @media(max-width:405px) { .ny-replay {margin-left:0;width:80px} .ny-replay canvas {width:64px;height:32px} .ny-replay svg {width:14px;height:14px} }
    @media(max-width:370px) { .ny-replay {width:61px} .ny-replay canvas{width:61px;height:31px} .ny-replay svg{display:none} .bar:has(.ny-replay) {gap:3px} }
    @media(max-width:345px) { .bar:has(.ny-replay) .identity {font-size:20px;gap:4px} .bar:has(.ny-replay) .logo{width:34px;height:34px} }
    @media(prefers-reduced-motion:reduce){.ny-replay *{transition:none!important}}
  `;
  document.head.append(style);
  const replay = document.createElement("button");
  replay.type = "button";
  replay.className = "ny-replay";
  replay.title = "Replay the New Year celebration";
  replay.setAttribute("aria-label", `Happy New Year ${calendarYear}! Replay the celebration`);
  replay.innerHTML =
    '<canvas width="510" height="255" aria-hidden="true"></canvas><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1.4 7M4 4v6h6"/></svg>';
  wordmark.after(replay);
  const frame = document.createElement("div");
  frame.className = "ny-frame";
  frame.setAttribute("aria-hidden", "true");
  frame.hidden = true;
  const canvas = document.createElement("canvas");
  frame.append(canvas);
  hero.append(frame);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const pi = Math.PI,
    tau = 2 * pi;
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const smooth = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
  const ease = (x) => 1 - (1 - clamp(x)) ** 3;
  const pop = (x) => 1 + 2.35 * (clamp(x) - 1) ** 3 + 1.35 * (clamp(x) - 1) ** 2;
  const gold = "#ffd05b",
    aqua = "#4be3ce",
    rose = "#ff6267",
    cream = "#fff8df";
  const colors = [rose, gold, aqua, cream, "#ff9b4a", "#99ceff"];
  // Coordinates share a 106 × 134 drawing area. The first zero becomes the racetrack.
  const digits = [
    ["M53 0 C-18 0 -18 134 53 134 C124 134 124 0 53 0Z M53 31 C76 31 76 103 53 103 C30 103 30 31 53 31Z", "M16 38 Q28 9 53 10"],
    [
      "M13 24 L43 4 Q48 0 52 0 H72 Q79 0 79 7 V103 H93 Q100 103 100 110 V127 Q100 134 93 134 H14 Q7 134 7 127 V110 Q7 103 14 103 H41 V45 L23 55 Q18 58 15 52 L9 33 Q6 28 13 24Z",
      "M21 30 L52 10",
    ],
    [
      "M4 36 C13 -10 103 -18 104 36 C107 72 71 86 51 101 L98 99 Q106 99 106 106 L106 126 Q106 134 98 134 L8 134 Q1 134 1 126 L1 111 C1 86 67 64 67 42 C67 27 46 25 39 42 Q37 48 31 47 L10 44 Q2 43 4 36 Z",
      "M14 31 Q24 10 50 10",
    ],
    [
      "M4 28 C19 -15 103 -8 102 35 Q102 53 85 63 C121 77 110 134 52 134 Q15 134 3 107 Q0 100 7 97 L26 89 Q32 86 36 92 C48 114 80 101 67 84 Q63 79 43 80 Q35 80 35 74 V57 Q35 51 41 51 C82 55 66 16 42 33 L36 40 Q33 44 27 42 L9 36 Q2 34 4 28Z",
      "M16 26 Q30 8 55 10",
    ],
    [
      "M43 4 Q45 0 52 0 H85 Q91 0 91 6 V76 H99 Q105 76 105 82 V99 Q105 106 99 106 H91 V127 Q91 134 84 134 H64 Q57 134 57 127 V106 H8 Q1 106 1 99 V81 Q1 76 4 71Z M57 38 L35 76 H57Z",
      "M29 46 L50 11 H69",
    ],
    [
      "M12 6 Q12 0 19 0 H93 Q99 0 99 7 V24 Q99 30 93 30 H43 L42 48 C67 34 106 48 106 88 C106 143 18 149 3 105 Q1 99 8 97 L30 91 Q35 90 38 95 C47 110 71 106 71 88 C71 72 51 68 40 78 Q36 82 30 81 L12 77 Q6 76 7 68Z",
      "M21 32 L23 10 H64",
    ],
    [
      "M39 48 C65 34 105 46 105 86 C105 150 0 156 0 74 C0 0 58 -15 95 13 Q100 17 96 23 L83 39 Q80 43 74 39 Q50 19 39 48Z M53 73 C30 73 32 105 54 105 C76 105 76 73 53 73Z",
      "M16 39 Q25 13 54 10",
    ],
    [
      "M6 0 H98 Q106 0 106 8 V24 Q106 30 102 38 Q62 94 55 128 Q54 134 46 134 H18 Q11 134 13 126 Q23 81 62 33 H6 Q0 33 0 27 V6 Q0 0 6 0 Z",
      "M10 9 H62",
    ],
    [
      "M53 0 C106 0 116 45 88 63 C124 85 105 134 53 134 C1 134 -18 85 18 63 C-10 45 0 0 53 0Z M53 27 C34 27 34 53 53 53 C72 53 72 27 53 27Z M53 78 C30 78 30 106 53 106 C76 106 76 78 53 78Z",
      "M16 29 Q25 10 53 10",
    ],
    [
      "M67 86 C41 100 1 88 1 48 C1 -16 106 -22 106 60 C106 134 48 149 11 121 Q6 117 10 111 L23 95 Q26 91 32 95 Q56 115 67 86Z M53 61 C76 61 74 29 52 29 C30 29 30 61 53 61Z",
      "M17 29 Q28 8 55 10",
    ],
  ];
  const yearText = String(calendarYear);
  const trackIndex = yearText.indexOf("0");
  const positions = [
    [112, 195, -0.105, "#ff8e6e", "#ff4652", "#bd2238"],
    [235, 187, 0.06, "#ffe686", "#ffb537", "#c96820"],
    [355, 189, -0.06, "#7df3db", "#17c5bc", "#098a97"],
    [472, 194, 0.105, "#ffe686", "#ffb537", "#c96820"],
  ];
  const characters = positions.map(([x, y, angle, ...palette], i) => {
    const [outline, highlight] = digits[Number(yearText[i])];
    return { x, y, angle, palette, outline: new Path2D(outline), highlight: new Path2D(highlight) };
  });
  const gleam = new Path2D("M0 -1 Q.1 -.13 .78 0 Q.12 .12 0 1 Q-.11 .14 -.78 0 Q-.11 -.13 0 -1");
  function stroke(c, path, color, width) {
    c.lineWidth = width;
    c.strokeStyle = color;
    c.stroke(typeof path === "string" ? new Path2D(path) : path);
  }
  function fill(c, path, color) {
    c.fillStyle = color;
    c.fill(typeof path === "string" ? new Path2D(path) : path, "evenodd");
  }
  function dot(c, x, y, r, color) {
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    c.fillStyle = color;
    c.fill();
  }
  function spark(c, x, y, r, a, color) {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.scale(r, r);
    fill(c, gleam, color);
    c.restore();
  }
  function numeral(c, shape, highlight, light, main, shade) {
    c.save();
    c.translate(0, 7);
    fill(c, shape, shade);
    stroke(c, shape, shade, 2);
    c.restore();
    const gradient = c.createLinearGradient(0, 0, 26, 129);
    gradient.addColorStop(0, light);
    gradient.addColorStop(0.86, main);
    fill(c, shape, gradient);
    stroke(c, shape, main, 1.4);
    stroke(c, highlight, "#fff9db92", 5);
  }
  function car(c) {
    const body = "M-20 -12 Q-24 -11 -24 -5 V5 Q-24 11 -20 12 L14 12 Q24 11 24 6 V-6 Q24 -11 14 -12Z";
    const lights = c.createLinearGradient(21, 0, 57, 0);
    lights.addColorStop(0, "#ffffc1b0");
    lights.addColorStop(1, "#ffffc100");
    fill(c, "M21 -10 L55 -18 L55 -1 L21 -5Z M21 10 L55 18 L55 1 L21 5Z", lights);
    c.save();
    c.translate(-2, 3);
    stroke(c, body, "#07153185", 4);
    c.restore();
    fill(c, body, "#fffcf3");
    stroke(c, body, "#e5edf3", 1.3);
    fill(c, "M5 -10 Q19 -9 14 8 Q12 11 5 10 Q8 0 5 -10M-13 -10 Q-19 -8 -17 8 L-12 10Z", "#0f2e4e");
    stroke(c, "M-9 -10 H2 M-9 10 H2", "#214868", 2.4);
    stroke(c, "M7 11 l-1 3 M7 -11 l-1 -3", "#ff643f", 2.7);
    stroke(c, "M-23 -8 L-23 -4 M-23 8 L-23 4", "#f52540", 3);
    dot(c, -3, 0, 6, "#b3dbe9");
    dot(c, -3, 0, 4.6, "#19394a");
    dot(c, -3, 0, 2.4, aqua);
    dot(c, 21, 7, 2.1, "#fff6ae");
    dot(c, 21, -7, 2.1, "#fff6ae");
  }
  function oval(c, t, icon) {
    const ring = new Path2D();
    ring.ellipse(0, 0, 43, 55, 0, 0, tau);
    c.save();
    c.translate(0, 5);
    stroke(c, ring, "#df8425", 39);
    c.restore();
    stroke(c, ring, gold, 38);
    stroke(c, ring, "#fff4b1", 30);
    stroke(c, ring, "#263651", 26);
    c.setLineDash([9.2, 8]);
    stroke(c, ring, cream, 2.1);
    c.setLineDash([]);
    if (icon) return;
    const a = -0.69 + (tau * (t - 0.4)) / 3.1;
    c.save();
    c.translate(43 * Math.cos(a), 55 * Math.sin(a));
    c.rotate(Math.atan2(55 * Math.cos(a), -43 * Math.sin(a)));
    car(c);
    c.restore();
  }
  function year(c, t, icon = false) {
    c.save();
    c.lineJoin = "round";
    c.lineCap = "round";
    characters.forEach(({ x, y, angle, outline, highlight, palette }, i) => {
      const p = icon ? 1 : pop((t - 0.11 - i * 0.083) / 0.56);
      if (p < 0.001) return;
      c.save();
      c.translate(x, y + (1 - p) * 27);
      c.rotate(angle + (1 - p) * (i % 2 ? 0.25 : -0.22));
      c.scale(p, p);
      if (i === trackIndex) oval(c, t, icon);
      else {
        c.translate(-52, -66);
        numeral(c, outline, highlight, ...palette);
      }
      c.restore();
    });
    c.restore();
  }
  const mini = replay.querySelector("canvas").getContext("2d");
  mini.translate(-40, -62);
  mini.scale(0.995, 0.995);
  year(mini, 2, true);
  for (const [x, y, r, k] of [
    [94, 94, 23, 1],
    [143, 84, 12, 2],
    [485, 90, 21, 0],
    [526, 109, 13, 1],
    [301, 94, 12, 0],
    [62, 191, 14, 2],
    [505, 244, 21, 2],
    [526, 213, 10, 0],
  ])
    spark(mini, x, y, r, 0.14, colors[k]);

  // Original single-stroke lettering above the road.
  const letters = [
    "M3 22 Q-4 4 14 3 L4 44 M39 0 L27 43 M1 29 Q24 18 46 19",
    "M62 25 C56 12 35 27 40 40 Q45 51 63 21 Q51 58 74 33",
    "M75 22 L60 63 M71 32 C92 0 103 37 77 43 Q67 43 72 38 Q82 47 99 32",
    "M101 22 L86 63 M97 32 C118 0 129 37 103 43 Q93 43 98 38 Q108 47 124 32",
    "M129 21 Q113 65 147 21 C142 39 134 68 121 63 C109 58 143 47 158 32",
    "M170 44 Q183 -5 186 4 C188 13 188 29 194 42 Q198 21 212 0",
    "M207 34 C231 30 227 11 214 23 Q202 34 210 41 Q220 48 233 32",
    "M237 21 C224 61 243 37 248 25 Q240 58 263 26 Q267 15 258 22 Q253 34 272 29",
    "M289 4 C278 54 314 15 321 2 C312 32 304 63 285 62 C266 60 312 44 322 33",
    "M319 34 C343 30 339 11 326 23 Q314 34 322 41 Q332 48 345 32",
    "M365 25 C359 12 338 27 343 40 Q348 51 366 21 Q354 58 378 32",
    "M375 36 Q392 9 381 20 Q376 24 392 22 Q380 56 406 32",
    "M424 3 L413 30 M410 42 l-.5 .5",
  ].map((d) => new Path2D(d));
  function lettering(c, t) {
    c.save();
    c.translate(86, 45);
    c.rotate(-0.048);
    c.lineCap = "round";
    c.lineJoin = "round";
    c.beginPath();
    c.rect(-20, -20, 470 * ease((t - 0.18) / 1.06), 95);
    c.clip();
    c.shadowColor = "#04112999";
    c.shadowBlur = 5;
    c.shadowOffsetY = 4;
    letters.forEach((p) => stroke(c, p, "#fff8df", 5.7));
    c.restore();
  }
  // Rockets and individual embers. Each burst follows its own trajectory.
  let seed = calendarYear;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const bursts = [
    [46, 72, 0.28, 91, rose],
    [539, 41, 0.54, 105, gold],
    [360, -13, 1.03, 72, aqua],
    [556, 224, 1.39, 72, rose],
    [71, 34, 1.86, 110, gold],
    [462, 3, 2.14, 105, aqua],
    [566, 127, 2.48, 98, gold],
    [9, 206, 2.85, 71, aqua],
    [274, -11, 3.43, 85, gold],
    [543, 48, 3.57, 118, rose],
    [60, 49, 3.8, 95, gold],
  ].map(([x, y, time, size, tint]) => ({
    x,
    y,
    time,
    size,
    tint,
    rays: Array.from({ length: 52 }, (_, i) => {
      const a = (tau * i) / 52 + rand() * 0.035;
      const speed = size * (0.68 + rand() * 0.39) * (i % 2 === 0 ? 1 : 0.74);
      return [speed * Math.cos(a), speed * Math.sin(a), rand() * 0.36 + 0.84, rand() * 2 + 1, i % 4 ? tint : cream];
    }),
  }));
  function firework(c, b, t) {
    const age = t - b.time;
    if (age < -0.38 || age > 1.23) return;
    c.save();
    c.translate(b.x, b.y);
    if (age < 0) {
      const d = -age * 480;
      c.globalAlpha *= 1 + age / 0.38;
      stroke(c, "M" + -d * 0.14 + " " + d + "l-3 29", b.tint, 2.5);
      dot(c, -d * 0.14, d, 3.6, cream);
      c.restore();
      return;
    }
    const glow = c.createRadialGradient(0, 0, 0, 0, 0, b.size);
    glow.addColorStop(0, b.tint + "44");
    glow.addColorStop(1, b.tint + "00");
    c.save();
    c.globalAlpha *= clamp(1 - age);
    dot(c, 0, 0, b.size, glow);
    c.restore();
    c.lineCap = "round";
    const alpha = c.globalAlpha;
    for (const [vx, vy, life, width, color] of b.rays) {
      if (age >= life) continue;
      const p = age / life;
      const dist = 1 - Math.exp(-3.7 * p),
        back = 1 - Math.exp(-3.7 * Math.max(0, p - 0.107));
      const y = dist * vy + 44 * p * p;
      c.globalAlpha = alpha * (1 - smooth((p - 0.33) / 0.67));
      c.beginPath();
      c.moveTo(back * vx, back * vy + 44 * Math.max(0, p - 0.12) ** 2);
      c.lineTo(dist * vx, y);
      c.strokeStyle = color;
      c.lineWidth = width * (1 - 0.53 * p);
      c.stroke();
      dot(c, dist * vx, y, width * 0.67, cream);
      if (width > 2 && p > 0.23) dot(c, back * vx * 0.73, back * vy * 0.73 + 35 * p * p, width * 0.48, color);
    }
    c.restore();
  }
  const flakes = Array.from({ length: 86 }, (_, n) => ({
    x: -60 + rand() * 720,
    y: -40 + rand() * 490,
    phase: rand() * tau,
    speed: 43 + rand() * 65,
    size: 3 + rand() * 5,
    kind: n % 5,
    tint: colors[n % 6],
  }));
  const sparklePoints = [
    [49, 116, 12],
    [135, 283, 15],
    [166, 105, 7],
    [400, 277, 10],
    [537, 207, 17],
    [331, 292, 6],
    [470, 103, 9],
    [536, 112, 10],
    [257, 288, 7],
    [46, 243, 8],
    [307, 103, 7],
    [312, 8, 9],
  ];
  function confetti(c, t) {
    c.save();
    for (const f of flakes) {
      const y = ((f.y + f.speed * t + 490) % 490) - 76;
      const x = f.x + 18 * Math.sin(f.phase + 2.1 * t);
      if (x > 60 && x < 525 && y > 12 && y < 275) continue;
      c.save();
      c.translate(x, y);
      c.rotate(f.phase + t * 1.9);
      c.scale(Math.sin(t * 3 + f.phase), 1);
      if (f.kind === 0) dot(c, 0, 0, f.size * 0.42, f.tint);
      else if (f.kind === 1) stroke(c, "M-4 -9 Q4 -8 0 0 T5 10", f.tint, 3);
      else {
        c.fillStyle = f.tint;
        c.fillRect(-f.size * 0.36, -f.size, f.size * 0.72, f.size * 1.85);
      }
      c.restore();
    }
    for (const [x, y, r] of sparklePoints)
      spark(c, x, y, r * (0.86 + 0.24 * Math.sin(4 * t + x)), 0.22 * Math.sin(t * 1.75 + x), x % 2 ? cream : gold);
    c.restore();
  }
  const ctx = canvas.getContext("2d");
  const timing = 4.95;
  let w,
    h,
    cx,
    cy,
    scale,
    phone,
    request = 0,
    started = 0,
    showing = false;
  function resize() {
    w = hero.clientWidth;
    h = hero.clientHeight;
    const dpr = Math.min(devicePixelRatio, 2);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    phone = w <= 700;
    if (phone) {
      const room = hero.getBoundingClientRect().bottom - hero.querySelector(".action").getBoundingClientRect().bottom - 46;
      scale = Math.min((w - 18) / 570, room / 300);
      cx = w / 2;
      cy = h - 44 - room / 2;
    } else {
      const range = document.createRange();
      range.selectNodeContents(hero.querySelector("h1 span:last-child"));
      const left = range.getBoundingClientRect().right - hero.getBoundingClientRect().left + 10;
      const right = Math.min(w - 12, hero.querySelector(".intro").getBoundingClientRect().right + 36);
      scale = Math.min((right - left) / 595, h / 432, 1.24);
      cx = (left + right) * 0.5;
      cy = h * 0.479;
    }
  }
  function draw(t) {
    const c = ctx;
    c.clearRect(0, 0, w, h);
    c.save();
    c.globalAlpha = smooth(t / 0.27) * (1 - smooth((t - 4.29) / 0.66));
    const shade = phone ? c.createLinearGradient(0, cy - 235 * scale, 0, h) : c.createLinearGradient(cx - 517 * scale, 0, w, 0);
    shade.addColorStop(0, "#08142900");
    shade.addColorStop(0.41, "#081733b9");
    shade.addColorStop(0.76, "#08152bd1");
    shade.addColorStop(1, "#061129b8");
    c.fillStyle = shade;
    c.fillRect(0, 0, w, h);
    c.translate(cx, cy);
    c.scale(scale, scale);
    c.translate(-295, -151);
    c.save();
    c.beginPath();
    if (phone) c.rect(-200, -2, 1000, 313);
    else c.rect(-9, -400, 880, 744);
    c.clip();
    bursts.forEach((b) => firework(c, b, t));
    confetti(c, t);
    c.restore();
    c.save();
    c.shadowColor = "#02122b8c";
    c.shadowBlur = 12 * scale;
    c.shadowOffsetY = 5 * scale;
    year(c, t);
    c.restore();
    lettering(c, t);
    c.restore();
  }
  function stop() {
    cancelAnimationFrame(request);
    showing = false;
    frame.hidden = true;
    canvas.width = canvas.height = 1;
  }
  function step(now) {
    const t = (now - started) / 1000;
    if (t > timing) {
      stop();
      return;
    }
    draw(t);
    request = requestAnimationFrame(step);
  }
  function play() {
    stop();
    showing = true;
    frame.hidden = false;
    resize();
    if (motion.matches) {
      draw(2.81);
      return;
    }
    started = performance.now();
    request = requestAnimationFrame(step);
  }
  const onResize = () => {
    if (showing) {
      resize();
      if (motion.matches) draw(2.81);
    }
  };
  window.addEventListener("resize", onResize);
  document.fonts.ready.then(onResize);
  replay.onclick = () => {
    if (showing && motion.matches) stop();
    else play();
  };
  const key = "hiace-new-year-" + calendarYear;
  let seen = false;
  try {
    seen = sessionStorage.getItem(key) === "yes";
  } catch {}
  if (!seen && !motion.matches && !document.hidden && hero.getBoundingClientRect().bottom > 0) {
    play();
    try {
      sessionStorage.setItem(key, "yes");
    } catch {}
  }
  const visibility = () => {
    if (document.hidden && showing) stop();
  };
  document.addEventListener("visibilitychange", visibility);
  motion.addEventListener("change", stop);
  return () => {
    stop();
    replay.remove();
    frame.remove();
    style.remove();
    window.removeEventListener("resize", onResize);
    document.removeEventListener("visibilitychange", visibility);
    motion.removeEventListener("change", stop);
  };
}
