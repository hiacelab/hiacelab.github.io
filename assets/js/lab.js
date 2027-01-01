const theme = document.querySelector(".theme"),
  menu = document.querySelector(".menu"),
  nav = document.querySelector("nav");
if (document.documentElement.dataset.theme === "dark") theme.setAttribute("aria-label", "Switch to light mode");
theme.onclick = () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  try {
    localStorage.setItem("theme", document.documentElement.dataset.theme);
  } catch {}
  theme.setAttribute("aria-label", "Switch to " + (dark ? "light" : "dark") + " mode");
};
const showMenu = (open) => {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.querySelector("path").setAttribute("d", open ? "M5 5 19 19M5 19 19 5" : "M3 5h18M3 12h18M3 19h18");
};
menu.onclick = () => showMenu(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) showMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    showMenu(false);
    menu.focus();
  }
});
matchMedia("(min-width:851px)").addEventListener("change", () => showMenu(false));
if (document.querySelector(".hero video")) {
  const reduce = matchMedia("(prefers-reduced-motion:reduce)");
  const hero = document.querySelector(".hero video");
  const clips = Array.from(document.querySelectorAll("[data-clip]"));
  let auto = !reduce.matches && !navigator.connection?.saveData;
  const play = (video) => {
    video.muted = true;
    video.play().catch(() => {});
  };
  const inView = new IntersectionObserver(
    (entries) => {
      for (const { target, intersectionRatio } of entries) {
        const v = target.querySelector("video");
        if (intersectionRatio < 0.18) v.pause();
        else if (v === hero && auto && !document.hidden) play(v);
      }
    },
    { threshold: [0, 0.18] }
  );
  for (const clip of clips) {
    const v = clip.querySelector("video"),
      btn = clip.querySelector("button");
    const sync = () => {
      clip.classList.toggle("playing", !v.paused);
      btn.setAttribute("aria-label", (v.paused ? "Play " : "Pause ") + clip.dataset.clip + " demo");
    };
    v.onplaying = v.onpause = sync;
    v.onerror = () => {
      v.pause();
      sync();
      btn.hidden = true;
      btn.style.display = "none";
    };
    if (clip.classList.contains("frame"))
      clip.onclick = (e) => {
        if (!btn.contains(e.target)) btn.click();
      };
    btn.onclick = () => {
      auto = false;
      if (!v.paused) {
        v.pause();
        return;
      }
      clips.forEach((el) => {
        if (el !== clip) el.querySelector("video").pause();
      });
      play(v);
    };
    inView.observe(clip);
  }
  reduce.addEventListener("change", () => {
    if (reduce.matches) {
      auto = false;
      clips.forEach((el) => el.querySelector("video").pause());
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) clips.forEach((el) => el.querySelector("video").pause());
    else if (auto && hero.getBoundingClientRect().bottom > 90) play(hero);
  });
}
// Only the homepage needs the illustration, and only during the first 14 days of January.
const holidayHero = document.querySelector(".hero[data-new-year]");
if (holidayHero) {
  const lubbock = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hourCycle: "h23",
  });
  let activeYear, removeGreeting, midnight;
  function syncNewYear() {
    clearTimeout(midnight);
    if (document.hidden) return;
    const now = new Date();
    const { year, month, day, hour, minute, second } = Object.fromEntries(lubbock.formatToParts(now).map((part) => [part.type, Number(part.value)]));
    // A tab left open over New Year's Eve should update without a reload.
    const remaining = ((24 - hour) * 60 - minute) * 60 - second;
    midnight = setTimeout(syncNewYear, remaining * 1000 - now.getMilliseconds());

    const nextYear = month === 1 && day <= 14 ? year : null;
    if (activeYear === nextYear) return;
    removeGreeting?.();
    removeGreeting = null;
    activeYear = nextYear;
    if (!nextYear) return;
    import(holidayHero.dataset.newYear)
      .then(({ showNewYear }) => {
        if (activeYear === nextYear && !removeGreeting) removeGreeting = showNewYear(holidayHero, nextYear);
      })
      .catch((error) => {
        activeYear = null;
        console.warn("Could not load the New Year illustration", error);
      });
  }
  document.addEventListener("visibilitychange", syncNewYear);
  window.addEventListener("pageshow", syncNewYear);
  syncNewYear();
}

// Use the same accessible controls for the bibliography and the gallery.
function filters(container, onChange) {
  const buttons = container.querySelectorAll(".filters button");
  function select(type) {
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.type === type)));
    onChange(type);
  }
  buttons.forEach((button) => button.addEventListener("click", () => select(button.dataset.type)));
  return select;
}

