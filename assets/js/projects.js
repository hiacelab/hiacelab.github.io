(() => {
  const phone = window.matchMedia("(max-width: 620px)");
  const filters = document.querySelector(".project-filters");
  if (filters) {
    const picker = document.querySelector(".project-picker");
    const grid = document.querySelector(".project-grid");
    const entries = grid.querySelectorAll(".project-entry");
    const buttons = [...filters.querySelectorAll("button")];

    function filterProjects() {
      const hash = location.hash.slice(1);
      const topicAliases = { "driving-models": "vla-wam", "physical-reasoning": "embodied-ai" };
      const selected = buttons.find((button) => button.dataset.filter === (topicAliases[hash] || hash)) || buttons[0];
      const topic = selected.dataset.filter;
      picker.value = topic;
      grid.classList.toggle("filtered", topic !== "all");
      buttons.forEach((button) => button.setAttribute("aria-pressed", button === selected));
      let count = 0;
      entries.forEach((entry) => {
        entry.hidden = topic !== "all" && entry.dataset.topic !== topic;
        if (!entry.hidden) count++;
      });
      filters.parentElement.querySelector('[role="status"]').textContent = count + (count === 1 ? " project" : " projects");
    }

    function selectTopic(topic) {
      const hash = topic === "all" ? "" : "#" + topic;
      if (hash !== location.hash) history.pushState(null, "", location.pathname + location.search + hash);
      filterProjects();
    }

    buttons.forEach((button) => button.addEventListener("click", () => selectTopic(button.dataset.filter)));
    picker.addEventListener("change", () => selectTopic(picker.value));
    window.addEventListener("hashchange", filterProjects);
    picker.hidden = false;
    window.addEventListener("popstate", filterProjects);
    filterProjects();
    filters.hidden = false;
  }

  const viewer = document.querySelector(".project-viewer");
  const preview = document.querySelector(".project-wide video");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let updatePreview = () => {};

  if (preview && "IntersectionObserver" in window) {
    const control = document.querySelector(".preview-toggle");
    const icon = control.querySelector("i");
    const link = preview.parentElement.querySelector(".media-link");
    const name = link.dataset.title;
    let inView = false;
    let shouldPlay = !motion.matches && !navigator.connection?.saveData;

    updatePreview = () => {
      if (inView && !viewer.open && !document.hidden && shouldPlay) {
        preview.play().catch(() => {});
      } else {
        preview.pause();
      }
    };

    function setPreviewSource() {
      preview.src = phone.matches && link.dataset.mobile ? link.dataset.mobile : link.href;
      updatePreview();
    }

    phone.addEventListener("change", setPreviewSource);
    setPreviewSource();

    function updateControl() {
      icon.classList.toggle("fa-play", preview.paused);
      icon.classList.toggle("fa-pause", !preview.paused);
      control.setAttribute("aria-label", (preview.paused ? "Play " : "Pause ") + name + " preview");
    }

    preview.addEventListener("play", updateControl);
    preview.addEventListener("pause", updateControl);
    control.addEventListener("click", () => {
      shouldPlay = preview.paused;
      updatePreview();
    });
    control.hidden = false;
    motion.addEventListener("change", () => {
      if (motion.matches) shouldPlay = false;
      updatePreview();
    });
    document.addEventListener("visibilitychange", updatePreview);
    new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.15;
        updatePreview();
      },
      { threshold: 0.15 }
    ).observe(preview);
  }

  // The media links still open the original files on browsers without dialog support.
  if (!viewer.showModal) return;
  const stage = viewer.querySelector(".viewer-content");
  const watchLink = viewer.querySelector(".viewer-youtube");

  const clips = viewer.querySelector(".viewer-clips");
  const zoom = viewer.querySelector(".figure-zoom");
  const playback = viewer.querySelector(".viewer-playback");
  const play = playback.querySelector("button");
  const seek = playback.querySelector("input");
  const sound = playback.querySelector(".viewer-sound");
  const expand = playback.querySelector(".viewer-expand");
  const handheld = window.matchMedia("(max-width: 620px), (pointer: coarse) and (max-height: 500px)");

  // Keep playback controls clear of labels in the video.
  function setControls() {
    const video = stage.querySelector("video");
    viewer.classList.toggle("portrait-video", !!video && video.videoHeight > video.videoWidth);
    playback.hidden = !video || !(handheld.matches || viewer.classList.contains("controls-below"));
    if (video) video.controls = playback.hidden || !!document.fullscreenElement;
  }

  function showTime(seconds) {
    return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
  }

  function connectVideo(video, hasAudio) {
    video.addEventListener("loadedmetadata", setControls);
    sound.hidden = !hasAudio;
    function syncSound() {
      sound.setAttribute("aria-label", video.muted ? "Unmute" : "Mute");
      sound.querySelector("i").className = video.muted ? "fa-solid fa-volume-xmark" : "fa-solid fa-volume-high";
    }
    if (hasAudio) {
      video.addEventListener("volumechange", syncSound);
      syncSound();
    }

    function sync() {
      if (video !== stage.firstElementChild) return;
      const duration = video.duration || 0;
      const elapsed = showTime(video.currentTime);
      seek.max = duration;
      seek.value = video.currentTime;
      seek.setAttribute("aria-valuetext", elapsed + " of " + showTime(duration));
      playback.querySelector("span").textContent = elapsed + " / " + showTime(duration);
      play.setAttribute("aria-label", video.paused ? "Play" : "Pause");
      play.querySelector("i").className = video.paused ? "fa-solid fa-play" : "fa-solid fa-pause";
    }

    ["loadedmetadata", "timeupdate", "play", "pause", "ended"].forEach((event) => video.addEventListener(event, sync));
    expand.hidden = !video.webkitEnterFullscreen && !document.fullscreenEnabled;
    sync();
    video.play().catch(() => {});
  }

  play.addEventListener("click", () => {
    const video = stage.querySelector("video");
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  });
  seek.addEventListener("input", () => {
    stage.querySelector("video").currentTime = seek.valueAsNumber;
  });
  sound.addEventListener("click", () => {
    const video = stage.querySelector("video");
    video.muted = !video.muted;
  });
  expand.addEventListener("click", () => {
    const video = stage.querySelector("video");
    if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
    else video.requestFullscreen().catch(() => {});
  });
  document.addEventListener("fullscreenchange", setControls);
  handheld.addEventListener("change", setControls);

  function setZoom(enlarged) {
    stage.classList.toggle("enlarged", enlarged);
    zoom.setAttribute("aria-label", enlarged ? "Zoom out" : "Zoom in");
    zoom.querySelector("i").className = enlarged ? "fa-solid fa-magnifying-glass-minus" : "fa-solid fa-magnifying-glass-plus";
    stage.scrollTo(0, 0);
  }
  zoom.addEventListener("click", () => setZoom(!stage.classList.contains("enlarged")));

  function showMedia({ src, mobile, youtube, caption, figure, audio }, start = 0) {
    const title = viewer.querySelector("h2").textContent;
    viewer.querySelector("p").textContent = caption;
    watchLink.hidden = !youtube;
    zoom.hidden = figure === undefined;
    setZoom(false);
    let media;
    if (youtube) {
      watchLink.href = "https://www.youtube.com/watch?v=" + youtube;
      media = document.createElement("iframe");
      media.title = title + " demo";
      media.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      media.referrerPolicy = "strict-origin-when-cross-origin";
      media.src = "https://www.youtube-nocookie.com/embed/" + youtube + "?autoplay=1&rel=0&playsinline=1";
    } else if (figure !== undefined) {
      media = document.createElement("img");
      media.alt = caption;
      media.src = src;
    } else {
      media = document.createElement("video");
      media.setAttribute("aria-label", title + " demo");
      media.playsInline = true;
      media.muted = true;
      media.src = phone.matches && mobile ? mobile : src;
      if (start) media.currentTime = start;
    }
    stage.replaceChildren(media);
    setControls();
    if (media.tagName === "VIDEO") connectVideo(media, audio !== undefined);
  }

  function chooseClip(button) {
    for (const option of clips.children) option.setAttribute("aria-pressed", option === button);
    showMedia(button.dataset);
  }

  document.querySelectorAll(".media-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      viewer.querySelector("h2").textContent = link.dataset.title;
      const options = link.parentElement.querySelector("template");
      clips.hidden = !options;
      viewer.classList.toggle("controls-below", link.hasAttribute("data-controls-below"));
      viewer.showModal();
      updatePreview();
      if (options) {
        clips.replaceChildren(options.content.cloneNode(true));
        for (const button of clips.children) button.addEventListener("click", () => chooseClip(button));
        chooseClip(clips.firstElementChild);
      } else {
        showMedia({ ...link.dataset, src: link.href }, link.closest(".project-wide") ? preview.currentTime : 0);
      }
      viewer.scrollTop = 0;
    });
  });

  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener("close", () => {
    stage.replaceChildren();
    clips.replaceChildren();
    updatePreview();
  });
})();
