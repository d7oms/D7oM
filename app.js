/* D7oM: UI code. To change content, edit data.js instead. */
(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Icons ----------
     Discord, Steam, PlayStation and Chess.com shapes: Simple Icons (CC0). */
  const FILLED = {
    discord: "M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z",
    steam: "M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z",
    playstation: "M8.984 2.596v17.547l3.915 1.261V6.688c0-.69.304-1.151.794-.991.636.18.76.814.76 1.505v5.875c2.441 1.193 4.362-.002 4.362-3.152 0-3.237-1.126-4.675-4.438-5.827-1.307-.448-3.728-1.186-5.39-1.502zm4.656 16.241l6.296-2.275c.715-.258.826-.625.246-.818-.586-.192-1.637-.139-2.357.123l-4.205 1.5V14.98l.24-.085s1.201-.42 2.913-.615c1.696-.18 3.785.03 5.437.661 1.848.601 2.04 1.472 1.576 2.072-.465.6-1.622 1.036-1.622 1.036l-8.544 3.107V18.86zM1.807 18.6c-1.9-.545-2.214-1.668-1.352-2.32.801-.586 2.16-1.052 2.16-1.052l5.615-2.013v2.313L4.205 17c-.705.271-.825.632-.239.826.586.195 1.637.15 2.343-.12L8.247 17v2.074c-.12.03-.256.044-.39.073-1.939.331-3.996.196-6.038-.479z",
    chess: "M12 0a3.85 3.85 0 0 0-3.875 3.846A3.84 3.84 0 0 0 9.73 6.969l-2.79 1.85c0 .622.144 1.114.434 1.649H9.83c-.014.245-.014.549-.014.925 0 .025.003.048.006.071-.064 1.353-.507 3.472-3.62 5.842-.816.625-1.423 1.495-1.806 2.533a.33.33 0 0 0-.045.084 8.124 8.124 0 0 0-.39 2.516c0 .1.216 1.561 8.038 1.561s8.038-1.46 8.038-1.561c0-2.227-.824-4.048-2.24-5.133-4.034-3.08-3.586-5.74-3.644-6.838h2.458c.29-.535.434-1.027.434-1.649l-2.79-1.836a3.86 3.86 0 0 0 1.604-3.123A3.873 3.873 0 0 0 13.445.275c-.004-.002-.01.004-.015.004A3.76 3.76 0 0 0 12 0Z",
    minecraft: "M2 2h20v20H2zM4.5 7v5h5V7zM14.5 7v5h5V7zM9.5 12v2.5H7v5h2.5V17h5v2.5H17v-5h-2.5V12z",
    play: "M8 5v14l11-7z",
    pause: "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z",
    prev: "M6 6h2v12H6zM18 6v12l-8.5-6z",
    next: "M16 6h2v12h-2zM6 6v12l8.5-6z",
  };
  const OUTLINED = {
    server: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
    cube: "M12 2.5 20.5 7v10L12 21.5 3.5 17V7zM3.5 7 12 11.8 20.5 7M12 11.8v9.7",
    path: "M6 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16",
    globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c5 5.5 5 12.5 0 18M12 3c-5 5.5-5 12.5 0 18",
    code: "m8 7-5 5 5 5M16 7l5 5-5 5",
    link: "M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
    open: "M7 17 17 7M9 7h8v8",
    copy: "M9 9h11v11H9zM5 15H4V4h11v1",
    close: "M6 6l12 12M18 6 6 18",
    music: "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
    volume: "M4 9.5v5h3.5L12 19V5L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11",
    muted: "M4 9.5v5h3.5L12 19V5L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5",
  };

  function icon(name, className = "icon") {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    const path = document.createElementNS(ns, "path");
    const filled = FILLED[name];
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", className);
    svg.setAttribute("aria-hidden", "true");
    path.setAttribute("d", filled || OUTLINED[name] || OUTLINED.link);
    if (filled) {
      path.setAttribute("fill", "currentColor");
      path.setAttribute("fill-rule", "evenodd");
    } else {
      for (const [key, value] of Object.entries({
        fill: "none", stroke: "currentColor", "stroke-width": "1.6",
        "stroke-linecap": "round", "stroke-linejoin": "round",
      })) path.setAttribute(key, value);
    }
    svg.append(path);
    return svg;
  }

  /* ---------- Helpers ---------- */
  function el(tag, className = "", ...children) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.append(...children);
    return node;
  }

  const isArabic = (text) => /^[^A-Za-z]*[\u0600-\u06FF]/.test(text);

  // Shows an image, or the fallback if the file is missing.
  function imageOr(container, src, alt, fallback) {
    container.replaceChildren(fallback);
    if (!src) return;
    const img = el("img", "size-full object-cover");
    img.alt = alt;
    img.onload = () => fallback.isConnected && container.replaceChildren(img);
    img.src = src;
  }

  let toastTimer;
  function toast(message) {
    $("toast").textContent = message;
    $("toast").classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2200);
  }

  async function copy(text, label) {
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      // Older browsers and pages served without https.
      const field = el("textarea", "sr-only");
      field.value = text;
      document.body.append(field);
      field.select();
      copied = document.execCommand("copy");
      field.remove();
    }
    toast(copied ? `${label} copied: ${text}` : `${label}: ${text}`);
  }

  /* ---------- Profile ---------- */
  function renderProfile({ name, avatar, status, bio }) {
    $("name").textContent = name;
    $("status").textContent = status;
    $("bio-full").textContent = bio.join(" ");
    imageOr($("avatar"), avatar, name, el("span", "font-mono text-2xl font-medium text-neutral-300", name.slice(0, 2)));
  }

  function startTypewriter(lines) {
    const target = $("bio");
    if (!lines.length) return;
    if (reducedMotion) { target.textContent = lines[0]; return; }
    let line = 0, length = 0, deleting = false;
    (function tick() {
      const chars = [...lines[line]];
      length += deleting ? -1 : 1;
      target.textContent = chars.slice(0, length).join("");
      let delay = deleting ? 28 : 60;
      if (!deleting && length >= chars.length) {
        if (lines.length === 1) return;
        deleting = true;
        delay = 2400;
      } else if (deleting && length <= 0) {
        deleting = false;
        line = (line + 1) % lines.length;
        delay = 400;
      }
      setTimeout(tick, delay);
    })();
  }

  function renderSocials(socials) {
    $("socials").append(...socials.map(({ label, icon: name, username, url }) => {
      const button = el(url ? "a" : "button", "card glow grid size-12 cursor-pointer place-items-center rounded-xl text-neutral-300 hover:text-white", icon(name));
      button.title = username ? `${label}: ${username}` : label;
      if (url) {
        button.href = url;
        button.target = "_blank";
        button.rel = "noopener noreferrer";
        button.setAttribute("aria-label", `Open ${label} in a new tab`);
      } else {
        button.type = "button";
        button.setAttribute("aria-label", `Copy ${label} username, ${username}`);
        button.addEventListener("click", () => copy(username, label));
      }
      return el("li", "", button);
    }));
  }

  /* ---------- Links & projects ---------- */
  function renderProjects(projects) {
    $("projects").append(...projects.map(({ title, description, icon: name, url, copy: copyText }) => {
      const arabic = isArabic(title);
      const card = el(url ? "a" : copyText ? "button" : "div",
        "card glow flex h-full w-full flex-col rounded-2xl p-5 text-start" + (url || copyText ? " cursor-pointer" : ""));
      card.dir = arabic ? "rtl" : "ltr";

      if (url) {
        card.href = url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";
      } else if (copyText) {
        card.type = "button";
        card.addEventListener("click", () => copy(copyText, title));
      }

      const action = url ? icon("open", "icon text-neutral-500")
        : copyText ? icon("copy", "icon text-neutral-500")
        : el("span", "font-mono text-xs text-neutral-400", arabic ? "قريبًا" : "Soon");

      card.append(
        el("span", "flex items-center justify-between text-neutral-300", icon(name, "icon size-6"), action),
        el("span", "mt-6 font-medium text-white", title),
        el("span", "mt-1 text-sm leading-relaxed text-neutral-400", description || ""),
      );
      if (copyText && !url) {
        const code = el("span", "mt-3 font-mono text-xs break-all text-neutral-300", copyText);
        code.dir = "ltr";
        card.append(code);
      }
      card.addEventListener("pointermove", (event) => {
        const box = card.getBoundingClientRect();
        card.style.setProperty("--x", `${event.clientX - box.left}px`);
        card.style.setProperty("--y", `${event.clientY - box.top}px`);
      });
      return el("li", "", card);
    }));
  }

  /* ---------- Notes ---------- */
  function formatDate(iso) {
    const date = new Date(`${iso}T00:00:00`);
    return isNaN(date) ? iso : date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }

  function renderNotes(notes) {
    const reader = $("reader");
    const newestFirst = [...notes].sort((a, b) => b.date.localeCompare(a.date));

    $("notes").append(...newestFirst.map((note) => {
      const title = el("span", "min-w-0 flex-1 truncate font-medium text-neutral-100", note.title);
      const date = el("span", "shrink-0 font-mono text-xs text-neutral-400", formatDate(note.date));
      date.dir = "ltr";
      const row = el("button", "note-row flex w-full cursor-pointer items-center gap-5 px-5 py-4 text-start", title, date);
      row.dir = isArabic(note.title) ? "rtl" : "ltr";
      row.type = "button";
      row.addEventListener("click", () => {
        $("reader-title").textContent = note.title;
        $("reader-date").textContent = formatDate(note.date);
        $("reader-date").dateTime = note.date;
        $("reader-body").replaceChildren(...[].concat(note.body).map((text) => {
          const paragraph = el("p", "whitespace-pre-line", text);
          paragraph.dir = "auto";
          return paragraph;
        }));
        document.body.classList.add("locked");
        reader.showModal();
        reader.scrollTop = 0;
      });
      return el("li", "", row);
    }));

    $("reader-close").append(icon("close"));
    $("reader-close").addEventListener("click", () => reader.close());
    reader.addEventListener("click", (event) => { if (event.target === reader) reader.close(); });
    reader.addEventListener("close", () => document.body.classList.remove("locked"));
  }

  /* ---------- Music player ---------- */
  function createPlayer({ tracks, volume: startVolume }) {
    const audio = $("audio");
    const seek = $("seek");
    const volume = $("volume");
    const missing = new Set();
    let index = 0;
    let wantsPlay = false;
    let seeking = false;

    const setIcon = (id, name) => $(id).replaceChildren(icon(name));
    const setFill = (slider) => slider.style.setProperty("--fill", `${(slider.value / slider.max) * 100}%`);
    const formatTime = (seconds) => {
      const total = Math.max(0, Math.floor(seconds || 0));
      return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
    };

    function showTime(current = audio.currentTime) {
      const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
      $("time-current").textContent = formatTime(current);
      $("time-remaining").textContent = `-${formatTime(Math.floor(duration) - Math.floor(current))}`;
      seek.disabled = !duration;
      if (!seeking) seek.value = duration ? (current / duration) * 1000 : 0;
      seek.setAttribute("aria-valuetext", `${formatTime(current)} of ${formatTime(duration)}`);
      setFill(seek);
    }

    function showPlaying() {
      const playing = !audio.paused;
      setIcon("play", playing ? "pause" : "play");
      $("play").setAttribute("aria-label", playing ? "Pause" : "Play");
    }

    function showVolume() {
      const silent = audio.muted || audio.volume === 0;
      volume.value = audio.muted ? 0 : Math.round(audio.volume * 100);
      setFill(volume);
      setIcon("mute", silent ? "muted" : "volume");
      $("mute").setAttribute("aria-label", silent ? "Unmute" : "Mute");
    }

    function load(newIndex) {
      index = (newIndex + tracks.length) % tracks.length;
      const { title, artist, file, cover } = tracks[index];
      $("track-title").textContent = title;
      $("track-artist").textContent = artist || "";
      const coverUrl = cover ? `./assets/covers/${encodeURIComponent(cover)}` : "";
      imageOr($("cover"), coverUrl, "", icon("music"));
      audio.src = `./assets/music/${encodeURIComponent(file)}`;
      showTime(0);
      if ("mediaSession" in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({
          title, artist: artist || "",
          artwork: coverUrl ? [{ src: new URL(coverUrl, location.href).href }] : [],
        });
      }
      if (wantsPlay) start();
    }

    // Load failures are handled by the "error" listener below.
    const start = () => audio.play().catch(showPlaying);

    function play() {
      wantsPlay = true;
      if (missing.size === tracks.length) {
        missing.clear();
        load(0);
      } else start();
    }

    function pause() {
      wantsPlay = false;
      audio.pause();
    }

    function skip(step) {
      missing.clear();
      load(index + step);
    }

    if (!tracks.length) {
      $("player").hidden = true;
      return { play() {} };
    }

    audio.addEventListener("error", () => {
      missing.add(index);
      if (missing.size < tracks.length) {
        let next = index;
        do next = (next + 1) % tracks.length; while (missing.has(next));
        load(next);
        return;
      }
      wantsPlay = false;
      showPlaying();
      $("track-title").textContent = "No music yet";
      $("track-artist").textContent = "Add to assets/music";
    });
    audio.addEventListener("loadedmetadata", () => showTime());
    audio.addEventListener("timeupdate", () => { if (!seeking) showTime(); });
    audio.addEventListener("play", showPlaying);
    audio.addEventListener("pause", showPlaying);
    audio.addEventListener("ended", () => { wantsPlay = true; load(index + 1); });
    audio.addEventListener("volumechange", showVolume);

    $("play").addEventListener("click", () => (audio.paused ? play() : pause()));
    $("next").addEventListener("click", () => skip(1));
    $("prev").addEventListener("click", () => {
      // Like most players: restart the song first, then go back.
      if (audio.currentTime > 3) audio.currentTime = 0;
      else skip(-1);
    });

    seek.addEventListener("input", () => {
      seeking = true;
      showTime((seek.value / 1000) * audio.duration);
    });
    seek.addEventListener("change", () => {
      if (Number.isFinite(audio.duration)) audio.currentTime = (seek.value / 1000) * audio.duration;
      seeking = false;
    });

    volume.addEventListener("input", () => {
      audio.muted = false;
      audio.volume = volume.value / 100;
    });
    $("mute").addEventListener("click", () => {
      if (audio.volume === 0) { audio.muted = false; audio.volume = 0.5; }
      else audio.muted = !audio.muted;
    });

    if ("mediaSession" in navigator) {
      const actions = { play, pause, nexttrack: () => skip(1), previoustrack: () => skip(-1) };
      for (const [name, handler] of Object.entries(actions)) navigator.mediaSession.setActionHandler(name, handler);
    }

    setIcon("prev", "prev");
    setIcon("next", "next");
    audio.volume = Math.min(1, Math.max(0, startVolume ?? 0.5));
    showVolume();
    showPlaying();
    load(0);
    return { play };
  }

  /* ---------- Fade behind the player ----------
     Tells style.css where the player's top edge falls on the page content. */
  function trackPlayerEdge() {
    const main = document.querySelector("main");
    const bar = $("player");
    const update = () => main.style.setProperty("--player-edge",
      `${bar.getBoundingClientRect().top - main.getBoundingClientRect().top}px`);
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    observer.observe(main);
    observer.observe(bar);
  }

  /* ---------- Background ----------
     Clean black with golden-white sparks that twinkle and sink slowly, and now
     and then a small, far-off firework near the left or right edge. Everything
     is added as light, so black stays black. */
  function startBackground() {
    const canvas = $("ambient");
    const context = canvas.getContext("2d");
    const SPARK_COLORS = ["255 236 200", "255 218 150", "255 194 98"]; // white gold, champagne, gold
    const BURST_EVERY = [4, 8]; // seconds between far-off fireworks
    const random = (low, high) => low + Math.random() * (high - low);
    const between = (low, value, high) => Math.min(high, Math.max(low, value));
    const pick = (list) => list[Math.floor(Math.random() * list.length)];
    const glowArt = SPARK_COLORS.map(drawGlow);
    let width, height, sparks = [], bursts = [];
    let time = 0, nextBurst = 1.5, last = 0, request = 0;

    // A bright point with a tight glow.
    function drawGlow(color) {
      const pen = document.createElement("canvas").getContext("2d");
      pen.canvas.width = pen.canvas.height = 64;
      const glow = pen.createRadialGradient(32, 32, 0, 32, 32, 32);
      glow.addColorStop(0, "rgb(255 252 244)");
      glow.addColorStop(0.09, `rgb(${color})`);
      glow.addColorStop(0.2, `rgb(${color} / 0.28)`);
      glow.addColorStop(0.5, `rgb(${color} / 0.06)`);
      glow.addColorStop(1, `rgb(${color} / 0)`);
      pen.fillStyle = glow;
      pen.fillRect(0, 0, 64, 64);
      return pen.canvas;
    }

    function scatter() {
      const area = width * height;
      sparks = Array.from({ length: Math.round(between(16, area / 24000, 46)) }, (_, i) => ({
        art: pick(glowArt), x: random(0, width), y: random(0, height), size: random(7, 15),
        alpha: random(0.45, 1), sink: random(2, 7), pace: random(0.5, 1.4), phase: random(0, 6.3),
        glint: i % 6 === 0, // every sixth one flares into a small cross
      }));
    }

    // Lights are quieter in the middle of the page and behind the player, where the text is.
    const calm = (x, y) => (0.45 + 0.55 * between(0, Math.abs(x / width - 0.5) * 2.6 - 0.3, 1)) * (y > height - 116 ? 0.5 : 1);

    function addBurst() {
      const size = Math.min(width, height) * random(0.1, 0.16);
      const inset = random(0.03, 0.13) * width;
      bursts.push({
        x: Math.random() < 0.5 ? inset : width - inset, y: random(0.12, 0.6) * height, age: 0, size,
        rays: Array.from({ length: 54 }, (_, i) => {
          const angle = random(0, 6.3), depth = random(-1, 1);
          const reach = Math.sqrt(1 - depth * depth) * size * random(0.85, 1.05);
          return { x: Math.cos(angle) * reach, y: Math.sin(angle) * reach, life: random(1.5, 2.8), color: SPARK_COLORS[i % 3], art: glowArt[i % 3] };
        }),
      });
    }

    function step(dt) {
      time += dt;
      for (const spark of sparks) {
        spark.y += spark.sink * dt;
        spark.x += Math.sin(time * 0.3 + spark.phase) * 2.5 * dt;
        if (spark.y > height + 10) {
          spark.y = -10;
          spark.x = random(0, width);
        }
      }
      for (const burst of bursts) burst.age += dt;
      bursts = bursts.filter((burst) => burst.age < 2.8);
      if (time > nextBurst) {
        addBurst();
        nextBurst = time + random(...BURST_EVERY);
      }
    }

    function drawBurst({ x, y, age, size, rays }) {
      if (age < 0.5) {
        const glow = size * 1.5;
        context.globalAlpha = 0.3 * (1 - age / 0.5);
        context.drawImage(glowArt[1], x - glow, y - glow, glow * 2, glow * 2);
      }
      // Rays shoot out, slow down, then droop.
      const opened = (t) => 1 - Math.exp(-2.6 * Math.max(0, t));
      const drop = (t) => size * 0.16 * Math.max(0, t) ** 2;
      const placeX = (ray, t) => x + ray.x * opened(t);
      const placeY = (ray, t) => y + ray.y * opened(t) + drop(t);
      for (const ray of rays) {
        const left = 1 - age / ray.life;
        if (left <= 0) continue;
        const flicker = left < 0.5 ? 0.6 + 0.4 * Math.sin(age * 30 + ray.x) : 1;
        const light = 0.6 * Math.min(1, left * 1.6) * flicker;
        // A long faint trail, a short bright one, and a glowing head.
        context.strokeStyle = `rgb(${ray.color})`;
        for (const [length, strength, thickness] of [[0.75, 0.3, 0.8], [0.3, 0.6, 1.1]]) {
          context.globalAlpha = light * strength;
          context.lineWidth = thickness;
          context.beginPath();
          context.moveTo(placeX(ray, age - length), placeY(ray, age - length));
          context.lineTo(placeX(ray, age - length / 2), placeY(ray, age - length / 2));
          context.lineTo(placeX(ray, age), placeY(ray, age));
          context.stroke();
        }
        context.globalAlpha = light;
        context.drawImage(ray.art, placeX(ray, age) - 5, placeY(ray, age) - 5, 10, 10);
      }
    }

    function draw() {
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = "lighter";
      bursts.forEach(drawBurst);
      for (const { art, x, y, size, alpha, pace, phase, glint } of sparks) {
        const twinkle = (0.5 + 0.5 * Math.sin(time * pace + phase)) ** 2;
        const light = alpha * calm(x, y) * (0.18 + 0.82 * twinkle);
        context.globalAlpha = light;
        context.drawImage(art, x - size, y - size, size * 2, size * 2);
        if (glint && twinkle > 0.5) {
          const arm = size * 1.1 * (twinkle - 0.5) * 2;
          context.globalAlpha = light * 0.6;
          context.fillStyle = "rgb(255 238 204)";
          context.fillRect(x - arm, y - 0.35, arm * 2, 0.7);
          context.fillRect(x - 0.35, y - arm, 0.7, arm * 2);
        }
      }
    }

    function resize() {
      const ratio = Math.min(devicePixelRatio || 1, 2);
      const oldWidth = width;
      width = innerWidth;
      height = innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      // Phones resize when the address bar hides; keep everything in place then.
      if (width !== oldWidth) scatter();
      draw();
    }

    function animate(now) {
      request = requestAnimationFrame(animate);
      step(Math.min(0.1, Math.max(0, now - last) / 1000));
      last = now;
      draw();
    }

    function run() {
      cancelAnimationFrame(request);
      if (document.hidden) return;
      last = performance.now();
      request = requestAnimationFrame(animate);
    }

    addEventListener("resize", resize);
    resize();
    if (reducedMotion) return; // one still picture
    document.addEventListener("visibilitychange", run);
    run();
  }

  /* ---------- Intro ----------
     Two views on pure black, switched with a small button. The greeting is a 3D
     heart made of Arabic text; on click it scatters into the year. The other is
     a sunflower bouquet and a sun, drawn as small colored characters. On click every sunflower fires a rocket, then the characters
     scatter and gather into the year, which falls away as the title fades in.
     Sparks are drawn onto "ink", a black layer that slowly fades, so everything
     that moves leaves a trail. A small copy of ink, added on top, is their glow.
     The numbers on screen are read from this state on every frame. */
  const INTRO_YEAR = "2027";
  const GREETING = "كل عام وأنت بخير";
  const FIRST_VIEW = "greeting"; // or "bouquet"

  function createIntro({ onTitle, onDone }) {
    // The show, in seconds from the click.
    const SCATTER_AT = 5.6; // the bouquet comes apart, flower by flower
    const SCATTER_TIME = 1.7;
    const YEAR_AT = 6.2;
    const YEAR_FORMED = YEAR_AT + 1.5;
    const YEAR_ENDS = YEAR_FORMED + 2.5;
    const TITLE_AT = YEAR_ENDS + 1.5;
    const END = TITLE_AT + 4; // the title takes about 2.7 to settle and shimmer

    const IVORY = "255 240 205", GOLD = "255 196 92", AMBER = "255 146 48";
    const CYAN = "84 226 255", PINK = "255 122 178", ROSE = "255 150 168", MAGENTA = "255 62 190", VIOLET = "160 108 255";
    const EMBER = "214 92 30";
    const GOLDS = [IVORY, GOLD, GOLD, AMBER];

    const canvas = $("intro");
    const context = canvas.getContext("2d", { alpha: false });
    const layer = () => document.createElement("canvas").getContext("2d", { alpha: false });
    const ink = layer(), glow = layer();

    let width, height, unit; // unit scales speeds and sizes to the screen
    let sparks = [], letters = [];
    let cues = [], clock = -1; // clock is negative until start()
    let time = 0, wind = 0, fadeDebt = 0;
    let detail = 1, sharpness = 1, frameTime = 1 / 60; // both drop on slow devices
    let last = 0, request = 0, stopped = false;

    const random = (low, high) => low + Math.random() * (high - low);
    const pick = (list) => list[Math.floor(Math.random() * list.length)];
    const amount = (count) => Math.round(count * detail);

    function resize() {
      const moved = width !== innerWidth || height !== innerHeight;
      width = innerWidth;
      height = innerHeight;
      unit = Math.min(height, width * 1.5) / 800;
      // Changing a canvas's size clears it, so keep the trails.
      const trails = document.createElement("canvas");
      trails.width = ink.canvas.width;
      trails.height = ink.canvas.height;
      trails.getContext("2d").drawImage(ink.canvas, 0, 0);
      // At most 2x, and less on very large screens to keep it smooth.
      const ratio = Math.min(devicePixelRatio || 1, 2, Math.max(1, Math.sqrt(3.6e6 / (width * height)))) * sharpness;
      for (const [target, scale] of [[context, 1], [ink, 1], [glow, 1 / 4]]) {
        target.canvas.width = Math.ceil(width * ratio * scale);
        target.canvas.height = Math.ceil(height * ratio * scale);
        target.setTransform(target.canvas.width / width, 0, 0, target.canvas.height / height, 0, 0);
      }
      ink.drawImage(trails, 0, 0, width, height);
      ink.lineCap = "round";
      placeScene();
      if (moved && letters.length) {
        const spots = sampleYear();
        letters.forEach((letter, i) => Object.assign(letter, spots[i % spots.length]));
      }
    }

    /* ----- Fireworks ----- */
    function spark(x, y, vx, vy, options) {
      const made = {
        x, y, fromX: x, fromY: y, vx, vy, age: 0,
        life: 1, drag: 1.8, gravity: 110, size: 1.3, color: GOLD, late: AMBER, twinkle: 0.5,
        ...options,
      };
      sparks.push(made);
      return made;
    }

    // Sends count sparks out as a sphere. Seen from the front, so many overlap in the middle.
    function sphere(count, speed, make) {
      for (let i = 0; i < count; i++) {
        const depth = random(-1, 1);
        const angle = random(0, Math.PI * 2);
        const flat = Math.sqrt(1 - depth * depth) * speed * random(0.9, 1.06) * unit;
        make(Math.cos(angle) * flat, Math.sin(angle) * flat, angle, i);
      }
    }

    // Fires a rocket from a sunflower to a spot given as a share of the screen.
    function launch(flower, x, y, burst) {
      const from = flowerSpot(flower);
      const rise = Math.max(height * 0.06, from.y - height * y);
      const gravity = rise * 1.25, drag = 0.5;
      // Find the starting speed that runs out right at the target height.
      let low = 0, high = rise * 6;
      for (let i = 0; i < 18; i++) {
        const middle = (low + high) / 2;
        let speed = middle, climbed = 0;
        while (speed > 0) {
          speed -= (gravity + speed * drag) / 60;
          climbed += speed / 60;
        }
        if (climbed < rise) low = middle; else high = middle;
      }
      spark(from.x, from.y, (x * width - from.x) / 1.1, -high, {
        rocket: burst, life: 9, drag, gravity: gravity / unit, size: 2.4, color: IVORY, late: IVORY, twinkle: 0,
      });
      pollen(flower, 34, 230);
    }

    // A puff of golden sparks from the head of a sunflower.
    function pollen(flower, count, speed) {
      const { x, y } = flowerSpot(flower);
      sphere(amount(count), speed, (vx, vy) =>
        spark(x, y, vx, vy, { color: pick(GOLDS), life: random(0.4, 1), size: 1.1, drag: 2.4 }));
    }

    // The big round shell: gold heart, colored rim, and satellites that pop at the edge.
    function shell(x, y, size, colors) {
      const turn = random(0, Math.PI * 2);
      sphere(amount(400 * size), 560 * size, (vx, vy, angle) => {
        const sector = Math.floor(((angle + turn) / (Math.PI * 2)) * colors.length * 2 + random(-1, 1) + colors.length * 2);
        spark(x, y, vx, vy, { color: colors[sector % colors.length], late: GOLD, life: random(1.5, 2.6), size: random(1.1, 1.8) });
      });
      sphere(amount(190 * size), 300 * size, (vx, vy) =>
        spark(x, y, vx * random(0.4, 1), vy * random(0.4, 1), { color: pick(GOLDS), life: random(1.2, 2.2) }));
      const satellites = Math.round(11 * size);
      for (let i = 0; i < satellites; i++) {
        const angle = turn + ((i + random(-0.2, 0.2)) / satellites) * Math.PI * 2;
        const speed = 620 * size * unit;
        spark(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, { color: IVORY, size: 1.8, life: random(0.6, 1.05), twinkle: 0, pops: true });
      }
    }

    function crackle(x, y, count = 26, speed = 170) {
      const color = pick([GOLD, PINK, MAGENTA, VIOLET, CYAN]);
      sphere(amount(count), speed, (vx, vy) =>
        spark(x, y, vx * random(0.5, 1), vy * random(0.5, 1), { color, life: random(0.5, 1.25), size: 1.1, drag: 2.6, twinkle: 0.9 }));
    }

    // Golden rain: slow, heavy sparks that arch over and hang on the way down.
    function willow(x, y, size) {
      sphere(amount(330 * size), 400 * size, (vx, vy) =>
        spark(x, y, vx * random(0.55, 1), vy * random(0.55, 1) - 40 * unit, {
          color: pick(GOLDS), late: pick([GOLD, AMBER]), life: random(2.8, 4.6), size: random(1, 1.7),
          drag: 1.15, gravity: 105, twinkle: 0.45, sheds: 1.3,
        }));
    }

    const ember = (x, y, options) => spark(x, y, random(-12, 12) * unit, random(0, 30) * unit,
      { color: pick([GOLD, AMBER]), late: EMBER, life: random(0.5, 1.4), size: 0.9, gravity: 70, twinkle: 0.8, ...options });

    /* ----- The bouquet and the sun ----- */
    // Drawn small as shapes, then every pixel becomes a colored character.
    const SEEDS = 144; // in each sunflower
    const GROW_TIME = 3.4; // seconds for the whole bouquet to open
    const SUN_HIGH = 35; // degrees, where the sun comes to rest
    const VIEW = { across: 104, tall: 112, rows: 84 };
    const FLOWERS = [ // x, y, radius: back row, middle row, front row
      [29, 24, 14], [51, 15, 14.5], [73, 23, 14],
      [15, 42, 13.5], [39, 37, 14.5], [64, 36, 14.5], [89, 42, 13.5],
      [27, 58, 14], [52, 56, 15.5], [77, 58, 14],
    ].map(([x, y, radius], i) => ({ x, y, radius, open: 0, starts: 0.08 + i * 0.07 }));
    const RAMP = ".:-=+*o%#@";
    const clamp = (value) => Math.min(1, Math.max(0, value));

    const picture = () => ({ canvas: document.createElement("canvas"), cells: [], stale: true, x: 0, y: 0, wide: 0, tall: 0 });
    const bouquet = picture(), sun = picture();
    const smooth = (value) => clamp(value) ** 2 * (3 - 2 * clamp(value));
    let mode = FIRST_VIEW;
    let grown = 0, scattered = 0, sunAngle = 12, sunFrame = -1, artFrame = -1; // grown and scattered run from 0 to 1

    function placeScene() {
      const tall = Math.min(height * 0.6, (width * 0.94 * VIEW.tall) / VIEW.across);
      Object.assign(bouquet, { tall, wide: (tall * VIEW.across) / VIEW.tall, stale: true });
      bouquet.x = (width - bouquet.wide) / 2;
      bouquet.y = height * 0.43 - tall / 2;
      sun.wide = sun.tall = Math.min(230, width * 0.32, height * 0.3);
      sun.stale = true;
    }

    // Where a sunflower's head is on the screen.
    function flowerSpot(i) {
      const scale = bouquet.tall / VIEW.tall;
      return { x: bouquet.x + FLOWERS[i].x * scale, y: bouquet.y + FLOWERS[i].y * scale };
    }

    // Where a spark of the year starts: a piece of whatever is on screen.
    function sourceSpot() {
      if (mode === "greeting" && phrases.length) {
        const { spotX, spotY } = pick(phrases);
        return { x: spotX + random(-30, 30) * unit, y: spotY + random(-8, 8) * unit };
      }
      if (!bouquet.cells.length) return { x: width / 2, y: height / 2 };
      const { x, y } = pick(bouquet.cells);
      return { x: bouquet.x + x, y: bouquet.y + y };
    }

    // The part of the bouquet that leaves first is flower 0, then 1, and so on.
    function leavesAt(x, y, noise) {
      let owner = -1;
      FLOWERS.forEach((flower, i) => { if (Math.hypot(x - flower.x, y - flower.y) < flower.radius) owner = i; });
      return owner < 0 ? noise : (owner + noise) / FLOWERS.length;
    }

    // Turns a painting into characters. keep(x, y, column, row) says if a cell still shows.
    function toCharacters(target, across, tall, columns, rows, paint, keep) {
      const ratio = context.canvas.width / width;
      const small = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
      small.canvas.width = columns;
      small.canvas.height = rows;
      small.scale(columns / across, rows / tall);
      paint(small);
      const { data } = small.getImageData(0, 0, columns, rows);
      target.canvas.width = Math.ceil(target.wide * ratio);
      target.canvas.height = Math.ceil(target.tall * ratio);
      const pen = target.canvas.getContext("2d");
      const cell = target.canvas.width / columns;
      pen.font = `500 ${cell * 1.35}px "JetBrains Mono", ui-monospace, monospace`;
      pen.textAlign = "center";
      pen.textBaseline = "middle";
      target.cells = [];
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          const at = (row * columns + column) * 4, solid = data[at + 3] / 255;
          if (solid < 0.3 || !keep((column + 0.5) * across / columns, (row + 0.5) * tall / rows, column, row)) continue;
          const [r, g, b] = [data[at], data[at + 1], data[at + 2]];
          const x = (column + 0.5) * cell, y = (row + 0.5) * cell;
          const bright = ((r * 0.35 + g * 0.5 + b * 0.15) / 255) * solid;
          pen.fillStyle = `rgb(${r} ${g} ${b} / ${0.55 * solid})`;
          pen.fillRect(x - cell * 0.44, y - cell * 0.44, cell * 0.88, cell * 0.88);
          pen.fillStyle = `rgb(${Math.min(255, r * 1.15 + 14)} ${Math.min(255, g * 1.15 + 10)} ${b} / ${0.5 + 0.5 * solid})`;
          pen.fillText(RAMP[Math.min(RAMP.length - 1, Math.floor(bright * 1.25 * RAMP.length))], x, y);
          target.cells.push({ x: x / ratio, y: y / ratio });
        }
      }
      return pen;
    }

    function shape(pen, color, points) {
      pen.fillStyle = color;
      pen.beginPath();
      points.forEach(([x, y], i) => (i ? pen.lineTo(x, y) : pen.moveTo(x, y)));
      pen.fill();
    }

    function leaf(pen, x, y, turn, length, color) {
      pen.save();
      pen.translate(x, y);
      pen.rotate(turn);
      pen.fillStyle = color;
      pen.beginPath();
      pen.moveTo(0, 0);
      pen.quadraticCurveTo(length * 0.5, -length * 0.34, length, 0);
      pen.quadraticCurveTo(length * 0.5, length * 0.34, 0, 0);
      pen.fill();
      pen.restore();
    }

    function paintFlower(pen, { x, y, radius, open }) {
      if (open <= 0) return;
      const size = radius * (0.35 + 0.65 * open);
      for (const [count, reach, turn, tones] of [
        [12, 1.04, 0.26, ["#ec9a08", "#d98404"]],
        [12, 0.94, 0, ["#ffd036", "#ffb914"]],
      ]) {
        for (let i = 0; i < count; i++) {
          pen.save();
          pen.translate(x, y);
          pen.rotate(turn + (i / count) * Math.PI * 2);
          pen.fillStyle = tones[i % 2];
          pen.beginPath();
          pen.moveTo(size * 0.25, 0);
          pen.quadraticCurveTo(size * 0.68, -size * 0.3 * open, size * reach, 0);
          pen.quadraticCurveTo(size * 0.68, size * 0.3 * open, size * 0.25, 0);
          pen.fill();
          pen.strokeStyle = "#7a4204"; // dark edges keep the petals apart
          pen.lineWidth = 0.4;
          pen.stroke();
          pen.restore();
        }
      }
      pen.fillStyle = "#5a2f12";
      pen.beginPath();
      pen.arc(x, y, size * 0.46, 0, Math.PI * 2);
      pen.fill();
      pen.fillStyle = "#2e1507";
      pen.beginPath();
      pen.arc(x, y, size * 0.3, 0, Math.PI * 2);
      pen.fill();
    }

    function paintBouquet(pen) {
      const up = clamp(grown * 4); // stems and paper come first
      pen.save();
      pen.beginPath();
      pen.rect(0, VIEW.tall * (1 - up), VIEW.across, VIEW.tall);
      pen.clip();
      pen.lineCap = "round";
      FLOWERS.forEach(({ x, y }, i) => {
        pen.strokeStyle = i % 2 ? "#2f7d32" : "#3f9a3c";
        pen.lineWidth = 2.2;
        pen.beginPath();
        pen.moveTo(x, y);
        pen.quadraticCurveTo(52 + (x - 52) * 0.45, 72, 52, 91);
        pen.lineTo(52 - (x - 52) * 0.24, 111);
        pen.stroke();
      });
      for (const [x, y, turn, length] of [[24, 66, 2.75, 21], [80, 66, 0.4, 21], [20, 32, -2.5, 15], [84, 30, -0.6, 15], [40, 52, -2.2, 15], [65, 52, -0.9, 15], [30, 70, 2.3, 16], [74, 70, 0.8, 16]]) {
        leaf(pen, x, y, turn, length, "#2f8a36");
      }
      // Wrapping paper: two folds, a lighter lip, then the ribbon and its bow.
      shape(pen, "#a98458", [[23, 67], [52, 76], [81, 67], [58, 92], [46, 92]]);
      shape(pen, "#d8b98a", [[23, 67], [56, 80], [52, 92], [46, 92]]);
      shape(pen, "#f0dcb6", [[23, 67], [56, 80], [55, 83], [26, 71]]);
      shape(pen, "#a98458", [[47, 95], [57, 95], [66, 106], [38, 106]]);
      shape(pen, "#e0476f", [[44.5, 89], [59.5, 89], [59.5, 95.5], [44.5, 95.5]]);
      shape(pen, "#ff7d9c", [[52, 92], [37, 85], [35, 97]]);
      shape(pen, "#ff7d9c", [[52, 92], [67, 85], [69, 97]]);
      shape(pen, "#e0476f", [[50, 94], [41, 108], [45.5, 109], [53, 95]]);
      shape(pen, "#e0476f", [[54, 94], [63, 108], [58.5, 109], [51, 95]]);
      pen.restore();
      FLOWERS.forEach((flower) => paintFlower(pen, flower));
    }

    const cellNoise = Array.from({ length: 9973 }, Math.random);

    function renderBouquet() {
      const columns = Math.round((VIEW.rows * VIEW.across) / VIEW.tall);
      const pen = toCharacters(bouquet, VIEW.across, VIEW.tall, columns, VIEW.rows, paintBouquet, (x, y, column, row) =>
        leavesAt(x, y, cellNoise[(row * columns + column) % cellNoise.length]) >= scattered);
      // The seeds, in the spiral real sunflowers use.
      const scale = bouquet.canvas.width / VIEW.across;
      FLOWERS.forEach((flower, i) => {
        const shown = seedsIn(i);
        for (let n = 0; n < shown; n++) {
          const far = Math.sqrt((n + 0.5) / SEEDS) * flower.radius * 0.45, angle = n * 2.39996;
          const size = Math.max(1, scale * 0.42);
          pen.fillStyle = n > SEEDS * 0.6 ? "#c98a3c" : "#8a5524";
          pen.fillRect((flower.x + Math.cos(angle) * far) * scale - size / 2, (flower.y + Math.sin(angle) * far) * scale - size / 2, size, size);
        }
      });
      bouquet.stale = false;
    }

    // Seeds fill in as a flower opens and leave as it scatters.
    const remains = (i) => clamp((i + 1) - scattered * FLOWERS.length);
    const seedsIn = (i) => Math.round(SEEDS * clamp(FLOWERS[i].open * 1.4 - 0.4) * remains(i));

    function renderSun() {
      const across = 40, cells = 30;
      toCharacters(sun, across, across, cells, cells, (pen) => {
        pen.translate(20, 20);
        for (let i = 0; i < 12; i++) {
          pen.save();
          pen.rotate((i / 12) * Math.PI * 2);
          const reach = (i % 2 ? 15.5 : 19) + Math.sin(sunFrame * 0.5 + i * 2.1) * 0.9;
          for (let far = 10.6; far < reach; far += 1.3) { // softer towards the end
            pen.fillStyle = `rgb(255 ${Math.round(200 - far * 3)} 70 / ${1 - ((far - 10.6) / (reach - 10.6)) * 0.62})`;
            pen.fillRect(far, -0.85, 1.3, 1.7);
          }
          pen.restore();
        }
        for (const [radius, color] of [[8.8, "#ff9e1f"], [7, "#ffc23a"], [4.6, "#ffe489"]]) {
          pen.fillStyle = color;
          pen.beginPath();
          pen.arc(0, 0, radius, 0, Math.PI * 2);
          pen.fill();
        }
      }, () => true);
      sun.stale = false;
    }

    function stepScene(dt) {
      stepGreeting(dt);
      if (mode === "greeting") return;
      if (grown < 1) {
        grown = Math.min(1, grown + (dt / GROW_TIME) * (clock < 0 ? 1 : 3)); // hurries after an early click
        FLOWERS.forEach((flower, i) => {
          const before = flower.open;
          const linear = clamp((grown - flower.starts) / 0.28);
          flower.open = 1 - (1 - linear) ** 3;
          if (before < 1 && flower.open === 1) pollen(i, 16, 120);
        });
        bouquet.stale = true;
      }
      if (clock > SCATTER_AT && scattered < 1) {
        scattered = Math.min(1, (clock - SCATTER_AT) / SCATTER_TIME);
        bouquet.stale = true;
      }
      sunAngle += (SUN_HIGH - sunAngle) * (1 - Math.exp(-1.1 * dt));
    }

    function drawScene() {
      drawGreeting();
      const shown = 1 - smooth(view);
      if (mode === "greeting" && (!shown || !grown)) return;
      // While it changes, the bouquet is redrawn at most 24 times a second.
      if (bouquet.stale && (Math.floor(time * 24) !== artFrame || !bouquet.cells.length)) {
        artFrame = Math.floor(time * 24);
        renderBouquet();
      }
      const frame = Math.floor(time * 6);
      if (sun.stale || frame !== sunFrame) {
        sunFrame = frame;
        renderSun();
      }
      // The angle lifts the sun: 0 degrees is mid-screen, 35 is its place at the upper left.
      const lift = sunAngle / SUN_HIGH;
      sun.x = Math.max(width * 0.13, sun.wide * 0.56) - sun.wide / 2;
      sun.y = height * 0.5 + (Math.max(height * 0.14, sun.tall * 0.62) - height * 0.5) * lift - sun.tall / 2;
      context.globalAlpha = shown;
      context.drawImage(sun.canvas, sun.x, sun.y, sun.wide, sun.tall);
      if (scattered < 1) context.drawImage(bouquet.canvas, bouquet.x, bouquet.y, bouquet.wide, bouquet.tall);
      context.globalAlpha = 1;
    }

    /* ----- The greeting -----
       A puffed 3D heart covered in rows of the greeting. Each phrase is drawn once
       as a whole string, so its Arabic letters stay joined, and that picture is
       then bent over the heart in thin slices. */
    const GREETING_FONT = '"IBM Plex Sans Arabic", "Cairo", system-ui, sans-serif';
    const TINTS = ["#ffd079", "#fff3da", "#f6a9b4", "#f0b04e"]; // gold, ivory, rose, deep gold
    const ROW_SIZES = [0.11, 0.17, 0.09, 0.135, 0.21, 0.1, 0.155, 0.085];
    const SLICES = 5, FAR = 3.6; // FAR: distance of the viewer, in heart sizes
    let phrases = [], pictures = null; // pictures[tint][size], from large to small
    let view = 0, bursting = 0, hover = 0; // view: 0 is the bouquet, 1 the greeting
    const pointer = { x: 0, y: 0, over: false, turnX: 0, turnY: 0 };

    // Above 0 inside the heart, 1 in the middle.
    const inHeart = (x, y) => 1 - x * x - y * y + Math.cbrt(x * x) * y;

    // The stretches of a row that are inside the heart: two at the top, then one.
    function heartSpans(y) {
      const spans = [];
      let from = null;
      for (let x = -1.3; x <= 1.3; x += 0.005) {
        const inside = inHeart(x, y) > 0;
        if (inside && from === null) from = x;
        if (!inside && from !== null) {
          spans.push([from, x]);
          from = null;
        }
      }
      return spans;
    }

    function drawPictures() {
      const pen = document.createElement("canvas").getContext("2d");
      const font = (size) => `600 ${size}px ${GREETING_FONT}`;
      pen.font = font(100);
      const long = pen.measureText(GREETING).width / 100;
      pictures = TINTS.map((tint) => [72, 36, 18].map((size) => {
        const art = document.createElement("canvas").getContext("2d");
        art.canvas.width = Math.ceil(size * long);
        art.canvas.height = Math.ceil(size * 1.5);
        art.font = font(size);
        art.direction = "rtl";
        art.textAlign = "center";
        art.textBaseline = "alphabetic";
        art.fillStyle = tint;
        art.fillText(GREETING, art.canvas.width / 2, size * 1.02);
        return art.canvas;
      }));
      // Fill both faces row by row. Phrases stretch a little so that rows end exactly on the edge.
      phrases = [];
      for (const face of [-1, 1]) {
        let y = 1.235, row = face > 0 ? 0 : 3;
        while (y > -1 && row < 80) {
          const wanted = ROW_SIZES[row % ROW_SIZES.length];
          const spans = heartSpans(y - wanted * 0.5);
          const widest = Math.max(0, ...spans.map(([from, to]) => to - from));
          const size = Math.max(0.05, Math.min(wanted, (widest / long) * 1.15));
          for (const [from, to] of heartSpans(y - size * 0.5)) {
            const count = Math.max(1, Math.round((to - from) / (size * long)));
            const step = (to - from) / count;
            if (step < size * long * 0.45) continue;
            for (let i = 0; i < count; i++) {
              phrases.push({
                face, y: y - size * 0.5, size: size * 1.4, from: from + step * (i + 0.02), to: from + step * (i + 0.98),
                tint: (row * 3 + i * 2 + (row >> 2)) % TINTS.length, row,
                flyX: random(-0.5, 0.5), flyY: random(-0.5, 0.5), flyZ: random(-1.5, 2.4), late: random(0, 0.3), spotX: 0, spotY: 0,
              });
            }
          }
          y -= size * 1.12;
          row++;
        }
      }
    }

    function stepGreeting(dt) {
      if (pictures) view += (mode === "greeting" ? 1 : -1) * dt * 1.4;
      view = clamp(view);
      if (clock >= 0 && mode === "greeting") bursting = clamp(bursting + dt / 1.7);
      const ease = 1 - Math.exp(-4 * dt);
      hover += ((pointer.over && clock < 0 ? 1 : 0) - hover) * ease;
      pointer.turnX += ((pointer.over ? pointer.x / width - 0.5 : 0) - pointer.turnX) * ease;
      pointer.turnY += ((pointer.over ? pointer.y / height - 0.5 : 0) - pointer.turnY) * ease;
    }

    function drawGreeting() {
      const shown = smooth(view);
      if (!shown || bursting >= 1) return;
      const ratio = context.canvas.width / width;
      const scale = Math.min((height * 0.57) / 2.25, (width * 0.86) / 2.3) * (1 + 0.025 * Math.sin(time * 1.3) + 0.06 * hover);
      const middleX = width / 2, middleY = height * 0.42;
      const yaw = Math.sin(time * 0.55) * 0.52 + pointer.turnX * 0.5, pitch = Math.sin(time * 0.41 + 1) * 0.17 + pointer.turnY * 0.35;
      const [cosYaw, sinYaw, cosPitch, sinPitch] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];

      for (const phrase of phrases) {
        const { face, y, size, from, to, row } = phrase;
        // Apart: 0 in place, 1 gone. Used by the click and when switching views.
        const apart = Math.max(smooth((bursting * 1.3 - phrase.late)), (1 - shown) * 0.55);
        if (apart >= 1) continue;
        const centerX = (from + to) / 2;
        // Phrases near the pointer lean away from it.
        const awayX = middleX + centerX * scale - pointer.x, awayY = middleY - (y - 0.12) * scale - pointer.y;
        const push = (hover * 0.16) / (1 + (awayX ** 2 + awayY ** 2) / (scale * 0.38) ** 2) / (Math.hypot(awayX, awayY) + 20);
        const moveX = (centerX * 1.5 + phrase.flyX) * apart + awayX * push;
        const moveY = ((y - 0.12) * 1.5 + phrase.flyY) * apart - awayY * push;
        const moveZ = phrase.flyZ * apart;
        const place = (px, py) => {
          const depth = face * 0.56 * Math.sqrt(Math.max(0, inHeart(px, py))) + moveZ;
          const x = px + moveX, up = py - 0.12 + moveY;
          const turnedX = x * cosYaw + depth * sinYaw, back = depth * cosYaw - x * sinYaw;
          const near = up * sinPitch + back * cosPitch;
          const zoom = (scale * FAR) / Math.max(0.6, FAR - near);
          return [middleX + turnedX * zoom, middleY - (up * cosPitch - back * sinPitch) * zoom, near];
        };
        const [spotX, spotY, near] = place(centerX, y);
        phrase.spotX = spotX;
        phrase.spotY = spotY;
        // Nearer is brighter, and a slow wave of light runs down the rows.
        const wave = 0.5 + 0.5 * Math.sin(time * 1.6 + row * 0.55 + centerX);
        const light = face > 0 ? 0.62 + 0.3 * clamp(near + 0.3) + 0.16 * wave : 0.13 + 0.06 * wave;
        context.globalAlpha = Math.min(1, light) * shown * (1 - apart);
        const pixels = size * scale * ratio;
        const art = pictures[phrase.tint][pixels > 54 ? 0 : pixels > 27 ? 1 : 2];
        const slice = art.width / SLICES;
        let left = [place(from, y + size / 2), place(from, y - size / 2)];
        for (let i = 0; i < SLICES; i++) {
          const x = from + ((to - from) * (i + 1)) / SLICES;
          const right = [place(x, y + size / 2), place(x, y - size / 2)];
          const [[x0, y0], [x1, y1]] = left, [x2, y2] = right[0];
          context.setTransform(
            ((x2 - x0) / slice) * ratio, ((y2 - y0) / slice) * ratio,
            ((x1 - x0) / art.height) * ratio, ((y1 - y0) / art.height) * ratio, x0 * ratio, y0 * ratio);
          const extra = i < SLICES - 1 ? 0.6 : 0; // a hair of overlap hides the seams
          context.drawImage(art, i * slice, 0, slice + extra, art.height, 0, 0, slice + extra, art.height);
          left = right;
        }
      }
      context.setTransform(ratio, 0, 0, context.canvas.height / height, 0, 0);
      context.globalAlpha = 1;
    }

    /* ----- Live numbers ----- */
    const counters = [...document.querySelectorAll("#overlay [data-count]")];
    function showCounts() {
      const whole = (number) => number.toLocaleString("en-US");
      const standing = FLOWERS.filter((flower, i) => flower.open === 1 && remains(i) > 0).length;
      const values = {
        state: grown < 1 ? "growing" : scattered >= 1 ? "scattered" : scattered > 0 ? "scattering" : "in bloom",
        sunflowers: `${standing}/${FLOWERS.length}`,
        seeds: whole(FLOWERS.reduce((sum, _, i) => sum + seedsIn(i), 0)),
        sun: `${Math.round(sunAngle)}°`,
        particles: whole(sparks.length + letters.length),
        clock: `${time.toFixed(2).padStart(5, "0")}s`,
        letters: whole((scattered < 1 ? bouquet.cells.length : 0) + sun.cells.length), // characters on screen
      };
      for (const counter of counters) {
        const value = values[counter.dataset.count];
        if (counter.textContent !== value) counter.textContent = value;
      }
    }

    /* ----- The year ----- */
    // Draws the year out of sight and returns an even spread of points inside it.
    function sampleYear() {
      const pen = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
      const font = (size) => `800 ${size}px Inter, system-ui, sans-serif`;
      pen.font = font(100);
      const size = Math.min(height * 0.5, (Math.min(width * 0.8, 940) / pen.measureText(INTRO_YEAR).width) * 100);
      pen.canvas.width = width;
      pen.canvas.height = height;
      pen.font = font(size);
      pen.textAlign = "center";
      const { actualBoundingBoxAscent: up, actualBoundingBoxDescent: down } = pen.measureText(INTRO_YEAR);
      pen.fillText(INTRO_YEAR, width / 2, height * 0.46 + (up - down) / 2);
      const { data, width: across, height: tall } = pen.getImageData(0, 0, width, height);
      let area = 0;
      for (let i = 3; i < data.length; i += 4) if (data[i] > 127) area++;
      const gap = Math.sqrt(area / Math.min(4200, Math.max(1300, area / 20)));
      const spots = [];
      for (let y = 0; y < tall; y += gap) {
        for (let x = 0; x < across; x += gap) {
          const homeX = x + random(-0.45, 0.45) * gap, homeY = y + random(-0.45, 0.45) * gap;
          const column = Math.round(homeX), row = Math.round(homeY);
          if (column >= 0 && row >= 0 && column < across && row < tall && data[(row * across + column) * 4 + 3] > 127) spots.push({ homeX, homeY });
        }
      }
      return spots;
    }

    // Each spark leaves from the greeting or the bouquet, then a spring catches it at its place.
    function igniteYear() {
      letters = sampleYear().map(({ homeX, homeY }) => ({
        homeX, homeY, ...sourceSpot(),
        vx: random(-60, 60) * unit, vy: random(-160, -40) * unit,
        wait: random(0, 0.75), age: 0, phase: random(0, 6.3), pace: random(3, 9),
        drop: random(0, 0.6), life: random(0.7, 1.7),
        color: pick([IVORY, GOLD, GOLD, GOLD, AMBER]), size: random(0.8, 1.5) * Math.max(0.8, unit),
      }));
    }

    function stepLetters(dt) {
      const falling = clock - YEAR_ENDS;
      for (const letter of letters) {
        letter.wait -= dt;
        if (letter.wait > 0) continue;
        letter.age += dt;
        if (falling > letter.drop) {
          letter.life -= dt;
          letter.vx += (wind * 1.6 + Math.sin(time * 2 + letter.phase) * 26 * unit - letter.vx * 1.3) * dt;
          letter.vy += (95 * unit - letter.vy * 1.3) * dt;
        } else {
          // The resting place sways a little, so the year never looks frozen.
          const swayX = Math.sin(time * 1.3 + letter.homeY * 0.02 + letter.phase * 0.3) * 1.6 * unit + wind * 0.06;
          const swayY = Math.cos(time * 1.7 + letter.phase) * 1.2 * unit;
          letter.vx += ((letter.homeX + swayX - letter.x) * 26 - letter.vx * 8) * dt;
          letter.vy += ((letter.homeY + swayY - letter.y) * 26 - letter.vy * 8) * dt;
        }
        letter.x += letter.vx * dt;
        letter.y += letter.vy * dt;
      }
      letters = letters.filter((letter) => letter.life > 0);
      // Loose embers keep raining off the digits.
      if (letters.length && falling < 0) {
        for (let n = 90 * detail * dt; n > Math.random(); n--) {
          const { x, y, wait } = pick(letters);
          if (wait <= 0) ember(x, y);
        }
      }
    }

    /* ----- Simulation ----- */
    function step(dt) {
      time += dt;
      wind = (Math.sin(time * 0.45) * 16 + Math.sin(time * 1.25) * 9) * unit;
      if (clock >= 0) {
        clock += dt;
        while (cues.length && clock >= cues[0][0]) cues.shift()[1]();
      }
      stepScene(dt);
      const alive = [];
      const current = sparks;
      sparks = []; // sparks made during this step collect here
      for (const p of current) {
        p.age += dt;
        const slow = Math.exp(-p.drag * dt);
        p.vx = p.vx * slow + (p.rocket ? 0 : wind * p.drag * dt);
        p.vy = p.vy * slow + p.gravity * unit * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.rocket) {
          for (let i = 0; i < 3; i++) {
            if (Math.random() < 60 * dt * detail) {
              spark(p.x, p.y, random(-26, 26) * unit, random(20, 120) * unit - p.vy * 0.05,
                { color: pick(GOLDS), late: EMBER, life: random(0.3, 1), size: 1, gravity: 90, twinkle: 0.8 });
            }
          }
          if (p.vy > -25 * unit) {
            p.rocket(p.x, p.y);
            continue;
          }
        } else if (p.age > p.life) {
          if (p.pops) crackle(p.x, p.y);
          continue;
        }
        if (p.sheds && p.age > 0.7 && Math.random() < p.sheds * dt) ember(p.x, p.y, { life: random(0.3, 0.8) });
        if (p.y < height + 20) alive.push(p);
      }
      sparks = alive.concat(sparks);
      stepLetters(dt);
    }

    /* ----- Drawing ----- */
    function draw(dt) {
      // Fade the trails. The small subtraction clears what rounding would leave behind.
      ink.globalAlpha = 1;
      ink.globalCompositeOperation = "source-over";
      ink.fillStyle = `rgb(0 0 0 / ${1 - Math.exp(-1.5 * dt)})`;
      ink.fillRect(0, 0, width, height);
      fadeDebt += dt * 60;
      const less = Math.floor(fadeDebt);
      fadeDebt -= less;
      if (less) {
        ink.fillStyle = `rgb(${less} ${less} ${less})`;
        ink.globalCompositeOperation = "lighten"; // so that black ends at exactly 0
        ink.fillRect(0, 0, width, height);
        ink.globalCompositeOperation = "difference";
        ink.fillRect(0, 0, width, height);
      }

      ink.globalCompositeOperation = "screen";
      for (const p of sparks) {
        const left = 1 - p.age / p.life;
        let alpha = Math.min(1, left * 1.7);
        if (left < 0.7 && Math.random() < p.twinkle) alpha *= Math.random() < 0.25 ? 1.6 : 0.3;
        ink.globalAlpha = Math.min(1, alpha);
        ink.strokeStyle = `rgb(${left > 0.5 ? p.color : p.late})`;
        ink.lineWidth = p.size * Math.max(0.75, unit);
        ink.beginPath();
        ink.moveTo(p.fromX, p.fromY);
        ink.lineTo(p.x + 0.01, p.y);
        ink.stroke();
        p.fromX = p.x;
        p.fromY = p.y;
      }

      ink.globalCompositeOperation = "source-over";
      for (const letter of letters) {
        if (letter.wait > 0) continue;
        const shimmer = 0.62 + 0.38 * Math.sin(time * letter.pace + letter.phase);
        const glint = Math.random() < 0.012;
        ink.globalAlpha = Math.min(1, letter.age * 2.5) * Math.min(1, letter.life * 1.4) * (glint ? 1 : shimmer);
        ink.fillStyle = `rgb(${glint ? "255 252 240" : letter.color})`;
        const size = letter.size * (glint ? 2.2 : 1.25);
        ink.fillRect(letter.x - size / 2, letter.y - size / 2, size, size);
      }

      context.globalCompositeOperation = "source-over";
      context.globalAlpha = 1;
      context.fillStyle = "#000";
      context.fillRect(0, 0, width, height);
      drawScene();
      context.globalCompositeOperation = "lighter";
      glow.drawImage(ink.canvas, 0, 0, width, height);
      context.drawImage(ink.canvas, 0, 0, width, height);
      context.globalAlpha = 0.5;
      context.drawImage(glow.canvas, 0, 0, width, height);
      showCounts();
    }

    function animate(now) {
      request = requestAnimationFrame(animate);
      const passed = Math.min(0.12, (now - last) / 1000);
      last = now;
      if (passed <= 0) return;
      if (clock > 0) {
        frameTime += (passed - frameTime) * 0.05;
        if (frameTime > 1 / 40) {
          detail = Math.max(0.5, detail - 0.01);
          if (sharpness > 0.5) {
            sharpness *= 0.75;
            frameTime = 1 / 60; // measure again at the new size
            resize();
          }
        }
      }
      const steps = Math.ceil(passed * 60);
      for (let i = 0; i < steps; i++) step(passed / steps);
      draw(passed);
    }

    function run() {
      cancelAnimationFrame(request);
      if (stopped || document.hidden) return;
      last = performance.now();
      request = requestAnimationFrame(animate);
    }

    addEventListener("resize", resize);
    document.addEventListener("visibilitychange", run);
    document.fonts.load("800 100px Inter", INTRO_YEAR).catch(() => {});
    document.fonts.load(`500 12px "JetBrains Mono"`).then(() => { bouquet.stale = true; }, () => {});
    // Draw the greeting once its font is here, or with a system font if that takes too long.
    const greetingFont = document.fonts.load(`600 72px ${GREETING_FONT}`, GREETING);
    Promise.race([greetingFont, new Promise((done) => setTimeout(done, 2500))]).catch(() => {}).then(drawPictures);
    greetingFont.then(drawPictures, () => {});
    resize();
    run();

    return {
      get mode() { return mode; },
      setMode(next) { if (clock < 0) mode = next; },
      point(x, y, over) { Object.assign(pointer, { x, y, over }); },
      start() {
        // The greeting has no rockets to wait for, so it joins shortly before the year.
        const greeting = mode === "greeting";
        clock = greeting ? YEAR_AT - 1.3 : 0;
        const around = (x, y, count) => () => crackle(width * x, height * y, count, 210);
        cues = [
          ...(greeting ? [
            [clock + 0.12, () => shell(width / 2, height * 0.42, 0.95, [ROSE, GOLD, IVORY, ROSE])],
            [clock + 0.6, around(0.2, 0.24, 30)],
            [clock + 0.85, around(0.8, 0.22, 30)],
          ] : [
            // One rocket for each of the ten sunflowers.
            [0, () => launch(1, 0.5, 0.17, (x, y) => shell(x, y, 1, [PINK, GOLD, CYAN, VIOLET]))],
            [1, () => launch(3, 0.2, 0.27, (x, y) => shell(x, y, 0.6, [MAGENTA, GOLD]))],
            [1.35, () => launch(6, 0.8, 0.24, (x, y) => shell(x, y, 0.66, [CYAN, VIOLET]))],
            [1.9, () => launch(7, 0.12, 0.5, (x, y) => shell(x, y, 0.42, [VIOLET, PINK]))],
            [2.15, () => launch(9, 0.88, 0.48, (x, y) => shell(x, y, 0.42, [PINK, GOLD]))],
            [2.8, () => launch(8, 0.5, 0.2, (x, y) => willow(x, y, 1))],
            [3.2, () => launch(0, 0.22, 0.24, (x, y) => willow(x, y, 0.7))],
            [3.4, () => launch(2, 0.78, 0.22, (x, y) => willow(x, y, 0.7))],
            [3.9, () => launch(4, 0.34, 0.16, (x, y) => shell(x, y, 0.5, [MAGENTA, VIOLET]))],
            [4.15, () => launch(5, 0.66, 0.15, (x, y) => shell(x, y, 0.5, [CYAN, PINK]))],
          ]),
          [YEAR_AT, igniteYear],
          [YEAR_FORMED - 0.2, around(0.16, 0.2, 34)],
          [YEAR_FORMED + 0.5, around(0.85, 0.24, 34)],
          [YEAR_FORMED + 1.1, around(0.3, 0.76, 26)],
          [YEAR_FORMED + 1.7, around(0.72, 0.15, 30)],
          [TITLE_AT, onTitle],
          [END, onDone],
        ];
      },
      stop() {
        stopped = true;
        cancelAnimationFrame(request);
        removeEventListener("resize", resize);
        document.removeEventListener("visibilitychange", run);
      },
    };
  }

  /* ---------- Title reveal ----------
     Letters flicker through random glyphs, then lock in from left to right.
     style.css does the rest: .named settles the title into place, .locked-in sends
     the shimmer across. Joined scripts such as Arabic skip the flicker, since
     single letters would break their shapes. */
  function revealTitle(overlay, title) {
    const GLYPHS = "#%&*+=<>/\\[]{}017DM";
    const FIRST_LOCK = 450, LAST_LOCK = 950, SETTLED = 1400; // ms
    const holder = $("overlay-title");
    overlay.classList.add("named");
    setTimeout(() => overlay.classList.add("locked-in"), SETTLED);
    if (/[\u0590-\u08ff]/.test(title)) return;

    // The real letters keep their space. The glyph sits on top until they lock.
    const letters = [...title].map((character) => el("span", character.trim() ? "scrambled" : "", character));
    holder.replaceChildren(...letters);
    const began = performance.now();
    const timer = setInterval(() => {
      const passed = performance.now() - began;
      letters.forEach((letter, i) => {
        const lock = FIRST_LOCK + (LAST_LOCK - FIRST_LOCK) * (i / Math.max(1, letters.length - 1));
        if (passed >= lock) letter.className = "";
        else letter.dataset.glyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      });
      if (passed >= LAST_LOCK || !overlay.isConnected) {
        clearInterval(timer);
        holder.textContent = title;
      }
    }, 45);
  }

  /* ---------- Overlay ----------
     First click: onStart (music) and the fireworks. The page is revealed when
     the intro ends, or on a second click. */
  function setupOverlay({ title }, onStart, onReveal) {
    const FADE = 800; // ms, matches #overlay in style.css
    const overlay = $("overlay");
    let startedAt = 0;
    let revealed = false;

    function reveal() {
      if (revealed) return;
      revealed = true;
      overlay.classList.add("leaving");
      $("page").inert = false;
      $("page").classList.add("entered");
      document.body.classList.remove("locked");
      onReveal();
      setTimeout(() => {
        intro?.stop();
        overlay.remove();
      }, FADE);
    }

    $("overlay-title").textContent = title;
    $("overlay-hint").textContent = reducedMotion ? "Enter" : `Click to Enter \u2022 ${INTRO_YEAR}`;
    document.body.classList.add("locked");
    if (!reducedMotion) overlay.classList.add("intro");
    const intro = reducedMotion ? null : createIntro({
      onTitle: () => revealTitle(overlay, title),
      onDone: reveal,
    });

    // The small button that switches between the greeting and the sunflowers.
    const toggle = $("intro-toggle");
    function showMode() {
      const greeting = intro.mode === "greeting";
      overlay.classList.toggle("greeting", greeting);
      toggle.textContent = greeting ? "Show the sunflowers" : "Show the greeting";
    }
    if (intro) {
      $("overlay-greeting").textContent = GREETING;
      showMode();
      toggle.hidden = false;
      toggle.addEventListener("click", () => {
        intro.setMode(intro.mode === "greeting" ? "bouquet" : "greeting");
        showMode();
      });
      overlay.addEventListener("pointermove", (event) => {
        if (event.pointerType === "mouse") intro.point(event.clientX, event.clientY, true);
      });
      overlay.addEventListener("pointerleave", (event) => intro.point(event.clientX, event.clientY, false));
    } else toggle.remove();

    overlay.addEventListener("click", () => {
      if (!startedAt) {
        startedAt = performance.now();
        onStart();
        if (!intro) return reveal();
        overlay.classList.add("playing");
        toggle.remove();
        intro.start();
      } else if (performance.now() - startedAt > 400) reveal(); // a double-click shouldn't skip
    });
  }

  /* ---------- Start ---------- */
  const { profile, overlay, socials, projects, notes, music } = SITE_DATA;
  renderProfile(profile);
  renderSocials(socials);
  renderProjects(projects);
  renderNotes(notes);
  const player = createPlayer(music);
  trackPlayerEdge();
  setupOverlay(overlay, player.play, () => {
    startBackground();
    startTypewriter(profile.bio);
  });
})();