document.querySelectorAll("dialog.bio, dialog.viewer").forEach((dialog) => {
  dialog.querySelector(".dismiss").onclick = () => dialog.close();
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
});
document.querySelectorAll(".team article").forEach((person) => {
  const dialog = person.querySelector("dialog");
  const open = () => {
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  person.querySelector(".person-name").onclick = open;
  person.querySelector(".portrait").onclick = open;
});
if (document.querySelector(".team")) {
  const linkedProfile = () => {
    const person = document.getElementById(location.hash.slice(1));
    if (person?.matches(".team article")) person.querySelector(".person-name").click();
  };
  linkedProfile();
  window.addEventListener("hashchange", linkedProfile);
}

const archive = document.querySelector(".publications");
if (archive) {
  const input = archive.querySelector("input"),
    year = archive.querySelector("select");
  const papers = Array.from(archive.querySelectorAll(".paper"));
  const groups = archive.querySelectorAll("ol.bibliography");
  const message = archive.querySelector(".empty");
  let kind = "all";
  for (const group of groups) {
    const y = group.previousElementSibling.textContent.trim();
    year.add(new Option(y, y));
  }
  const normalize = (s) => s.toLowerCase().replace(/[–—-]/g, " ").replace(/\s+/g, " ").trim();
  const index = papers.map((paper) =>
    normalize([paper.dataset.year, ...Array.from(paper.querySelectorAll("h3,.authors,.venue"), (el) => el.textContent)].join(" "))
  );
  function render() {
    const words = normalize(input.value).split(" ");
    let count = 0;
    papers.forEach((paper, i) => {
      const match =
        (!year.value || paper.dataset.year === year.value) &&
        (kind === "all" || paper.dataset.kind === kind) &&
        words.every((word) => index[i].includes(word));
      paper.closest("li").hidden = !match;
      if (match) count++;
    });
    groups.forEach((group) => {
      group.hidden = !group.querySelector("li:not([hidden])");
      group.previousElementSibling.hidden = group.hidden;
    });
    archive.querySelector(".paper-count").textContent = count + (count === 1 ? " publication" : " publications");
    message.hidden = count !== 0;
  }
  const select = filters(archive, (value) => {
    kind = value;
    render();
  });
  const setHint = () => {
    input.placeholder = window.innerWidth < 850 ? "Search papers" : "Search title, author, or venue";
  };
  setHint();
  matchMedia("(max-width:849px)").addEventListener("change", setHint);
  input.value = new URLSearchParams(location.search).get("q") || "";
  input.addEventListener("input", render);
  year.onchange = render;
  message.querySelector("button").onclick = () => {
    input.value = "";
    year.value = "";
    select("all");
    input.focus();
  };
  render();
  for (const paper of papers) {
    const toggle = paper.querySelector(".cite");
    const citation = paper.querySelector(".citation");
    const copy = citation.querySelector("button");
    const code = citation.querySelector("code");
    toggle.onclick = () => {
      citation.hidden = !citation.hidden;
      toggle.setAttribute("aria-expanded", String(!citation.hidden));
    };
    copy.onclick = async () => {
      const label = copy.querySelector("span");
      try {
        await navigator.clipboard.writeText(code.textContent);
        label.textContent = "Copied";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        label.textContent = "Selected for copying";
      }
      window.setTimeout(() => (label.textContent = "Copy"), 2500);
    };
  }
}

const gallery = document.querySelector(".gallery");
if (gallery) {
  const grid = gallery.querySelector(".photos");
  const shots = Array.from(grid.querySelectorAll(".shot"));
  const viewer = gallery.querySelector(".viewer");
  const img = viewer.querySelector("img");
  const description = viewer.querySelector(".photo-description");
  let visible = shots,
    current = 0,
    start;
  filters(gallery, (type) => {
    grid.classList.toggle("filtered", type !== "all");
    shots.forEach((shot) => (shot.hidden = type !== "all" && shot.dataset.kind !== type));
    visible = shots.filter((shot) => !shot.hidden);
  });
  function show(index) {
    current = (index + visible.length) % visible.length;
    const shot = visible[current];
    img.src = shot.href;
    img.alt = shot.getAttribute("aria-label");
    description.querySelector("strong").textContent = img.alt;
    description.querySelector("p").textContent = shot.dataset.caption;
    viewer.querySelector(".photo-controls span").textContent = current + 1 + " / " + visible.length;
  }
  for (const shot of shots)
    shot.onclick = (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      show(visible.indexOf(shot));
      viewer.showModal();
    };
  viewer.querySelector(".next").onclick = () => show(current + 1);
  viewer.querySelector(".previous").onclick = () => show(current - 1);
  viewer.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
  img.addEventListener(
    "touchstart",
    (e) => {
      start = e.touches.length === 1 ? e.touches[0] : null;
    },
    { passive: true }
  );
  img.addEventListener(
    "touchend",
    (e) => {
      if (!start) return;
      const end = e.changedTouches[0],
        dx = end.clientX - start.clientX;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(end.clientY - start.clientY)) show(current + (dx < 0 ? 1 : -1));
      start = null;
    },
    { passive: true }
  );
}

const news = document.querySelector(".archive");
if (news) {
  const years = Array.from(news.querySelectorAll(".story-year"));
  const search = news.querySelector("input");
  const picker = news.querySelector("select");
  const empty = news.querySelector(".empty");
  let type = "all";
  years.forEach((section) => {
    const year = section.querySelector("h2").textContent.trim();
    picker.add(new Option(year, year));
  });
  const renderNews = () => {
    const words = search.value.toLowerCase().trim().split(/\s+/);
    let count = 0;
    for (const section of years) {
      const year = section.querySelector("h2").textContent.trim();
      const inYear = !picker.value || year === picker.value;
      for (const item of section.querySelectorAll("li")) {
        const topic = item.querySelector(".story-topic").dataset.group;
        const text = year + " " + item.textContent.toLowerCase();
        item.hidden = !(inYear && (type === "all" || type === topic) && words.every((word) => text.includes(word)));
        if (!item.hidden) count++;
      }
      section.hidden = !section.querySelector("li:not([hidden])");
    }
    empty.hidden = count > 0;
    news.querySelector(".paper-count").textContent = count + (count === 1 ? " update" : " updates");
  };
  const select = filters(news, (value) => {
    type = value;
    renderNews();
  });
  search.oninput = picker.onchange = renderNews;
  empty.querySelector("button").onclick = () => {
    search.value = "";
    picker.value = "";
    select("all");
    search.focus();
  };
  renderNews();
}
