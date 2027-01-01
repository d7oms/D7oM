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
    mail: "M3 5.5h18v13H3zM3.5 6.5 12 13l8.5-6.5",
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
     Starts on one solid letter D. On click it dissolves into a deep field of
     characters, which curve in and form a glowing stem. The stem catches fire and
     sends up the fireworks, sparks gather into the year, then fall away as the
     title fades in.
     Sparks are drawn onto "ink", a black layer that slowly fades, so everything
     that moves leaves a trail. A small copy of ink, added on top, is their glow.
     Only the canvas moves with the camera: all page text is HTML on top of it, and
     the numbers are read from the running show. */
  const INTRO_YEAR = "2027";

  function createIntro({ onTitle, onDone }) {
    // The show, in seconds from the click.
    const RELEASE = 3.5; // the stem is complete and catches fire
    const YEAR_AT = RELEASE + 5.8;
    const YEAR_FORMED = YEAR_AT + 1.5;
    const YEAR_ENDS = YEAR_FORMED + 2.5;
    const TITLE_AT = YEAR_ENDS + 1.5;
    const END = TITLE_AT + 4; // the title takes about 2.7 to settle and shimmer

    const IVORY = "255 240 205", GOLD = "255 196 92", AMBER = "255 146 48";
    const PINK = "255 122 178", MAGENTA = "255 62 190", VIOLET = "160 108 255", CYAN = "84 226 255";
    const EMBER = "214 92 30";
    const GOLDS = [IVORY, GOLD, GOLD, AMBER];

    const EYE = 0.43; // the height the camera looks at, as a share of the screen
    const MARGIN = 0.05; // the scene continues this far past the edges, for when the camera backs off

    const canvas = $("intro");
    const context = canvas.getContext("2d", { alpha: false });
    const layer = () => document.createElement("canvas").getContext("2d", { alpha: false });
    const ink = layer(), glow = layer();

    let width, height, unit; // unit scales speeds and sizes to the screen
    let sparks = [], letters = [];
    let cues = [], clock = -1; // clock is negative until start()
    let time = 0, wind = 0, fadeDebt = 0;
    let rocketsSent = 0, burstsSeen = 0;
    let detail = 1, sharpness = 1, frameTime = 1 / 60; // both drop on slow devices
    let last = 0, request = 0, stopped = false;

    const random = (low, high) => low + Math.random() * (high - low);
    const pick = (list) => list[Math.floor(Math.random() * list.length)];
    const amount = (count) => Math.round(count * detail);

    // The part of the scene that ink covers: the screen and the margin around it.
    const inkArea = () => [-width * MARGIN, -height * MARGIN, width * (1 + MARGIN * 2), height * (1 + MARGIN * 2)];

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
      context.canvas.width = Math.ceil(width * ratio);
      context.canvas.height = Math.ceil(height * ratio);
      context.setTransform(context.canvas.width / width, 0, 0, context.canvas.height / height, 0, 0);
      for (const [target, scale] of [[ink, 1.2], [glow, 1 / 4]]) {
        target.canvas.width = Math.ceil(width * (1 + MARGIN * 2) * ratio * scale);
        target.canvas.height = Math.ceil(height * (1 + MARGIN * 2) * ratio * scale);
        const scaleX = target.canvas.width / (width * (1 + MARGIN * 2)), scaleY = target.canvas.height / (height * (1 + MARGIN * 2));
        target.setTransform(scaleX, 0, 0, scaleY, width * MARGIN * scaleX, height * MARGIN * scaleY);
      }
      ink.drawImage(trails, ...inkArea());
      ink.lineCap = "round";
      if (moved && clock < RELEASE) buildGlyphs();
      if (moved && letters.length) {
        const spots = sampleYear();
        letters.forEach((letter, i) => Object.assign(letter, spots[i % spots.length]));
      }
    }

    /* ----- The camera ----- */
    const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
    const camera = { depth: 0, speed: 0, zoom: 1, yaw: 0, pitch: 0, roll: 0, panX: 0, panY: 0 };
    const CLOSEST = 1.3; // during the fireworks, which launch() fits into it
    const panLimit = () => ({ x: width * 0.025, y: height * 0.012 });

    function wantedZoom() {
      if (clock < 0) return macro * (1 + 0.012 * Math.sin(time * 0.9));
      if (clock < YEAR_FORMED - 0.3) return 1.23 + 0.05 * Math.sin((clock - RELEASE) * 1.3);
      if (clock < TITLE_AT) return 1.02 + 0.02 * Math.sin((clock - YEAR_AT) * 1.1);
      return 1.05;
    }

    function stepCamera(dt) {
      // A critically damped spring on the logarithm of the zoom, so pulling back feels even all the way.
      const pull = clock < 0 ? 2 : clock < RELEASE ? 2.15 : 3;
      camera.speed += (pull * pull * (Math.log(wantedZoom()) - camera.depth) - 2 * pull * camera.speed) * dt;
      camera.depth += camera.speed * dt;
      camera.zoom = Math.exp(camera.depth);
      // Calm over the D and the stem, a wide orbit around the fireworks, steadier while the year is read.
      const reading = clock > YEAR_AT - 0.4;
      const open = clamp((clock - RELEASE + 0.6) / 1.2, 0, 1);
      const orbit = reading ? 0.3 : 0.3 + 0.7 * open, ease = 1 - Math.exp(-2.2 * dt);
      const around = Math.max(0, clock) * 0.95, limit = panLimit();
      const turn = clock < 0 ? Math.sin(time * 0.5) : Math.sin(around);
      camera.yaw += (turn * 0.34 * orbit - camera.yaw) * ease;
      camera.pitch += (Math.sin(time * 0.43 + 1) * 0.16 * orbit - camera.pitch) * ease;
      camera.roll += (Math.sin(around * 0.8) * 0.035 * open * orbit - camera.roll) * ease;
      camera.panX += (turn * limit.x * open * orbit - camera.panX) * ease;
      camera.panY += (Math.sin(time * 0.61 + 2) * limit.y * open * orbit - camera.panY) * ease;
      if (reading) { // the year always stays between the edges
        const slack = Math.max(0, width / 2 - 6 - width * 0.41 * camera.zoom);
        camera.panX = clamp(camera.panX, -slack, slack);
      }
    }

    // Swaying turns every burst a little: sparks nearer to the viewer slide further than those behind.
    const sway = ({ x, y, z }) => [x + z * Math.sin(camera.yaw), y - z * Math.sin(camera.pitch)];

    /* ----- Fireworks ----- */
    function spark(x, y, vx, vy, options) {
      const made = {
        x, y, z: 0, vx, vy, vz: 0, age: 0,
        life: 1, drag: 1.8, gravity: 110, size: 1.3, color: GOLD, late: AMBER, twinkle: 0.5,
        ...options,
      };
      [made.fromX, made.fromY] = sway(made);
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
        sparks[sparks.length - 1].vz = depth * speed * unit; // the spark that make just added
      }
    }

    // Turns "how much of the screen" into a place and a size, so that a burst is as
    // big as possible and still inside the screen wherever the camera is in its orbit.
    function fit(x, y, share) {
      const limit = panLimit(), edge = 6, seen = 1.23; // seen: the usual zoom
      const radius = (Math.min(width, height) / 2) * share;
      const size = radius / seen / (330 * unit);
      const reach = 352 * size * unit; // the furthest spark and its crackle
      const roomX = (width / 2 - edge - limit.x) / CLOSEST - reach;
      const up = (height * EYE - edge - limit.y) / CLOSEST - reach, down = (height * (1 - EYE) - edge - limit.y) / CLOSEST - reach;
      const inside = (offset, low, high) => (low > high ? (low + high) / 2 : clamp(offset, low, high));
      return {
        x: width / 2 + inside(((x - 0.5) * width) / seen, -roomX, roomX),
        y: height * EYE + inside(((y - EYE) * height) / seen, -up, down), size,
      };
    }

    // Fires a rocket out of the stem, from the tip closest to where it is going.
    function launch(number) {
      const [, wide, tall, kind, share, colors] = ROCKETS[number];
      const { x, y, size } = fit(...(width > height ? wide : tall), share);
      const tips = branches.map((branch) => stemPlace(branch.at(1))).filter((tip) => tip[1] > y + height * 0.05);
      const near = (tip) => Math.hypot(tip[0] - x, tip[1] - y);
      const [fromX, fromY] = tips.sort((a, b) => near(a) - near(b))[0] || stemPlace([0, 0.3]);
      const from = { x: fromX, y: fromY };
      const rise = Math.max(height * 0.06, from.y - y);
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
      rocketsSent++;
      spark(from.x, from.y, (x - from.x) / 1.1, -high, {
        rocket: (atX, atY) => kind(atX, atY, size, colors), life: 9, drag, gravity: gravity / unit, size: 2.4, color: IVORY, late: IVORY, twinkle: 0,
      });
    }

    // Some sparks of every burst carry a character.
    const riding = () => ({ sign: pick(SIGNS) });

    // The big round shell: gold heart, colored rim, and satellites that pop at the edge.
    function shell(x, y, size, colors) {
      burstsSeen++;
      const turn = random(0, Math.PI * 2);
      sphere(amount(400 * Math.sqrt(size)), 560 * size, (vx, vy, angle, i) => {
        const sector = Math.floor(((angle + turn) / (Math.PI * 2)) * colors.length * 2 + random(-1, 1) + colors.length * 2);
        spark(x, y, vx, vy, { color: colors[sector % colors.length], late: GOLD, life: random(1.5, 2.6), size: random(1.1, 1.8), ...(i % 6 ? {} : riding()) });
      });
      sphere(amount(190 * Math.sqrt(size)), 300 * size, (vx, vy) =>
        spark(x, y, vx * random(0.4, 1), vy * random(0.4, 1), { color: pick(GOLDS), life: random(1.2, 2.2) }));
      const satellites = Math.round(11 * Math.sqrt(size));
      for (let i = 0; i < satellites; i++) {
        const angle = turn + ((i + random(-0.2, 0.2)) / satellites) * Math.PI * 2;
        const speed = 620 * size * unit;
        spark(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, { color: IVORY, size: 1.8, life: random(0.6, 1.05), twinkle: 0, pops: size });
      }
    }

    function crackle(x, y, count = 26, speed = 170) {
      burstsSeen++;
      const color = pick([GOLD, PINK, MAGENTA, VIOLET, CYAN]);
      sphere(amount(count), speed, (vx, vy) =>
        spark(x, y, vx * random(0.5, 1), vy * random(0.5, 1), { color, life: random(0.5, 1.25), size: 1.1, drag: 2.6, twinkle: 0.9 }));
    }

    // Golden rain: slow, heavy sparks that arch over and hang on the way down.
    function willow(x, y, size) {
      burstsSeen++;
      sphere(amount(330 * Math.sqrt(size)), 400 * size, (vx, vy, angle, i) =>
        spark(x, y, vx * random(0.55, 1), vy * random(0.55, 1) - 40 * unit, {
          color: pick(GOLDS), late: pick([GOLD, AMBER]), life: random(2.8, 4.6), size: random(1, 1.7),
          drag: 1.15, gravity: 105, twinkle: 0.45, sheds: 1.3, ...(i % 8 ? {} : riding()),
        }));
    }

    const ember = (x, y, options) => spark(x, y, random(-12, 12) * unit, random(0, 30) * unit,
      { color: pick([GOLD, AMBER]), late: EMBER, life: random(0.5, 1.4), size: 0.9, gravity: 70, twinkle: 0.8, ...options });

    // When (seconds), where (shares of the screen, on wide and on tall screens), what,
    // how big (share of the shorter side of the screen) and its colors.
    const ROCKETS = [
      [RELEASE - 0.25, [0.5, 0.48], [0.5, 0.4], shell, 0.84, [GOLD, PINK, CYAN, VIOLET]],
      [RELEASE + 0.9, [0.2, 0.36], [0.3, 0.2], shell, 0.56, [MAGENTA, GOLD]],
      [RELEASE + 1.2, [0.8, 0.34], [0.68, 0.6], shell, 0.58, [CYAN, VIOLET]],
      [RELEASE + 2.2, [0.5, 0.44], [0.5, 0.36], willow, 0.84],
      [RELEASE + 2.7, [0.17, 0.4], [0.32, 0.6], willow, 0.6],
      [RELEASE + 2.9, [0.83, 0.38], [0.68, 0.2], willow, 0.6],
    ];

    /* ----- The opening -----
       A solid D fills the view. On click the camera pulls far back in one move: the
       D turns out to be one character on a curved sheet of thousands, the sheet
       rolls up into the bark of a stem, and the stem grows branches and catches fire.
       Every character has a place in 3D and is written as real text at its size on
       screen, so it is sharp at any distance. */
    const SIGNS = "ABCDEFGHJKLMNPQRSTUVWXYZabdeghkmnqrstwxz0123456789#%&*+=<>/[]{}@$?";
    const COLUMNS = 30; // characters around the foot of the stem
    const signFont = (size) => `700 ${size}px "JetBrains Mono", ui-monospace, monospace`;
    const mix = (from, to, share) => from + (to - from) * share;
    const smooth = (value) => clamp(value, 0, 1) ** 2 * (3 - 2 * clamp(value, 0, 1));
    let glyphs = [], branches = [], stemSize = 1, macro = 100; // macro: how close the camera is before the click
    let signSize = 3, foot = { x: 0, y: 0, z: 0 }; // foot: where the D sits on the stem
    let glyphsSeen = 1, quiet = [], quietAge = 0; // quiet: boxes on screen where page text is

    const textBox = (element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      return range.getBoundingClientRect();
    };

    // The stem: curves as [start, bend, end], in shares of its height, x from the middle and y upwards.
    function growBranches() {
      const curve = (points, thick, thin, from, to) => ({ // thick, thin: radius at both ends; from, to: when it grows
        thick, thin, from, to,
        at: (t) => [0, 1].map((i) => (1 - t) ** 2 * points[0][i] + 2 * (1 - t) * t * points[1][i] + t * t * points[2][i]),
        along: (t) => [0, 1].map((i) => 2 * (1 - t) * (points[1][i] - points[0][i]) + 2 * t * (points[2][i] - points[1][i])),
      });
      const low = curve([[0.07, 0], [0.07, 0.24], [0, 0.48]], 0.024, 0.017, 0, 0), high = curve([[0, 0.48], [-0.07, 0.72], [-0.01, 1]], 0.017, 0.005, 0, 0);
      const list = [low, high];
      for (const [at, side, long] of [[0.2, -1, 0.44], [0.4, 1, 0.38], [0.62, -1, 0.27], [0.78, 1, 0.19]]) {
        const [x, y] = at < 0.48 ? low.at(at / 0.48) : high.at((at - 0.48) / 0.52);
        const branch = curve([[x, y], [x + side * long * 0.66, y + long * 0.1], [x + side * long * 0.86, y + long * 0.68]], 0.011, 0.004, at * 0.6, at * 0.6 + 0.5);
        list.push(branch);
        if (long < 0.25) continue;
        // A twig that curls the other way, and a small one under it.
        const [twigX, twigY] = branch.at(0.55), [lowX, lowY] = branch.at(0.36), twig = long * 0.46;
        list.push(curve([[twigX, twigY], [twigX + side * twig * 0.1, twigY + twig * 0.6], [twigX - side * twig * 0.36, twigY + twig * 0.86]], 0.006, 0.003, at * 0.6 + 0.25, at * 0.6 + 0.6));
        list.push(curve([[lowX, lowY], [lowX + side * twig * 0.7, lowY - twig * 0.1], [lowX + side * twig * 0.95, lowY + twig * 0.26]], 0.006, 0.003, at * 0.6 + 0.2, at * 0.6 + 0.55));
      }
      return list;
    }

    // From shares of the stem to places in the scene.
    const stemPlace = ([x, y]) => [width / 2 + x * stemSize, height * 0.7 - y * stemSize];

    function buildGlyphs() {
      stemSize = Math.min(height * 0.5, width * 0.8);
      branches = growBranches();
      signSize = (branches[0].thick * stemSize * Math.PI * 2) / COLUMNS / 0.58;
      const [x, y] = stemPlace(branches[0].at(0));
      foot = { x, y, z: branches[0].thick * stemSize };
      const capital = Math.min(height * 0.46, width * 0.8); // how tall the D is before the click
      macro = capital / 0.73 / signSize;
      if (clock < 0) camera.depth = Math.log(macro);
      $("overlay-hint").style.top = `${height * EYE + capital / 2 + clamp(height * 0.1, 48, 84)}px`;

      const gap = signSize * 0.66; // between rows
      glyphs = [];
      for (const branch of branches) {
        const isTrunk = branch.to === 0;
        let t = 0;
        while (t < 1) {
          const [sideX, sideY] = branch.along(t), long = Math.hypot(sideX, sideY);
          const radius = mix(branch.thick, branch.thin, t) * stemSize;
          const [x, y] = stemPlace(branch.at(t));
          const around = Math.max(5, Math.round((radius * Math.PI * 2) / signSize / 0.58));
          for (let i = 0; i < around; i++) {
            const turn = (i / around) * Math.PI * 2 - (around % 2 ? Math.PI * (1 - 1 / around) : Math.PI);
            const isD = branch === branches[0] && t === 0 && Math.abs(turn) < 0.01;
            if (!isTrunk && Math.cos(turn) < 0) continue; // never seen
            glyphs.push({
              isD, isTrunk, branch, t, x, y, radius, turn, acrossX: sideY / long, acrossY: sideX / long,
              lean: Math.atan2(sideX, sideY), sign: isD ? "D" : pick(SIGNS), next: random(0, 1.5),
              looseX: random(-0.5, 0.5), looseY: random(-0.4, 0.4), looseZ: random(-3.2, 1.8),
              light: random(0.62, 1), tone: Math.floor(random(0, 3)),
              burnsAt: RELEASE + (isTrunk ? y : stemPlace(branch.at(0))[1]) / height * -0.5 + 0.35 + t * (isTrunk ? 0 : 0.2) + random(0, 0.25),
            });
          }
          t += gap / (long * stemSize);
        }
      }
    }

    // How far the sheet has rolled up (1 is a round stem) and how far the camera looks up along it.
    const rolled = () => mix(0.16, 1, smooth((clock - 0.85) / 1.15));
    const tilt = () => 0.98 * smooth(clock / 0.6) * (1 - smooth((clock - 0.9) / 1.3));

    // From a place in 3D to the screen: [x, y, size]. Close up the view is centered on the D;
    // as the camera backs off it settles into the same view as the fireworks.
    function project(x, y, z, look) {
      const { zoom, yaw } = camera;
      const sideways = (x - foot.x) * zoom, down = (y - foot.y) * zoom, near = (z - foot.z) * zoom;
      const a = sideways * Math.cos(yaw) + near * Math.sin(yaw), depth = near * Math.cos(yaw) - sideways * Math.sin(yaw);
      const b = down * look.cos - depth * look.sin, towards = depth * look.cos + down * look.sin;
      const size = look.far / Math.max(look.far * 0.12, look.far - towards);
      const c = look.offX + a * size, d = look.offY + b * size;
      return [look.midX + c * look.rollCos - d * look.rollSin, look.midY + c * look.rollSin + d * look.rollCos, size];
    }

    function viewpoint() {
      const settle = Math.min(camera.zoom, 1.35) * smooth((clock - 0.2) / 1.9), angle = tilt();
      return {
        cos: Math.cos(angle), sin: Math.sin(angle), far: Math.max(height, width * 0.7),
        offX: (foot.x - width / 2) * settle, offY: (foot.y - height * EYE) * settle,
        midX: width / 2 + camera.panX, midY: height * EYE + camera.panY,
        rollCos: Math.cos(camera.roll), rollSin: Math.sin(camera.roll),
      };
    }

    // A character of the stem turns into a spark that flies away from the stem.
    function burn({ sign, x, y }) {
      const angle = Math.atan2(y - height * 0.46, (x - width / 2) * 1.4) + random(-2, 2);
      const goX = Math.cos(angle), goY = Math.sin(angle), drag = 2.4;
      // No faster than the distance to the edge of the screen allows.
      const roomX = (width / 2 - panLimit().x) / CLOSEST - Math.abs(x - width / 2) * 1.02 - 12;
      const roomY = goY < 0 ? y - height * EYE * (1 - 1 / CLOSEST) - height * 0.03 : height * EYE + (height * (1 - EYE)) / CLOSEST - y - height * 0.09;
      const most = Math.min(450 * unit, (Math.max(0, roomX) / Math.abs(goX)) * drag, (Math.max(0, roomY) / Math.abs(goY)) * drag * 0.9);
      const speed = most * Math.sqrt(random(0.04, 1)), color = pick([IVORY, GOLD, GOLD, PINK, VIOLET]);
      spark(x, y, goX * speed, goY * speed - 30 * unit, {
        sign: Math.random() < 0.5 ? sign : "", color, late: color, life: random(0.7, 1.5), size: 1.2, drag, gravity: 60, twinkle: 0.2,
      });
    }

    function stepGlyphs(dt) {
      if (clock < 0 || !glyphs.length) return;
      const share = (240 * detail) / glyphs.length;
      for (const glyph of glyphs) {
        glyph.next -= dt;
        if (glyph.next < 0 && !glyph.isD) {
          glyph.sign = pick(SIGNS);
          glyph.next = random(0.15, 1.4);
        }
        if (clock > glyph.burnsAt && Math.random() < share) burn(glyph);
      }
      if (clock > RELEASE - 0.5) glyphs = glyphs.filter((glyph) => clock <= glyph.burnsAt);
    }

    // Characters keep clear of the page text that sits on top of them.
    function clearOfText(x, y) {
      let clear = 1;
      for (const { left, top, right, bottom } of quiet) {
        const away = Math.max(left - x, x - right, top - y, y - bottom);
        clear = Math.min(clear, clamp((away - 8) / 12, 0, 1));
      }
      return clear;
    }

    // How far a branch has grown, from 0 to 1.
    const grown = ({ from, to }) => (to ? smooth((clock - 1.9 - from) / (to - from)) : 1);

    // The stem grows no faster than the camera makes room for it.
    const roomAbove = (look) => look.midY + look.offY - height * 0.05;

    // A narrow glow along the stem.
    function drawStemGlow(look) {
      const light = smooth((clock - 1.5) / 1) * (1 - smooth((clock - RELEASE) / 0.35));
      if (light <= 0) return;
      context.lineCap = "butt";
      context.lineJoin = "round";
      context.strokeStyle = `rgb(${AMBER})`;
      for (const branch of branches) {
        let end = grown(branch);
        if (!branch.to) { // both halves of the trunk, as far as they show
          const [low, high] = [branch.at(0)[1], branch.at(1)[1]];
          end = clamp((roomAbove(look) / camera.zoom / stemSize - 0.07 - low) / (high - low), 0, 1);
        }
        if (end <= 0) continue;
        const line = new Path2D();
        for (let i = 0; i <= 14; i++) line[i ? "lineTo" : "moveTo"](...project(...stemPlace(branch.at((i / 14) * end)), 0, look).slice(0, 2));
        for (const [wider, strength] of [[13, 0.05], [7, 0.08], [3, 0.12]]) {
          context.globalAlpha = strength * light;
          context.lineWidth = (branch.thick + branch.thin) * stemSize * camera.zoom + wider * Math.max(0.7, unit);
          context.stroke(line);
        }
      }
    }

    function drawGlyphs(look) {
      if (!glyphs.length) return;
      if (quietAge-- <= 0) {
        quietAge = 20;
        quiet = [clock < 0.3 ? "overlay-hint" : "overlay-skip", "intro-status", "intro-timer"].map((id) => textBox($(id)));
      }
      const shown = smooth((clock - 0.16) / 0.42), curl = rolled(), loose = (1 - curl) * signSize * 1.2;
      // White close up, warmer as the stem forms, and white-hot just before it bursts.
      const warm = smooth((clock - 1.1) / 1.3);
      const tones = [[255, 244, 224, 255, 196, 92], [250, 246, 238, 255, 214, 140], [235, 238, 246, 244, 158, 70]]
        .map((c) => `rgb(${[0, 1, 2].map((i) => Math.round(mix(c[i], c[i + 3], warm))).join(" ")})`).concat("rgb(255 252 240)");
      const view = Math.max(height, width * 0.8),
        reach = mix(0.66 * view, roomAbove(look), smooth((clock - 0.8) / 0.6)), soft = mix(0.4 * view, 0.07 * height, warm);
      const bySize = new Map(); // changing the font is slow, so characters of one size go together
      let theD = null;
      glyphsSeen = 0;
      for (const glyph of glyphs) {
        const { isD, isTrunk, radius, branch } = glyph;
        if (isD) theD = glyph;
        else if (shown <= 0) continue;
        // On the trunk, the sheet is almost flat at first and then rolls up.
        const bend = isTrunk ? curl : 1, facing = Math.cos(glyph.turn * bend);
        if (facing < 0.06) continue;
        let light = glyph.light;
        if (!isTrunk) {
          light *= clamp((grown(branch) - glyph.t) * 9, 0, 1);
          if (light <= 0) continue;
        }
        const aside = (Math.sin(glyph.turn * bend) * radius) / bend;
        const front = radius + ((facing - 1) * radius) / bend;
        const loosen = isTrunk && !isD ? loose : 0;
        const [x, y, size] = project(glyph.x + glyph.acrossX * aside + glyph.looseX * loosen, glyph.y + glyph.acrossY * aside + glyph.looseY * loosen, front + glyph.looseZ * loosen, look);
        if (isD) { glyph.spot = [x, y, size]; glyphsSeen++; continue; }
        const pixels = signSize * camera.zoom * size;
        if (x < -pixels || y < -pixels || x > width + pixels || y > height + pixels) continue;
        // Depth shading: dim at the turned-away sides and far along the sheet.
        light *= (0.16 + 0.84 * facing ** 1.5) * clamp(size ** 1.4 * 1.3, 0.05, 1);
        if (isTrunk) light *= shown * smooth((reach - Math.hypot(aside, glyph.y - foot.y) * camera.zoom) / soft);
        if (pixels > 5) light *= clearOfText(x, y);
        if (light < 0.03) continue;
        glyphsSeen++;
        const rounded = pixels < 20 ? Math.round(pixels * 2) / 2 : Math.round(pixels / 3) * 3;
        if (!bySize.has(rounded)) bySize.set(rounded, []);
        bySize.get(rounded).push([glyph.sign, x, y, light, clock > glyph.burnsAt - 0.22 ? 3 : glyph.tone, facing, glyph.lean]);
      }
      context.textAlign = "center";
      context.textBaseline = "middle";
      const sizes = [...bySize.keys()].sort((a, b) => a - b); // far to near
      for (const pixels of sizes) {
        context.font = signFont(pixels);
        for (const [sign, x, y, light, tone, facing, lean] of bySize.get(pixels)) {
          context.globalAlpha = light;
          context.fillStyle = tones[tone];
          if (pixels < 7) {
            context.fillText(sign, x, y);
            continue;
          }
          context.save();
          context.translate(x, y);
          context.rotate(lean * curl);
          context.scale(Math.max(0.2, facing), 1);
          context.fillText(sign, 0, 0);
          context.restore();
        }
      }
      if (!theD) return;
      const [x, y, size] = theD.spot, pixels = signSize * camera.zoom * size;
      context.globalAlpha = smooth(time * 1.6);
      context.fillStyle = tones[1];
      context.font = `800 ${pixels}px Inter, system-ui, sans-serif`;
      context.textBaseline = "alphabetic";
      context.fillText("D", x, y + pixels * 0.364); // half the height of a capital
    }

    // Characters that ride on sparks, and those among the sparks of the year.
    function drawRiders() {
      const full = 9 * Math.max(0.8, unit);
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.font = signFont(full);
      for (const p of sparks) {
        if (!p.sign) continue;
        const [x, y] = sway(p), left = 1 - p.age / p.life;
        context.globalAlpha = Math.min(1, left * 1.8);
        context.fillStyle = `rgb(${left > 0.5 ? p.color : p.late})`;
        context.fillText(p.sign, x, y);
      }
      for (const letter of letters) {
        if (!letter.sign || letter.wait > 0) continue;
        context.globalAlpha = Math.min(1, letter.age * 2.5) * Math.min(1, letter.life * 1.4);
        context.fillStyle = `rgb(${letter.color})`;
        context.fillText(letter.sign, letter.x, letter.y);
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

    // Each spark falls in with the rain, then a spring catches it at its place.
    function igniteYear() {
      letters = sampleYear().map(({ homeX, homeY }, i) => ({
        homeX, homeY, sign: i % 7 ? "" : pick(SIGNS), // every seventh one is a character
        x: homeX + random(-50, 50) * unit, y: homeY - random(60, 330) * unit,
        vx: 0, vy: random(60, 130) * unit,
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
      const alive = [];
      const current = sparks;
      sparks = []; // sparks made during this step collect here
      for (const p of current) {
        p.age += dt;
        const slow = Math.exp(-p.drag * dt);
        p.vx = p.vx * slow + (p.rocket ? 0 : wind * p.drag * dt);
        p.vy = p.vy * slow + p.gravity * unit * dt;
        p.vz *= slow;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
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
          if (p.pops) crackle(p.x, p.y, 26, 170 * Math.min(1, p.pops * 1.2));
          continue;
        }
        if (p.sheds && p.age > 0.7 && Math.random() < p.sheds * dt) ember(p.x, p.y, { z: p.z, life: random(0.3, 0.8) });
        if (p.y < height * (1 + MARGIN) + 20) alive.push(p);
      }
      sparks = alive.concat(sparks);
      stepGlyphs(dt);
      stepLetters(dt);
      stepCamera(dt);
    }

    /* ----- Drawing ----- */
    function draw(dt) {
      // Fade the trails. The small subtraction clears what rounding would leave behind.
      ink.globalAlpha = 1;
      ink.globalCompositeOperation = "source-over";
      ink.fillStyle = `rgb(0 0 0 / ${1 - Math.exp(-1.5 * dt)})`;
      ink.fillRect(...inkArea());
      fadeDebt += dt * 60;
      const less = Math.floor(fadeDebt);
      fadeDebt -= less;
      if (less) {
        ink.fillStyle = `rgb(${less} ${less} ${less})`;
        ink.globalCompositeOperation = "lighten"; // so that black ends at exactly 0
        ink.fillRect(...inkArea());
        ink.globalCompositeOperation = "difference";
        ink.fillRect(...inkArea());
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
        const [x, y] = sway(p);
        ink.moveTo(p.fromX, p.fromY);
        ink.lineTo(x + 0.01, y);
        ink.stroke();
        p.fromX = x;
        p.fromY = y;
      }

      ink.globalCompositeOperation = "source-over";
      for (const letter of letters) {
        if (letter.wait > 0 || letter.sign) continue;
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
      showCounts();
      if (glyphs.length) {
        const look = viewpoint();
        drawStemGlow(look);
        drawGlyphs(look);
      }
      if (camera.zoom > 2) return; // nothing burns yet
      context.save();
      // Zoom, sway and roll around the middle of the scene, then drift.
      context.translate(width / 2 + camera.panX, height * EYE + camera.panY);
      context.rotate(camera.roll);
      context.scale(camera.zoom * Math.cos(camera.yaw), camera.zoom * Math.cos(camera.pitch));
      context.translate(-width / 2, -height * EYE);
      context.globalCompositeOperation = "lighter";
      context.globalAlpha = 1;
      glow.drawImage(ink.canvas, ...inkArea());
      context.drawImage(ink.canvas, ...inkArea());
      context.globalAlpha = 0.55;
      context.drawImage(glow.canvas, ...inkArea());
      drawRiders();
      context.restore();
    }

    /* ----- Live numbers ----- */
    const counters = [...document.querySelectorAll("#overlay [data-count]")];
    function showCounts() {
      const whole = (number) => number.toLocaleString("en-US");
      const values = {
        state: clock < 0 ? "ready" : clock < 1.5 ? "letters" : clock < RELEASE ? "growing" : clock < YEAR_AT ? "fireworks" : clock < YEAR_FORMED ? "forming" : clock < TITLE_AT ? INTRO_YEAR : "welcome",
        rockets: `${rocketsSent}/${ROCKETS.length}`,
        bursts: whole(burstsSeen),
        particles: whole(sparks.length),
        letters: whole((glyphs.length ? glyphsSeen : 0) + sparks.filter((p) => p.sign).length + letters.filter((letter) => letter.sign && letter.wait <= 0).length), // characters in the scene
        zoom: `${camera.zoom.toFixed(2)}x`,
        clock: `${time.toFixed(2).padStart(5, "0")}s`,
      };
      for (const counter of counters) {
        const value = values[counter.dataset.count];
        if (counter.textContent !== value) counter.textContent = value;
      }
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
    document.fonts.load("800 100px Inter", INTRO_YEAR + "D").catch(() => {});
    document.fonts.load(signFont(12)).catch(() => {});
    resize();
    run();

    return {
      start() {
        clock = 0;
        const around = (x, y, count) => () => crackle(width * x, height * y, count, 210);
        cues = [
          ...ROCKETS.map(([at], number) => [at, () => launch(number)]),
          [YEAR_AT, igniteYear],
          [YEAR_FORMED - 0.2, around(0.2, 0.2, 34)],
          [YEAR_FORMED + 0.5, around(0.8, 0.24, 34)],
          [YEAR_FORMED + 1.1, around(0.3, 0.76, 26)],
          [YEAR_FORMED + 1.7, around(0.72, 0.2, 30)],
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

    overlay.addEventListener("click", () => {
      if (!startedAt) {
        startedAt = performance.now();
        onStart();
        if (!intro) return reveal();
        overlay.classList.add("playing");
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
