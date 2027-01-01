/* D7oM: UI code. To change content, edit data.js instead. */
(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Icons ----------
     Discord, Steam, PlayStation, Chess.com and TikTok shapes: Simple Icons (CC0). */
  const FILLED = {
    discord: "M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z",
    steam: "M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z",
    playstation: "M8.984 2.596v17.547l3.915 1.261V6.688c0-.69.304-1.151.794-.991.636.18.76.814.76 1.505v5.875c2.441 1.193 4.362-.002 4.362-3.152 0-3.237-1.126-4.675-4.438-5.827-1.307-.448-3.728-1.186-5.39-1.502zm4.656 16.241l6.296-2.275c.715-.258.826-.625.246-.818-.586-.192-1.637-.139-2.357.123l-4.205 1.5V14.98l.24-.085s1.201-.42 2.913-.615c1.696-.18 3.785.03 5.437.661 1.848.601 2.04 1.472 1.576 2.072-.465.6-1.622 1.036-1.622 1.036l-8.544 3.107V18.86zM1.807 18.6c-1.9-.545-2.214-1.668-1.352-2.32.801-.586 2.16-1.052 2.16-1.052l5.615-2.013v2.313L4.205 17c-.705.271-.825.632-.239.826.586.195 1.637.15 2.343-.12L8.247 17v2.074c-.12.03-.256.044-.39.073-1.939.331-3.996.196-6.038-.479z",
    chess: "M12 0a3.85 3.85 0 0 0-3.875 3.846A3.84 3.84 0 0 0 9.73 6.969l-2.79 1.85c0 .622.144 1.114.434 1.649H9.83c-.014.245-.014.549-.014.925 0 .025.003.048.006.071-.064 1.353-.507 3.472-3.62 5.842-.816.625-1.423 1.495-1.806 2.533a.33.33 0 0 0-.045.084 8.124 8.124 0 0 0-.39 2.516c0 .1.216 1.561 8.038 1.561s8.038-1.46 8.038-1.561c0-2.227-.824-4.048-2.24-5.133-4.034-3.08-3.586-5.74-3.644-6.838h2.458c.29-.535.434-1.027.434-1.649l-2.79-1.836a3.86 3.86 0 0 0 1.604-3.123A3.873 3.873 0 0 0 13.445.275c-.004-.002-.01.004-.015.004A3.76 3.76 0 0 0 12 0Z",
    tiktok: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
    minecraft: "M2 2h20v20H2zM4.5 7v5h5V7zM14.5 7v5h5V7zM9.5 12v2.5H7v5h2.5V17h5v2.5H17v-5h-2.5V12z",
    star: "M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6-5.9-3.2-5.9 3.2 1.2-6.6-4.8-4.6 6.6-.9z",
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
    check: "M5 12.5l4.5 4.5L19 7.5",
    tv: "M3 7h18v13H3zM8 2.5 12 7l4-4.5",
    gamepad: "M7.5 7h9a5.5 5.5 0 0 1 0 11c-2 0-2.5-2-4.5-2s-2.5 2-4.5 2a5.5 5.5 0 0 1 0-11zM8 10.5v4M6 12.5h4M15 11.5h.01M17.5 13.5h.01",
    film: "M4 4h16v16H4zM8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4M8 12h8",
    list: "M4 6.5l1.5 1.5L8 5M4 16.5l1.5 1.5L8 15M12 7h8M12 17h8",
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
      // The invisible marks keep an Arabic name and its emoji in the right order.
      button.title = username ? `${label}: \u2068${username}\u2069` : label;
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
  // Keeps a card's hover glow under the pointer.
  function followPointer(card) {
    card.addEventListener("pointermove", (event) => {
      const box = card.getBoundingClientRect();
      card.style.setProperty("--x", `${event.clientX - box.left}px`);
      card.style.setProperty("--y", `${event.clientY - box.top}px`);
    });
  }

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
      followPointer(card);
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

  /* ---------- Lists ----------
     One card per list; each opens the same window on its own tab. */
  function renderLists(lists) {
    const dialog = $("checklist");
    const panel = $("checklist-panel");
    const search = $("checklist-search");
    const categories = [
      { name: "Anime", icon: "tv", verb: "watched", items: lists.anime || [] },
      { name: "Games", icon: "gamepad", verb: "finished", items: lists.games || [], groups: [
        // "label" groups show a plain total ("4 playing"), not "0 / 4".
        { name: "Playing", label: "playing", has: (item) => !item.done && item.status !== "completed" },
        { name: "Completed", label: "finished", has: (item) => item.done || item.status === "completed" },
      ] },
      { name: "Movies / Series", icon: "film", verb: "watched", items: lists.movies || [], groups: [
        { name: "Series", one: "series", many: "series", has: (item) => item.type === "series" },
        { name: "Movies", one: "movie", many: "movies", has: (item) => item.type !== "series" },
      ] },
    ];
    const doneIn = ({ items }) => items.filter((item) => item.done).length;
    for (const category of categories) {
      for (const group of category.groups || []) {
        group.verb = category.verb;
        group.items = category.items.filter(group.has);
      }
    }
    const count = (category) => category.label ? `${category.items.length} ${category.label}` : `${doneIn(category)} / ${category.items.length} ${category.verb}`;
    // Ignores case, accents and punctuation, so "fiance" finds "Fianc\u00e9".
    const simplify = (text) => text.normalize("NFD").toLowerCase().replace(/['\u2019\u0300-\u036f]/g, "").replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim();
    let current = categories[0];
    let filter = null; // the one group being shown, or null for all of them

    $("lists").append(...categories.map((category) => {
      const { name, icon: iconName, items, verb } = category;
      const done = doneIn(category);
      const labelled = category.groups?.every((group) => group.label);
      const summary = !items.length ? "0 / 0"
        : labelled ? [...category.groups].reverse().map(count).join(" \u00b7 ")
        : done === items.length ? `${done} ${verb}` : count(category);
      const card = el("button", "card glow flex h-full w-full cursor-pointer flex-col rounded-2xl p-5 text-start",
        el("span", "flex items-center justify-between text-neutral-300", icon(iconName, "icon size-6"), icon("list", "icon text-neutral-500")),
        el("span", "mt-6 font-medium text-white", name),
        el("span", "mt-1 text-sm leading-relaxed text-neutral-400 tabular-nums", summary));
      if (category.groups && !labelled && items.length) {
        const split = [...category.groups].reverse().map((group) => `${doneIn(group)} ${doneIn(group) === 1 ? group.one : group.many}`);
        card.append(el("span", "mt-1 font-mono text-xs text-neutral-400", split.join(" \u00b7 ")));
      }
      card.type = "button";
      card.setAttribute("aria-haspopup", "dialog");
      followPointer(card);
      card.addEventListener("click", () => {
        document.body.classList.add("locked");
        dialog.showModal();
        select(category);
      });
      return el("li", "", card);
    }));

    function showItems() {
      const query = simplify(search.value);
      // Favorites come first; everything else keeps its order from data.js.
      const rowsOf = ({ items }) => [...items]
        .sort((a, b) => Boolean(b.favorite) - Boolean(a.favorite))
        .map((item, index) => ({ ...item, number: index + 1 }))
        .filter((item) => simplify(item.title).includes(query))
        .map(({ title: name, done, favorite, status, number }) => {
          const label = el("span", "min-w-0 flex-1", name);
          label.dir = "auto";
          if (favorite) label.append(icon("star", "star"), el("span", "sr-only", " (favorite)"));
          const mark = el("span", done ? "check done" : "check", ...(done ? [icon("check")] : []));
          return el("li", "flex items-start gap-3 py-2 text-sm leading-relaxed " + (done ? "text-neutral-200" : "text-neutral-400"),
            el("span", "w-7 shrink-0 font-mono text-xs leading-[1.9] text-neutral-500 tabular-nums", String(number)),
            label, mark, el("span", "sr-only", done ? "Done" : status === "playing" ? "Playing" : "Not done yet"));
        });
      const sections = (filter ? [filter] : current.groups || [current]).map((group) => {
        const rows = rowsOf(group);
        if (!rows.length) return null;
        const list = el("ul", "", ...rows);
        if (!current.groups) return list;
        const done = doneIn(group);
        const total = group.items.length;
        return el("section", "", el("h3", "list-heading", `${group.name} `,
          el("span", "", `(${group.label || done === total ? total : `${done} / ${total}`})`)), list);
      }).filter(Boolean);
      $("checklist-items").replaceChildren(...sections);
      $("checklist-empty").hidden = sections.length > 0;
      $("checklist-empty").textContent = current.items.length ? "No matches." : "Nothing here yet.";
      $("checklist-count").textContent = count(filter || current);
      panel.scrollTop = 0;
    }

    function showFilters() {
      const groups = current.items.length && current.groups;
      $("checklist-filters").hidden = !groups;
      $("checklist-filters").replaceChildren(...(groups ? [null, ...groups] : []).map((group) => {
        const pill = el("button", "pill", group ? group.name : "All");
        pill.type = "button";
        pill.setAttribute("aria-pressed", group === filter);
        pill.addEventListener("click", () => {
          filter = group;
          [...$("checklist-filters").children].forEach((other) => other.setAttribute("aria-pressed", other === pill));
          showItems();
        });
        return pill;
      }));
    }

    function select(category) {
      current = category;
      filter = null;
      showFilters();
      search.value = "";
      search.disabled = !category.items.length;
      tabs.forEach((tab, index) => {
        const active = categories[index] === category;
        tab.setAttribute("aria-selected", active);
        tab.tabIndex = active ? 0 : -1;
        if (active) panel.setAttribute("aria-labelledby", tab.id);
      });
      showItems();
    }

    const tabs = categories.map((category, index) => {
      const tab = el("button", "checklist-tab", category.name);
      tab.type = "button";
      tab.id = `checklist-tab-${index}`;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", "checklist-panel");
      tab.addEventListener("click", () => select(category));
      return tab;
    });
    $("checklist-tabs").append(...tabs);
    $("checklist-tabs").addEventListener("keydown", (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      const next = (categories.indexOf(current) + step + tabs.length) % tabs.length;
      select(categories[next]);
      tabs[next].focus();
    });

    $("checklist-close").append(icon("close"));
    $("checklist-close").addEventListener("click", () => dialog.close());
    search.addEventListener("input", showItems);
    dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener("close", () => document.body.classList.remove("locked"));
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

  /* ---------- Sunflower ----------
     One sunflower that grows and opens, drawn on the graphics card (WebGL).
     Every part is a curved surface in 3D: petals, sepals and leaves are the same kind
     of sheet, bent along its length. Each surface is drawn twice, first as a dark solid
     so that near parts hide far ones, then as many thousands of bright grains on top,
     which give it its texture, light and soft edges.
     All sizes are in pixels of the scene, from its middle, with y upwards. */
  const FLOWER_SHADER = `
    precision highp float;
    attribute vec2 spot;  // along (0 to 1) and across (-1 to 1) the sheet
    attribute vec4 place; // angle around the head, layer (0 outside, 1 inside), length, width
    attribute vec4 luck;  // random numbers: shape, color, grain, bend
    attribute float kind; // 0 petal, 1 sepal, 2 leaf, 3 stem, 4 seed, 5 bed of the seeds
    uniform mat3 frame;   // which way the head (or this leaf) faces
    uniform vec3 origin;
    uniform float scale, petals, sepals, swell, grown, time, burn, hurry, foot, stemLong, stemWide, budded, grain, far;
    uniform vec4 view;    // zoom, yaw, pitch, roll
    uniform vec2 middle, look, screen;
    varying vec3 tint;
    varying vec3 detail;  // along, across, random
    varying vec2 glowing; // how bright the edge is, how hot from burning
    varying float what;

    vec3 stemAt(float s) {
      float lean = s * s;
      return vec3(
        stemLong * (0.13 * sin(s * 2.7 + 0.25) + 0.023 - 0.07 * lean) + stemLong * lean * (0.028 * sin(time * 1.15) + 0.012 * sin(time * 2.3 + 1.0)),
        foot + stemLong * s, stemLong * 0.05 * sin(s * 3.1) + stemLong * 0.03 * lean * sin(time * 0.9));
    }

    // A sheet whose slope turns evenly from "from" to "to" along its length.
    vec3 sheet(vec2 at, float flatness, float from, float to, float start, float longs, float wide, float cup) {
      float u = at.x, v = at.y, turn = to - from;
      if (abs(turn) < 0.02) turn = 0.02;
      float angle = from + turn * u;
      float out_ = start + longs * (sin(angle) - sin(from)) / turn, up = longs * (cos(from) - cos(angle)) / turn;
      float lift = cup * v * v * wide;
      out_ -= sin(angle) * lift;
      up += cos(angle) * lift;
      float side = v * wide, curl = clamp(side / max(out_, 0.02), -1.3, 1.3);
      float a = place.x;
      vec3 straight = vec3(cos(a) * out_ - sin(a) * side, sin(a) * out_ + cos(a) * side, up);
      vec3 wrapped = vec3(cos(a + curl) * out_, sin(a + curl) * out_, up);
      return mix(wrapped, straight, flatness);
    }

    float petalOpen() {
      float wait = place.y * 0.5 + luck.x * 0.1, t = clamp(petals * 1.62 - wait, 0.0, 1.0);
      return t * t * (3.0 - 2.0 * t);
    }

    vec3 surface(vec2 at) {
      float u = at.x, v = at.y;
      if (kind < 0.5) {
        float open = petalOpen(), layer = place.y;
        float wide = place.w * (0.42 + 0.58 * smoothstep(0.0, 0.42, u)) * pow(max(0.0, 1.0 - pow(u, 2.7)), 0.72) * mix(0.8, 1.0, open);
        float from = mix(-0.15, mix(0.12, 0.72, layer) + (luck.w - 0.5) * 0.3, open);
        float to = mix(2.95, mix(-0.42, 0.42, layer) + (luck.x - 0.5) * 0.85, open);
        vec3 p = sheet(at, open, from, to, mix(0.05, 0.33 - layer * 0.03, open), mix(0.37, place.z, open) * mix(0.55, 1.0, swell), wide, mix(0.1, 0.55 + 0.5 * luck.w, open));
        // A fold along the middle, fine ribs, a wavy rim and a slight twist.
        float ribs = -0.020 * exp(-v * v * 26.0) + 0.0045 * cos(v * 13.0 + luck.x * 5.0);
        float narrow = wide / place.w, wave = 0.045 * narrow * open * v * abs(v) * sin(u * 8.0 + luck.x * 30.0) * u;
        p.z += (ribs * smoothstep(0.0, 0.3, u) * narrow + wave + (luck.w - 0.5) * 0.13 * v * u * open * narrow + layer * 0.03 * open);
        p.z += 0.012 * u * sin(time * 1.6 + place.x * 3.0) * open;
        return p;
      }
      if (kind < 1.5) {
        float t = clamp(sepals * 1.35 - luck.x * 0.3, 0.0, 1.0), open = t * t * (3.0 - 2.0 * t);
        float wide = place.w * (0.75 + 0.25 * smoothstep(0.0, 0.3, u)) * pow(max(0.0, 1.0 - pow(u, 1.7)), 0.85);
        vec3 p = sheet(at, open, mix(-0.2, 0.1 - 0.35 * luck.x, open), mix(3.0 - place.y * 0.25, -0.3 - luck.w * 0.75, open),
          mix(0.05, 0.15, open), place.z * mix(1.12, 1.25, open) * mix(0.62, 1.0, swell), wide, 0.15);
        p.z -= 0.012 + 0.03 * open + 0.012 * place.y;
        return p;
      }
      if (kind < 2.5) {
        float unfold = grown * grown * (3.0 - 2.0 * grown);
        float blade = smoothstep(0.1, 0.34, u);
        float wide = place.w * (0.07 + blade * pow(max(0.0, 1.0 - pow(max(0.0, (u - 0.1) / 0.9), 1.55)), 0.8)) * mix(0.25, 1.0, unfold);
        wide *= 1.0 + 0.05 * sin(u * 52.0) * blade;
        vec3 p = sheet(at, 1.0, mix(1.35, 0.75, unfold), mix(1.1, -0.75 - luck.w * 0.4, unfold), 0.0, 1.0, wide, mix(1.6, 0.42, unfold));
        p.z += min(1.0, wide / place.w) * (-0.03 * exp(-v * v * 40.0) + 0.012 * sin((u - abs(v) * 0.22) * 46.0) * (1.0 - abs(v)) * blade + 0.05 * v * abs(v) * sin(u * 9.0 + luck.w * 9.0));
        p.z += 0.03 * u * sin(time * 1.3 + luck.w * 9.0);
        return p * grown;
      }
      if (kind < 3.5) {
        float s = u * hurry;
        vec3 a = stemAt(s), along = normalize(stemAt(s + 0.01) - a), across = normalize(cross(along, vec3(0.0, 0.0, 1.0))), front = cross(across, along);
        float round_ = v * 3.14159, wide = stemWide * mix(0.5, 1.0, hurry) * mix(1.25, 0.8, s) * mix(min(1.0, sqrt(max(0.0, (1.0 - u) * hurry * 7.0))), 1.0, budded);
        wide *= 1.0 + 0.07 * sin(round_ * 5.0 + s * 4.0);
        return a + (across * sin(round_) + front * cos(round_)) * wide;
      }
      // The seeds sit on a dome that grows as the flower opens.
      float open = smoothstep(0.15, 1.0, petals), wide = mix(0.05, 0.375, open);
      float ring = kind < 4.5 ? place.y : u, a = place.x;
      if (kind > 4.5) a = v * 3.14159;
      float dome = (0.02 + 0.115 * (1.0 - ring * ring) - 0.05 * exp(-ring * ring * 9.0)) * open + 0.02;
      vec3 p = vec3(cos(a) * ring * wide, sin(a) * ring * wide, dome);
      if (kind < 4.5) {
        float size = place.z * wide, rim = smoothstep(0.62, 0.95, ring);
        vec2 b = spot * size;
        p.xy += vec2(cos(a) * b.x - sin(a) * b.y, sin(a) * b.x + cos(a) * b.y);
        p.z += place.w * size * mix(0.9, 2.3, rim * smoothstep(0.4, 1.0, petals)) * (0.8 + 0.4 * luck.x) ;
        p.xy += normalize(p.xy + 0.0001) * place.w * size * rim * 0.7;
      }
      return p;
    }

    vec3 world(vec3 p) { return kind > 2.5 && kind < 3.5 ? p : origin + frame * p * scale; }

    void main() {
      vec2 at = spot;
      vec3 p, normal;
      what = kind;
      if (kind > 3.5) {
        p = surface(at);
        float ring = kind < 4.5 ? place.y : at.x;
        // Each seed is a small rounded bump: its sides lean away from its middle.
        float ca = cos(place.x), sa = sin(place.x);
        vec3 bump = kind < 4.5 ? vec3(ca * at.x - sa * at.y, sa * at.x + ca * at.y, 0.55) : vec3(0.0, 0.0, 1.0);
        normal = normalize(frame * (bump + vec3(ca, sa, 0.0) * ring * 0.5));
        p = world(p);
      } else {
        p = world(surface(at));
        vec3 alongIt = world(surface(at + vec2(0.012, 0.0))) - p, acrossIt = world(surface(at + vec2(0.0, 0.02))) - p;
        if (at.x > 0.97) alongIt = p - world(surface(at - vec2(0.012, 0.0)));
        normal = normalize(cross(alongIt, acrossIt) + vec3(0.0, 0.0, 0.00001));
      }

      // Light from the upper left in front, a cool rim from behind, and light shining through thin petals.
      vec3 sun = normalize(vec3(-0.5, 0.68, 0.62));
      bool behind = normal.z < 0.0;
      vec3 facing = behind ? -normal : normal;
      float light = clamp(dot(facing, sun) * 0.72 + 0.28, 0.0, 1.0), through = clamp(-dot(facing, sun), 0.0, 1.0);
      float shine = pow(clamp(dot(facing, normalize(sun + vec3(0.0, 0.0, 1.0))), 0.0, 1.0), 22.0);
      float rim = pow(1.0 - abs(facing.z), 3.0);
      float u = at.x, v = at.y, edge = 0.0;
      vec3 color;
      if (kind < 0.5) {
        float open = petalOpen();
        color = mix(vec3(0.78, 0.24, 0.01), vec3(1.0, 0.56, 0.03), smoothstep(0.0, 0.45, u));
        color = mix(color, vec3(1.0, 0.80, 0.16), smoothstep(0.30, 0.95, u + (luck.y - 0.5) * 0.35));
        color = mix(color, vec3(0.80, 0.30, 0.02), 0.5 * (0.5 + 0.5 * cos(v * 16.0 + luck.x * 6.0)) * (1.0 - u * 0.6));
        color = mix(color, vec3(0.72, 0.62, 0.10), 0.45 * (1.0 - open));
        // Shadows: deep near the seeds, and under the layers above.
        float shade = mix(0.20, 1.0, smoothstep(0.05, 0.62, u + place.y * 0.12)) * mix(0.62, 1.08, place.y);
        shade = mix(0.85, shade, open) * mix(0.72, 1.0, abs(v) * 0.5 + 0.5);
        color *= (0.34 + 1.35 * light + 0.5 * through) * shade;
        color += vec3(1.0, 0.85, 0.5) * shine * 0.28 * shade + vec3(0.9, 0.4, 0.08) * rim * 0.22 * shade;
        edge = max(smoothstep(0.80, 1.0, abs(v)) * smoothstep(0.1, 0.4, u), smoothstep(0.90, 1.0, u)) * mix(0.35, 1.0, light) * mix(0.5, 1.0, shade);
      } else if (kind < 1.5) {
        color = mix(vec3(0.09, 0.26, 0.06), vec3(0.36, 0.58, 0.16), u * 0.7 + luck.y * 0.3);
        color = mix(color, vec3(0.55, 0.72, 0.30), exp(-v * v * 50.0) * 0.45);
        color *= (0.16 + 1.05 * light + 0.2 * through) * mix(0.55, 1.0, smoothstep(0.0, 0.35, u));
        color += vec3(0.6, 0.85, 0.5) * (shine * 0.2 + rim * 0.16);
        edge = max(smoothstep(0.78, 1.0, abs(v)), smoothstep(0.9, 1.0, u)) * 0.5 * light;
      } else if (kind < 2.5) {
        float veins = pow(0.5 + 0.5 * sin((u - abs(v) * 0.22) * 46.0), 8.0) * (1.0 - abs(v) * 0.5) + exp(-v * v * 260.0) * 1.2;
        color = mix(vec3(0.04, 0.20, 0.07), vec3(0.18, 0.47, 0.13), 0.35 + u * 0.35 + luck.y * 0.3);
        color = mix(color, vec3(0.46, 0.70, 0.30), clamp(veins, 0.0, 1.0) * 0.45);
        color *= (0.12 + 1.1 * light + 0.35 * through);
        color += vec3(0.55, 0.85, 0.5) * (shine * 0.3 + rim * 0.14);
        edge = smoothstep(0.86, 1.0, abs(v)) * 0.55 * light;
      } else if (kind < 3.5) {
        color = mix(vec3(0.10, 0.36, 0.14), vec3(0.34, 0.64, 0.25), luck.y * 0.6 + 0.3 * u);
        color *= (0.22 + 1.2 * light) * smoothstep(-0.02, 0.10, u * hurry);
        color += vec3(0.5, 0.85, 0.5) * (shine * 0.25 + rim * 0.22) * smoothstep(0.0, 0.1, u * hurry);
        color = mix(color, color * 1.5 + vec3(0.05, 0.08, 0.01), (1.0 - budded) * smoothstep(0.75, 1.0, u));
      } else if (kind < 4.5) {
        float ring = place.y, wake = smoothstep(0.35, 1.0, petals);
        vec3 heart = mix(vec3(0.30, 0.34, 0.07), vec3(0.55, 0.50, 0.12), luck.y), dark = mix(vec3(0.20, 0.075, 0.02), vec3(0.36, 0.15, 0.035), luck.y);
        vec3 flame = mix(vec3(0.92, 0.42, 0.03), vec3(1.0, 0.72, 0.16), luck.y);
        color = mix(mix(heart, dark, smoothstep(0.22, 0.42, ring)), flame, smoothstep(0.60, 0.86, ring + (luck.x - 0.5) * 0.12) * wake);
        float top = clamp(place.w, 0.0, 1.0);
        color *= (0.22 + 1.1 * light) * mix(0.18, 1.0, top);
        // A glow that travels along the spirals.
        float arm = 0.5 + 0.5 * sin(luck.w * 6.28318 - time * 1.1);
        color += vec3(1.0, 0.56, 0.12) * top * top * (0.14 + 1.0 * pow(arm, 5.0)) * wake;
        edge = top * 0.15;
      } else color = vec3(0.07, 0.03, 0.01);

      // Burning: the heat starts at the seeds and runs outwards, then down the stem.
      float reach = kind < 0.5 ? 0.25 + 0.45 * u : kind < 1.5 ? 0.45 + 0.3 * u : kind < 2.5 ? 1.05 - (origin.y - foot) / stemLong * 0.5 : kind < 3.5 ? 1.35 - 0.6 * u : kind < 4.5 ? place.y * 0.25 : 0.35;
      float heat = (burn - reach) / 0.3;
      glowing = vec2(edge, heat);
      tint = color;
      detail = vec3(u, v, luck.z);

      // To the screen.
      vec3 q = p - vec3(look, 0.0);
      float cy = cos(view.y), sy = sin(view.y), cp = cos(view.z), sp = sin(view.z), cr = cos(view.w), sr = sin(view.w);
      q = vec3(q.x * cy + q.z * sy, q.y, q.z * cy - q.x * sy);
      q = vec3(q.x, q.y * cp + q.z * sp, q.z * cp - q.y * sp) * view.x;
      float near = far / max(far * 0.2, far - q.z);
      q.xy = vec2(q.x * cr + q.y * sr, q.y * cr - q.x * sr) * near;
      gl_Position = vec4((q.xy + middle) / (screen * 0.5), -q.z / (far * 2.0) - (grain > 0.0 ? 0.0012 : 0.0), 1.0);
      gl_PointSize = max(1.0, grain * (0.65 + 0.8 * luck.z) * near);
    }`;

  const FLOWER_COLORS = `
    precision highp float;
    varying vec3 tint, detail;
    varying vec2 glowing;
    varying float what;
    uniform float grain;
    float noise(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec3 color = tint;
      float chance = detail.z;
      if (grain > 0.0) {
        vec2 from = gl_PointCoord - 0.5;
        if (dot(from, from) > 0.25) discard;
        color *= 0.68 + 0.62 * chance;                       // every grain has its own brightness
        color += vec3(1.0, 0.83, 0.48) * glowing.x * (what < 0.5 ? 0.5 : 0.0) * (0.5 + 0.8 * chance);
        color += vec3(0.62, 0.86, 0.42) * glowing.x * (what > 0.5 && what < 3.0 ? 0.5 : 0.0);
        color += tint * step(0.985, chance) * 0.7;
      } else {
        chance = noise(floor(detail.xy * vec2(260.0, 80.0)));
        color *= what > 3.5 ? 1.0 : 0.74;
      }
      float heat = glowing.y;
      if (heat > 0.0) {
        if (heat > 0.35 + chance * 1.1) discard;
        vec3 fire = mix(vec3(1.0, 0.66, 0.20), vec3(0.95, 0.26, 0.03), clamp(heat * 0.9, 0.0, 1.0));
        color = mix(color, fire * (0.45 + chance * 0.9), clamp(heat * 1.6, 0.0, 1.0));
      }
      gl_FragColor = vec4(color, 1.0);
    }`;

  function createFlower() {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl", { alpha: true, antialias: true, powerPreference: "high-performance" });
    if (!gl) return null;
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, FLOWER_SHADER], [gl.FRAGMENT_SHADER, FLOWER_COLORS]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    gl.enable(gl.DEPTH_TEST);
    const uniforms = {};
    for (let i = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS); i--;) {
      const { name } = gl.getActiveUniform(program, i);
      uniforms[name] = gl.getUniformLocation(program, name);
    }
    const set = (values) => {
      for (const [name, value] of Object.entries(values)) {
        if (typeof value === "number") gl.uniform1f(uniforms[name], value);
        else if (value.length === 9) gl.uniformMatrix3fv(uniforms[name], false, value);
        else gl[`uniform${value.length}fv`](uniforms[name], value);
      }
    };

    /* The parts. One vertex is 11 numbers: spot, place, luck, kind. */
    const SPIRAL = Math.PI * (3 - Math.sqrt(5)); // the golden angle, which spaces petals and seeds
    const SEEDS = 1100;
    const NUMBERS = 11, random = Math.random;
    const buffers = [];
    const upload = (numbers, mode) => {
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      const list = new Float32Array(numbers), count = list.length / NUMBERS;
      if (mode === gl.POINTS) { // in random order, so that a slow device can draw just the first part
        for (let i = count - 1; i > 0; i--) {
          const other = Math.floor(random() * (i + 1)) * NUMBERS, here = i * NUMBERS;
          for (let n = 0; n < NUMBERS; n++) [list[here + n], list[other + n]] = [list[other + n], list[here + n]];
        }
      }
      gl.bufferData(gl.ARRAY_BUFFER, list, gl.STATIC_DRAW);
      buffers.push(buffer);
      return { buffer, mode, count };
    };
    // A solid sheet of small triangles, and the grains on top of it.
    const sheet = (solid, grains, { place, luck, kind }, rows, columns, count) => {
      const corner = (row, column) => solid.push(row / rows, (column / columns) * 2 - 1, ...place, ...luck, kind);
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          for (const [a, b] of [[0, 0], [1, 0], [0, 1], [0, 1], [1, 0], [1, 1]]) corner(row + a, column + b);
        }
      }
      for (let i = 0; i < count; i++) {
        // A few more along the rim, for a soft bright edge.
        const across = random() < 0.16 ? (random() < 0.5 ? -1 : 1) * (1 - random() * 0.05) : random() * 2 - 1;
        grains.push(random(), across, ...place, luck[0], random(), random(), luck[3], kind);
      }
    };
    const lucky = () => [random(), random(), random(), random()];
    let parts;
    function build(many) { // many: how dense the grains are
      for (const buffer of buffers.splice(0)) gl.deleteBuffer(buffer);
      const headSolid = [], headGrains = [], leafSolid = [], leafGrains = [], stemSolid = [], stemGrains = [];
      const PETALS = 68;
      for (let i = 0; i < PETALS; i++) {
        const layer = i / (PETALS - 1), luck = lucky();
        sheet(headSolid, headGrains, { kind: 0, luck, place: [i * SPIRAL, layer, (0.72 - 0.25 * layer) * (0.9 + 0.2 * random()), (0.118 - 0.03 * layer) * (0.88 + 0.28 * random())] }, 14, 8, Math.round(3200 * many * (1 - 0.45 * layer)));
      }
      for (let i = 0; i < 26; i++) {
        sheet(headSolid, headGrains, { kind: 1, luck: lucky(), place: [i * SPIRAL, i / 25, 0.38 + 0.06 * random(), 0.088 + 0.02 * random()] }, 12, 6, Math.round(1300 * many));
      }
      sheet(headSolid, [], { kind: 5, luck: lucky(), place: [0, 0, 0, 0] }, 8, 28, 0);
      for (let i = 0; i < SEEDS; i++) {
        const ring = Math.sqrt((i + 0.5) / SEEDS), angle = i * SPIRAL, size = (1.02 / Math.sqrt(SEEDS)) * (0.9 + 0.25 * ring);
        const luck = [random(), random(), random(), ((i % 34) / 34 + ring * 0.5) % 1];
        const add = (list, x, y, top) => list.push(x, y, angle, ring, size, top, ...luck, 4);
        const sides = 6;
        for (let side = 0; side < sides; side++) { // a rounded, slightly long bump
          const [a, b] = [side, side + 1].map((n) => (n / sides) * Math.PI * 2);
          const low = (t) => [Math.cos(t) * 1.15, Math.sin(t) * 0.9, 0], mid = (t) => [Math.cos(t) * 0.68, Math.sin(t) * 0.5, 0.75], top = [0, 0, 1];
          for (const corner of [low(a), low(b), mid(a), mid(a), low(b), mid(b), mid(a), mid(b), top]) add(headSolid, ...corner);
        }
        for (let n = 0; n < 7 * many; n++) {
          const t = random() * 6.283, r = Math.sqrt(random());
          luck[2] = random();
          add(headGrains, Math.cos(t) * r, Math.sin(t) * r * 0.75, 1 - r * r * 0.8);
        }
      }
      sheet(leafSolid, leafGrains, { kind: 2, luck: lucky(), place: [0, 0, 0, 0.36] }, 40, 12, Math.round(16000 * many));
      sheet(stemSolid, stemGrains, { kind: 3, luck: lucky(), place: [0, 0, 0, 0] }, 60, 14, Math.round(34000 * many));
      parts = [["stem", stemSolid, stemGrains], ["leaf", leafSolid, leafGrains], ["head", headSolid, headGrains]]
        .map(([name, solid, grains]) => ({ name, solid: upload(solid, gl.TRIANGLES), grains: upload(grains, gl.POINTS) }));
    }

    const ease = (value) => { const t = Math.min(1, Math.max(0, value)); return t * t * (3 - 2 * t); };
    let width = 1, height = 1, density = 0;
    const size = {}; // in pixels of the scene

    // The same curve as stemAt in the shader.
    function stemAt(s, time) {
      const { long } = size, lean = s * s;
      return [
        long * (0.13 * Math.sin(s * 2.7 + 0.25) + 0.023 - 0.07 * lean) + long * lean * (0.028 * Math.sin(time * 1.15) + 0.012 * Math.sin(time * 2.3 + 1)),
        size.foot + long * s, long * 0.05 * Math.sin(s * 3.1) + long * 0.03 * lean * Math.sin(time * 0.9),
      ];
    }

    // Everything that changes over the clock.
    function stage(clock, time) {
      const hurry = 0.03 + 0.97 * ease((clock + 0.25) / 2.75);
      const [x, y, z] = stemAt(hurry, time);
      const bloom = ease((clock - 2.7) / 2.5);
      const tilt = 0.28 + 0.86 * ease((clock - 1.9) / 2.7), turn = -0.22 + 0.06 * Math.sin(time * 0.8); // from looking up to facing us
      const axis = [Math.sin(tilt) * Math.sin(turn), Math.cos(tilt), Math.sin(tilt) * Math.cos(turn)];
      return {
        hurry, bloom, tip: [x, y, z], axis,
        petals: Math.min(1, Math.max(0, (clock - 2.75) / 2.55)), sepals: ease((clock - 2.45) / 1.5),
        swell: ease((clock - 1.5) / 1.9), budded: ease((clock - 1.1) / 0.6),
        scale: size.head * (0.1 + 0.9 * ease((clock - 0.95) / 2.1)) * ease((clock - 0.9) / 0.5),
      };
    }

    // Right, up and out of something that faces along "axis", as the columns of a matrix.
    function facing(axis) {
      const [x, y, z] = axis, flat = Math.hypot(x, z) || 1;
      const right = [z / flat, 0, -x / flat];
      const up = [y * right[2] - z * right[1], z * right[0] - x * right[2], x * right[1] - y * right[0]];
      return [...right, ...up, ...axis];
    }

    // Where the leaves sit on the stem, which way they point and how big they are.
    const LEAVES = [[0.2, 2.75, 0.94], [0.37, 0.35, 1], [0.55, 3.5, 0.8], [0.7, -0.45, 0.62], [0.83, 2.5, 0.4]];

    return {
      canvas, seeds: SEEDS, size, stage,
      resize(across, tall, ratio) {
        width = across;
        height = tall;
        canvas.width = Math.ceil(across * ratio);
        canvas.height = Math.ceil(tall * ratio);
        size.head = Math.min(tall * 0.262, across * 0.345);
        size.foot = -tall * 0.345; // the foot of the stem, below the middle of the scene
        size.long = tall * 0.41;
        size.wide = size.head * 0.04;
        size.ratio = ratio;
        // Enough grains to cover the flower at this size.
        if (!density) build(density = Math.min(across < 700 ? 0.75 : 1.2, Math.max(0.4, (size.head * ratio) / 250)));
      },
      // Where a grain of the open flower is in the scene: angle and distance (0 to 1) from its middle.
      petalAt(now, angle, away) {
        const f = facing(now.axis), a = Math.cos(angle) * away * now.scale, b = Math.sin(angle) * away * now.scale, c = 0.14 * (1 - away) * now.scale;
        return [0, 1, 2].map((i) => now.tip[i] + f[i] * a + f[i + 3] * b + f[i + 6] * c);
      },
      draw({ now, time, burn, detail, zoom, yaw, pitch, roll, middle, look }) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 1);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        const shared = {
          time, burn, petals: now.petals, sepals: now.sepals, swell: now.swell, hurry: now.hurry, budded: now.budded,
          foot: size.foot, stemLong: size.long, stemWide: size.wide, far: Math.max(width, height) * 1.6, view: [zoom, yaw, pitch, roll], middle, look, screen: [width, height],
        };
        set(shared);
        const grain = Math.min(2.6, Math.max(1.4, 1.2 * size.ratio)) * Math.min(1.5, Math.max(0.9, Math.sqrt(zoom / 1.25)));
        for (const { name, solid, grains } of parts) {
          if (name === "head" && now.scale <= 0) continue;
          const copies = name === "leaf" ? LEAVES : [null];
          for (const leaf of copies) {
            if (leaf) {
              const [at, angle, big] = leaf, grown = ease((now.hurry - at - 0.02) / 0.5);
              if (grown <= 0) continue;
              const [x, y, z] = stemAt(at, time), out = [Math.cos(angle), 0, Math.sin(angle) * 0.9 + 0.35], long = Math.hypot(...out), [a, , c] = out.map((n) => n / long);
              set({ frame: [a, 0, c, c, 0, -a, 0, 1, 0], origin: [x, y, z], scale: size.head * 0.95 * big, grown });
            } else set({ frame: facing(now.axis), origin: now.tip, scale: now.scale, grown: 1 });
            for (const [part, grainSize] of [[solid, 0], [grains, grain]]) {
              set({ grain: grainSize });
              gl.bindBuffer(gl.ARRAY_BUFFER, part.buffer);
              let offset = 0;
              for (const [attribute, numbers] of [["spot", 2], ["place", 4], ["luck", 4], ["kind", 1]]) {
                const where = gl.getAttribLocation(program, attribute);
                gl.enableVertexAttribArray(where);
                gl.vertexAttribPointer(where, numbers, gl.FLOAT, false, NUMBERS * 4, offset * 4);
                offset += numbers;
              }
              gl.drawArrays(part.mode, 0, grainSize ? Math.round(part.count * detail) : part.count);
            }
          }
        }
      },
      stop() { gl.getExtension("WEBGL_lose_context")?.loseContext(); },
    };
  }

  /* ---------- Intro ----------
     On click a sunflower sprouts, grows and opens (createFlower above). At full
     bloom it catches fire from the middle and sends up the fireworks, sparks gather
     into the year, then fall away as the title fades in.
     Sparks are drawn onto "ink", a black layer that slowly fades, so everything
     that moves leaves a trail. A small copy of ink, added on top, is their glow.
     Only the canvas moves with the camera: all page text is HTML on top of it, and
     the numbers are read from the running show. */
  const INTRO_YEAR = "2027";
  const INTRO_RIDGE = true; // the faint mountains behind the fireworks; false turns them off

  function createIntro({ onTitle, onDone }) {
    // The show, in seconds from the click.
    const RELEASE = 5.5; // the flower is fully open and catches fire
    const YEAR_AT = RELEASE + 7;
    const YEAR_FORMED = YEAR_AT + 1.5;
    const YEAR_ENDS = YEAR_FORMED + 2.5;
    const TITLE_AT = YEAR_ENDS + 1.5;
    const END = TITLE_AT + 4; // the title takes about 2.7 to settle and shimmer

    const WHITE = "255 252 244", IVORY = "255 240 205", GOLD = "255 196 92", AMBER = "255 146 48";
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
    let detail = 1, sharpness = 1, frameTime = 1 / 60; // both drop on slow devices
    let last = 0, request = 0, stopped = false;

    const random = (low, high) => low + Math.random() * (high - low);
    const pick = (list) => list[Math.floor(Math.random() * list.length)];
    const amount = (count) => Math.round(count * detail * (width < 700 ? 0.75 : 1)); // small screens need fewer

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
      flower?.resize(width, height, ratio);
      if (moved) ridges = [];
      if (moved && letters.length) {
        const spots = sampleYear();
        letters.forEach((letter, i) => Object.assign(letter, spots[i % spots.length]));
      }
    }

    /* ----- The camera ----- */
    const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
    const camera = { depth: 0, speed: 0, zoom: 1, yaw: 0, pitch: 0, roll: 0, panX: 0, panY: 0, side: 0, rise: 0 }; // side, rise: how far beside and above the middle of the scene it looks
    const CLOSEST = 1.22, USUAL = 1.18; // during the fireworks, which launch() fits into it
    const panLimit = () => ({ x: width * 0.025, y: height * 0.012 });

    function wantedZoom() {
      if (clock < 1.5) return 2.3; // close to the sprout
      if (clock < 2.6) return 1.75;
      if (clock < RELEASE - 1.6) return 1.45;
      if (clock < YEAR_FORMED - 0.3) return USUAL + 0.03 * Math.sin((clock - RELEASE) * 1.3);
      if (clock < TITLE_AT) return 1.02 + 0.02 * Math.sin((clock - YEAR_AT) * 1.1);
      return 1.05;
    }

    function stepCamera(dt) {
      // A critically damped spring on the logarithm of the zoom, so pulling back feels even all the way.
      const pull = clock < RELEASE ? 1.9 : 3;
      camera.speed += (pull * pull * (Math.log(wantedZoom()) - camera.depth) - 2 * pull * camera.speed) * dt;
      camera.depth += camera.speed * dt;
      camera.zoom = Math.exp(camera.depth);
      // Follow the tip of the stem up, then settle on the middle of the scene.
      const [tipX, tipY] = flower && clock < RELEASE ? flower.stage(Math.max(0, clock), time).tip : [0, 0];
      const settle = smooth((clock - 2.5) / 2), follow = clock < 0 ? 1 : 1 - Math.exp(-4 * dt);
      camera.side += (tipX * (1 - settle) - camera.side) * follow;
      camera.rise += (Math.max(tipY, -height * 0.345 + (height * 0.43) / camera.zoom) * (1 - settle) - camera.rise) * follow;
      // Calm over the flower, a wide orbit around the fireworks, steadier while the year is read.
      const reading = clock > YEAR_AT - 0.4;
      const open = clamp((clock - RELEASE + 0.6) / 1.2, 0, 1);
      const orbit = reading ? 0.3 : 0.3 + 0.7 * open, ease = 1 - Math.exp(-2.2 * dt);
      const around = Math.max(0, clock) * 0.95, limit = panLimit();
      const turn = Math.sin(around);
      camera.yaw += (turn * (clock > RELEASE + 1 ? 0.1 : 0.34) * orbit - camera.yaw) * ease;
      camera.pitch += (Math.sin(time * 0.43 + 1) * (clock > RELEASE + 1 ? 0.06 : 0.16) * orbit - camera.pitch) * ease;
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
        x, y, z: 0, vx, vy, vz: 0, age: 0, batch: Math.floor(random(0, 3)),
        life: 1, drag: 1.8, gravity: 110, size: 1.3, color: GOLD, late: AMBER, twinkle: 0.5,
        ...options,
      };
      made.turn ??= made.life / 2; // the age at which color gives way to late
      [made.fromX, made.fromY] = sway(made);
      sparks.push(made);
      return made;
    }

    // Sends count sparks out as a ball. They are spaced evenly and leave equally fast,
    // as in a real shell, so the burst stays round.
    function sphere(count, speed, make) {
      const turn = random(0, 6.3);
      for (let i = 0; i < count; i++) {
        const depth = clamp(1 - (2 * (i + random(0, 1))) / count + random(-0.05, 0.05), -1, 1);
        const angle = turn + i * Math.PI * (3 - Math.sqrt(5)) + random(-0.3, 0.3); // even, but not a pattern
        const fast = speed * random(0.96, 1.03) * unit, flat = Math.sqrt(1 - depth * depth) * fast;
        make(Math.cos(angle) * flat, Math.sin(angle) * flat, i);
        sparks[sparks.length - 1].vz = depth * fast; // the spark that make just added
      }
    }

    // Turns "how much of the screen" into a place and a size, so that a burst is as
    // big as possible and still inside the screen wherever the camera is in its orbit.
    function fit(x, y, share) {
      const limit = panLimit(), edge = 4, seen = USUAL;
      const radius = (Math.min(width, height) / 2) * share;
      const size = radius / seen / (330 * unit);
      const reach = (352 * size + 26) * unit; // the furthest spark and its crackle
      const roomX = (width / 2 - edge - limit.x) / CLOSEST - reach;
      const up = (height * EYE - edge - limit.y) / CLOSEST - reach, down = (height * (1 - EYE) - edge - limit.y) / CLOSEST - reach - 40 * unit; // room to sink
      const inside = (offset, low, high) => (low > high ? (low + high) / 2 : clamp(offset, low, high));
      return {
        x: width / 2 + inside(((x - 0.5) * width) / seen, -roomX, roomX),
        y: height * EYE + inside(((y - EYE) * height) / seen, -up, down), size,
      };
    }

    // Sends up one shell, so that it opens at its place exactly on time. The first one is
    // the flower itself. The others rise from the ground, slowing down until they open.
    const CLIMB = 1.15; // seconds
    function launch(number) {
      const [, wide, tall, kind, share, look] = SHELLS[number], isWide = width > height;
      const { x, y, size } = fit(...(isWide ? wide : tall), isWide ? share : Math.min(0.9, share * 1.3));
      if (!number) {
        const head = flowerHead();
        return kind(head.x, head.y, size, look);
      }
      const ground = height * 0.795, rise = ground - y;
      const fromX = x + (width / 2 - x) * 0.22 + random(-0.02, 0.02) * width;
      spark(fromX, ground, (x - fromX) / CLIMB, (-2 * rise) / CLIMB, {
        rocket: () => kind(x, y, size, look), life: 9, drag: 0, gravity: (2 * rise) / CLIMB ** 2 / unit, size: 2.2, color: IVORY, late: IVORY, twinkle: 0,
      });
    }

    // A few sparks of every burst carry a character.
    const riding = (i) => (i % 26 ? {} : { sign: pick(SIGNS) });

    // The round shell: opens fast in one color, all its stars turn to the next color while
    // they hang in the air, and a share of them (crackles, 0 to 1) ends in a tiny white pop.
    // Some shells have a small heart in another color.
    function shell(x, y, size, { color, next, turn = 0.8, crackles, heart }) {
      sphere(amount(400 * Math.sqrt(size)), 800 * size, (vx, vy, i) => {
        const pops = Math.random() < crackles;
        spark(x, y, vx, vy, {
          color, late: next, turn: turn + random(-0.07, 0.07), pops, life: pops ? random(1.45, 2.15) : random(1.75, 2.15),
          size: 2.2, drag: 2.55, gravity: 95, twinkle: 0.12, star: 1, ...riding(i),
        });
      });
      if (heart) {
        sphere(amount(90 * Math.sqrt(size)), 340 * size, (vx, vy) =>
          spark(x, y, vx, vy, { color: heart, late: heart, life: random(1.3, 1.6), size: 2, drag: 2.55, gravity: 95, twinkle: 0.12, star: 1 }));
      }
    }

    // The crackle at the end of a star: a white flash and a few specks that stay close to it.
    // They leave no trail, so they are gone at once.
    function pop({ x, y, z, vz }) {
      const behind = vz < 0;
      spark(x, y, 0, 0, { z, vz: behind ? -0.01 : 0, flash: random(4.5, 7.5) * (behind ? 0.7 : 1), color: WHITE, late: WHITE, life: random(0.1, 0.2), size: 1.6, gravity: 0 });
      for (let i = 0, count = Math.round(7 * detail); i < count; i++) {
        const angle = random(0, 6.3), speed = random(50, 190) * unit;
        spark(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, { z, vz: behind ? -0.01 : 0, speck: true, color: WHITE, late: IVORY, life: random(0.1, 0.3), drag: 6, gravity: 40 });
      }
    }

    function crackle(x, y, count = 26, speed = 170) {
      const color = pick([GOLD, PINK, MAGENTA, VIOLET, CYAN]);
      sphere(amount(count), speed, (vx, vy) =>
        spark(x, y, vx, vy, { color, life: random(0.7, 1.2), size: 1.1, drag: 2.6, twinkle: 0.5 }));
    }

    // The willow: heavy stars with long tails that arch over and hang down. It changes
    // color and crackles too.
    function willow(x, y, size, { color, next, turn = 1, crackles }) {
      sphere(amount(260 * Math.sqrt(size)), 505 * size, (vx, vy, i) => {
        const pops = Math.random() < crackles;
        spark(x, y, vx, vy - 30 * unit, {
          color, late: next, turn: turn + random(-0.1, 0.1), pops, life: pops ? random(1.45, 2.05) : random(1.8, 2.15),
          size: 2.1, drag: 1.6, gravity: 95, twinkle: 0.25, star: 1, ...riding(i),
        });
      });
    }

    const ember = (x, y, options) => spark(x, y, random(-12, 12) * unit, random(0, 30) * unit,
      { color: pick([GOLD, AMBER]), late: EMBER, life: random(0.5, 1.4), size: 0.9, gravity: 70, twinkle: 0.8, ...options });

    // When each shell opens (seconds), where (shares of the screen, on wide and on tall
    // screens), what, how big (share of the shorter side), and its look: the first
    // color, the next one, when it turns (seconds after opening) and how much crackles.
    // A shell only opens near another one once that one is going out.
    const SHELLS = [
      [RELEASE + 0.05, [0.5, 0.36], [0.5, 0.38], shell, 0.6, { color: GOLD, next: PINK, crackles: 0.15 }],
      [RELEASE + 1.6, [0.21, 0.36], [0.4, 0.24], shell, 0.72, { color: MAGENTA, next: GOLD, crackles: 0.5 }],
      [RELEASE + 2.2, [0.79, 0.34], [0.6, 0.6], shell, 0.72, { color: CYAN, next: VIOLET, turn: 0.95, crackles: 0.2 }],
      [RELEASE + 3.3, [0.5, 0.4], [0.5, 0.4], shell, 0.86, { color: VIOLET, next: CYAN, crackles: 0.85, heart: GOLD }],
      [RELEASE + 4, [0.15, 0.28], [0.34, 0.17], shell, 0.54, { color: PINK, next: VIOLET, turn: 0.7, crackles: 0.3 }],
      [RELEASE + 4.25, [0.85, 0.28], [0.66, 0.66], shell, 0.54, { color: CYAN, next: MAGENTA, crackles: 0.55, heart: IVORY }],
      [RELEASE + 5.2, [0.5, 0.34], [0.5, 0.38], willow, 0.82, { color: GOLD, next: MAGENTA, crackles: 1 }],
      [RELEASE + 5.7, [0.15, 0.4], [0.36, 0.69], willow, 0.58, { color: GOLD, next: VIOLET, turn: 0.85, crackles: 0.6 }],
      [RELEASE + 5.7, [0.85, 0.4], [0.64, 0.14], willow, 0.58, { color: GOLD, next: CYAN, turn: 0.85, crackles: 0.6 }],
    ];

    /* ----- The flower -----
       createFlower draws it on its own canvas, seen through the same camera.
       Without WebGL the show starts with the fireworks. */
    const SIGNS = "ABCDEFGHJKLMNPQRSTUVWXYZabdeghkmnqrstwxz0123456789#%&*+=<>/[]{}@$?";
    const signFont = (size) => `500 ${size}px "JetBrains Mono", ui-monospace, monospace`;
    const smooth = (value) => clamp(value, 0, 1) ** 2 * (3 - 2 * clamp(value, 0, 1));
    const flower = createFlower();
    const burning = () => (clock - RELEASE + 0.25) * 1.7; // passes 2 when all of it has burned away
    const inBloom = () => flower && clock >= 0 && burning() < 2;

    // From the flower's 3D space to the scene that the sparks fly in.
    const toScene = ([x, y, z]) => ({ x: width / 2 + x, y: height * EYE - y, z });
    const flowerHead = () => (flower ? toScene(flower.stage(Math.min(clock, RELEASE), time).tip) : { x: width / 2, y: height * 0.37, z: 0 });

    // A petal turns into a spark that shoots away from the middle of the flower.
    function burst() {
      const now = flower.stage(RELEASE, time), turn = random(0, Math.PI * 2);
      const { x, y, z } = toScene(flower.petalAt(now, turn, random(0.1, 1)));
      const head = toScene(now.tip), angle = Math.atan2(y - head.y, x - head.x) + random(-0.25, 0.25);
      const goX = Math.cos(angle), goY = Math.sin(angle), drag = 2.2;
      // No faster than the distance to the edge of the screen allows.
      const roomX = (width / 2 - panLimit().x) / CLOSEST - Math.abs(x - width / 2) * 1.02 - 12;
      const roomY = goY < 0 ? y - height * EYE * (1 - 1 / CLOSEST) - height * 0.03 : height * EYE + (height * (1 - EYE)) / CLOSEST - y - height * 0.09;
      const most = Math.min(760 * unit, (Math.max(0, roomX) / Math.abs(goX)) * drag, (Math.max(0, roomY) / Math.abs(goY)) * drag * 0.9);
      const speed = most * Math.sqrt(random(0.1, 1)), color = pick([IVORY, GOLD, GOLD, AMBER]);
      spark(x, y, goX * speed, goY * speed - 30 * unit, {
        z: z * 0.5, sign: Math.random() < 0.12 ? pick(SIGNS) : "", color, late: pick([GOLD, AMBER]), life: random(0.8, 1.7), size: random(1, 1.6), drag, gravity: 60, twinkle: 0.2,
      });
    }

    function stepFlower(dt) {
      if (!inBloom()) return;
      const heat = burning();
      if (heat > 0.25 && heat < 1.15) for (let n = 560 * detail * dt; n > Math.random(); n--) burst();
      // Golden pollen rises while the petals open. Some of it is characters.
      const { petals } = flower.stage(clock, time);
      if (petals > 0.25 && heat < 0.2) {
        for (let n = 34 * petals * detail * dt; n > Math.random(); n--) {
          const { x, y, z } = toScene(flower.petalAt(flower.stage(clock, time), random(0, Math.PI * 2), random(0.1, 1.05)));
          spark(x, y, random(-26, 26) * unit, random(-46, -8) * unit, {
            z, sign: Math.random() < 0.3 ? pick(SIGNS) : "", color: pick([IVORY, GOLD]), late: GOLD, life: random(0.9, 2), size: 0.9, drag: 0.5, gravity: -14, twinkle: 0.7,
          });
        }
      }
    }

    // Faint mountains under the fireworks, in two rows. They stay below everything else.
    let ridges = [];
    function buildRidges() {
      ridges = [[0.77, 0.1, "17 18 27"], [0.86, 0.06, "9 10 15"]].map(([base, tall, color]) => {
        const shape = new Path2D(), steps = Math.ceil(width / 7), phase = random(0, 50);
        shape.moveTo(-20, height);
        for (let i = -3; i <= steps + 3; i++) {
          const at = (i / steps) * Math.max(3, width / height * 4.2) + phase;
          let peak = 0;
          for (let n = 0, size = 1, often = 1; n < 5; n++, size *= 0.48, often *= 2.13) peak += size * (1 - 2 * Math.abs(((at * often + n * 0.37) % 1) - 0.5));
          shape.lineTo(i * 7, height * (base + tall * (1 - peak)));
        }
        shape.lineTo(width + 20, height);
        const tint = context.createLinearGradient(0, height * (base - tall), 0, height * (base + 0.12));
        tint.addColorStop(0, `rgb(${color})`);
        tint.addColorStop(1, "#000");
        return { shape, tint };
      });
    }

    function drawRidges() {
      const light = smooth((clock - RELEASE - 0.8) / 1.3) * (1 - smooth((clock - YEAR_AT + 1.3) / 1.2));
      if (!INTRO_RIDGE || light <= 0) return;
      if (!ridges.length) buildRidges();
      context.globalAlpha = light;
      for (const { shape, tint } of ridges) {
        context.fillStyle = tint;
        context.fill(shape);
      }
      context.globalAlpha = 1;
    }

    // Bright tips, so that every burst is made of stars: a pale tint of its own color.
    const pale = (color) => color.split(" ").map((part) => Math.round(+part * 0.5 + 127)).join(" ");
    function drawStars() {
      const size = 2.5 * Math.max(0.75, unit), groups = new Map(), flashes = new Path2D(), specks = new Path2D(), faint = new Path2D();
      for (const p of sparks) {
        if (!p.flash && !p.speck && (!p.star || p.age < 0.25)) continue;
        const left = 1 - p.age / p.life, [x, y] = sway(p);
        if (p.flash) {
          flashes.moveTo(x, y);
          flashes.arc(x, y, (p.flash / 2) * Math.max(0.75, unit) * (0.5 + left / 2), 0, 6.3);
          continue;
        }
        if (p.speck) {
          const tail = Math.min(p.age, 0.035), path = p.vz < 0 ? faint : specks;
          path.moveTo(x - p.vx * tail, y - p.vy * tail);
          path.lineTo(x, y);
          continue;
        }
        const alpha = Math.min(1, left * (p.pops ? 6 : 2.6), p.age * 1.3) * (p.vz < 0 ? 0.5 : 1) * (left < 0.6 && Math.random() < p.twinkle ? 0.25 : 0.9);
        const look = `${p.age < p.turn ? pale(p.color) : p.age < p.turn + 0.1 ? pale(p.late) : p.late}|${Math.ceil(alpha * 6) / 6}`;
        let path = groups.get(look);
        if (!path) groups.set(look, path = new Path2D());
        path.rect(x - size / 2, y - size / 2, size, size);
      }
      for (const [look, path] of groups) {
        const [color, alpha] = look.split("|");
        context.globalAlpha = alpha;
        context.fillStyle = `rgb(${color})`;
        context.fill(path);
      }
      context.globalAlpha = 1;
      context.fillStyle = `rgb(${WHITE})`;
      context.fill(flashes);
      context.strokeStyle = `rgb(${WHITE})`;
      context.lineWidth = 1.3 * Math.max(0.75, unit);
      context.stroke(specks);
      context.globalAlpha = 0.5;
      context.stroke(faint);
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
        context.fillStyle = `rgb(${p.age < p.turn ? p.color : p.late})`;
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
          for (let n = 110 * dt * detail; n > Math.random(); n--) {
            spark(p.x, p.y, random(-9, 9) * unit, random(10, 70) * unit, { color: GOLD, late: EMBER, life: random(0.25, 0.7), size: 1.1, gravity: 60, twinkle: 0.5 });
          }
          if (p.vy > -25 * unit) {
            p.rocket(p.x, p.y);
            continue;
          }
        } else if (p.age > p.life) {
          if (p.pops) pop(p);
          continue;
        }
        if (p.y < height * (1 + MARGIN) + 20) alive.push(p);
      }
      sparks = alive.concat(sparks);
      stepFlower(dt);
      stepLetters(dt);
      stepCamera(dt);
    }

    /* ----- Drawing ----- */
    function draw(dt) {
      // Fade the trails. The small subtraction clears what rounding would leave behind.
      ink.globalAlpha = 1;
      ink.globalCompositeOperation = "source-over";
      ink.fillStyle = `rgb(0 0 0 / ${1 - Math.exp(-(clock < RELEASE + 1 ? 1.5 : clock < RELEASE + 5.2 ? 2.3 : 1.5) * dt)})`; // short tails keep the shells clear, long ones suit the willows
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

      // Trails that look the same are drawn together, which is many times faster.
      ink.globalCompositeOperation = "screen";
      const groups = new Map();
      for (const p of sparks) {
        if (p.flash || p.speck) continue;
        const left = 1 - p.age / p.life;
        let alpha = Math.min(1, left * (p.star ? 2.6 : 1.7)) * (p.star && p.vz < 0 ? 0.55 : 1) * Math.min(1, (p.rocket ? 1 : 0.16) + p.age * 1.9); // dimmer while packed together, so colors stay
        if (left < 0.7 && Math.random() < p.twinkle) alpha *= Math.random() < 0.25 ? 1.6 : 0.3;
        const [x, y] = sway(p);
        const look = `${p.age < p.turn ? p.color : p.late}|${Math.ceil(Math.min(1, alpha) * 8) / 8}|${Math.round(p.size * 3) / 3}|${p.batch}`;
        let path = groups.get(look);
        if (!path) groups.set(look, path = new Path2D());
        path.moveTo(p.fromX, p.fromY);
        path.lineTo(x + 0.01, y);
        p.fromX = x;
        p.fromY = y;
      }
      for (const [look, path] of groups) {
        const [color, alpha, size] = look.split("|");
        ink.globalAlpha = alpha;
        ink.strokeStyle = `rgb(${color})`;
        ink.lineWidth = size * Math.max(0.75, unit);
        ink.stroke(path);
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
      if (inBloom()) {
        const { zoom, yaw, pitch, roll, panX, panY, side, rise } = camera;
        flower.draw({
          now: flower.stage(Math.min(clock, RELEASE), time), time, burn: Math.max(0, burning()), detail, zoom, yaw, pitch, roll,
          middle: [panX, height * (0.5 - EYE) - panY], look: [side, rise],
        });
        context.drawImage(flower.canvas, 0, 0, width, height);
        // Fade to black above the text at the bottom, so that it stays readable.
        const shade = context.createLinearGradient(0, height - 150, 0, height - 96);
        shade.addColorStop(0, "rgb(0 0 0 / 0)");
        shade.addColorStop(1, "rgb(0 0 0 / 1)");
        context.fillStyle = shade;
        context.fillRect(0, height - 150, width, 150);
      }
      drawRidges();
      context.save();
      // Zoom, sway and roll around the middle of the scene, then drift.
      context.translate(width / 2 + camera.panX - camera.side * camera.zoom, height * EYE + camera.panY + camera.rise * camera.zoom);
      context.rotate(camera.roll);
      context.scale(camera.zoom * Math.cos(camera.yaw), camera.zoom * Math.cos(camera.pitch));
      context.translate(-width / 2, -height * EYE);
      context.globalCompositeOperation = "lighter";
      context.globalAlpha = 1;
      glow.drawImage(ink.canvas, ...inkArea());
      context.drawImage(ink.canvas, ...inkArea());
      context.globalAlpha = 0.55;
      context.drawImage(glow.canvas, ...inkArea());
      drawStars();
      drawRiders();
      context.restore();
    }

    /* ----- Live numbers ----- */
    const counters = [...document.querySelectorAll("#overlay [data-count]")];
    function showCounts() {
      const whole = (number) => number.toLocaleString("en-US");
      const values = {
        state: clock < 0 ? "ready" : clock < 1.5 ? "sprouting" : clock < 2.8 ? "budding" : clock < 4.9 ? "blooming" : clock < RELEASE + 0.2 ? "in bloom"
          : clock < YEAR_AT ? "fireworks" : clock < YEAR_FORMED ? "forming" : clock < TITLE_AT ? INTRO_YEAR : "welcome",
        sunflowers: `${flower && clock >= 0 ? 1 : 0}/1`,
        seeds: whole(inBloom() && burning() < 0.7 && clock > 0.95 ? flower.seeds : 0), // the ones being drawn
        particles: whole(sparks.length),
        letters: whole(sparks.filter((p) => p.sign).length + letters.filter((letter) => letter.sign && letter.wait <= 0).length), // characters in the scene
        clock: `${Math.max(0, clock).toFixed(2).padStart(5, "0")}s`,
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
    document.fonts.load("800 100px Inter", INTRO_YEAR).catch(() => {});
    document.fonts.load(signFont(12)).catch(() => {});
    resize();
    run();

    return {
      start() {
        clock = flower ? 0 : RELEASE - 0.3;
        const around = (x, y, count) => () => crackle(width * x, height * y, count, 210);
        cues = [
          ...SHELLS.map(([at], number) => [number ? at - CLIMB : at, () => launch(number)]).sort(([a], [b]) => a - b),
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
        flower?.stop();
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
  const { profile, overlay, socials, projects, notes, lists, music } = SITE_DATA;
  renderProfile(profile);
  renderSocials(socials);
  renderProjects(projects);
  renderNotes(notes);
  renderLists(lists || {});
  const player = createPlayer(music);
  trackPlayerEdge();
  setupOverlay(overlay, player.play, () => {
    startBackground();
    startTypewriter(profile.bio);
  });
})();
