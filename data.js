/* =====================================================================
   D7oM: everything you edit lives in this file.

   Rules of thumb
   - Keep text inside "quotes" and keep the comma after each line.
   - To add an item, copy a whole { ... } block and change the text.
   - To remove an item, delete its whole { ... } block.
   ===================================================================== */

const SITE_DATA = {
  /* ---------- Profile ---------- */
  profile: {
    name: "D7oM",
    avatar: "./assets/avatar.jpg",
    status: "Jeddah, SA",
    // The typewriter cycles through these lines.
    bio: [
      "Glad you made it here.",
      "If I ever wronged you, forgive me.",
      "Leave the rest to time.",
    ],
  },

  /* ---------- Click-to-enter screen ---------- */
  overlay: {
    title: "D7oM",
    hint: "Click to enter",
  },

  /* ---------- Socials: clicking one copies "username" ----------
     icon: discord | minecraft | chess | steam | playstation          */
  socials: [
    { label: "Discord", icon: "discord", username: "D", url: "https://discord.com/users/870436423927472169" },
    { label: "Chess.com", icon: "chess", username: "5tq", url: "https://www.chess.com/member/5tq" },
    { label: "Steam", icon: "steam", username: "D7oM", url: "https://steamcommunity.com/id/wb0_/" },
    { label: "PlayStation", icon: "playstation", username: "D7oM" },
  ],

  /* ---------- Links & projects ----------
     icon: server | cube | path | globe | code | link
     url:  full address, opens in a new tab ("https://...")
     copy: text to copy instead, e.g. a Minecraft IP ("play.example.com")
     Leave both empty and the card shows a "soon" label.
     Arabic titles switch the whole card to right-to-left automatically. */
  projects: [
    {
      title: "SHRF",
      description: "My Server 🤍",
      icon: "server",
      url: "https://discord.gg/shrf",
      copy: "",
    },
    {
      title: "SHRF Minecraft Server",
      description: "My Minecraft server.",
      icon: "cube",
      url: "",
      copy: "",
    },
  ],

  /* ---------- Notes / journal ----------
     date: "YYYY-MM-DD". Newest is shown first.
     body: one "quoted" string per paragraph.                         */
  notes: [
    {
      title: "Notes",
      date: "2026-12-29",
      body: [
        "I love u all",
        "Each quoted line in the body becomes its own paragraph.",
      ],
    },
    {
      title: "2027",
      date: "2026-12-28",
      body: [ `
— graduate.
— pick the right path.
— ship what I start.
— guard my prayers.
— leave 2026 in 2026.`,
      ],
    },
  ],

  /* ---------- Music ----------
     Put the .mp3 in  assets/music/   and write its exact file name in "file".
     Put cover art in assets/covers/  and write its file name in "cover",
     or leave cover empty for the default icon.                        */
  music: {
    volume: 0.5, // starting volume, from 0 to 1
    tracks: [
      { title: "Where'd All The Time Go", artist: "-Dr. Dog", file: "Where'd All The Time Go - Dr. Dog.mp3", cover: "cover.jpg" },
      { title: "Track 2", artist: "D7oM", file: "track-2.mp3", cover: "" },
    ],
  },
};
