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
    avatar: "./assets/avatar-shades.gif",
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
     icon: discord | minecraft | chess | steam | tiktok | playstation */
  socials: [
    { label: "Discord", icon: "discord", username: "D", url: "https://discord.com/users/870436423927472169" },
    { label: "Chess.com", icon: "chess", username: "5tq", url: "https://www.chess.com/member/5tq" },
    { label: "Steam", icon: "steam", username: "D7oM", url: "https://steamcommunity.com/id/wb0_/" },
    { label: "TikTok", icon: "tiktok", username: "شريفً 🏅", url: "https://www.tiktok.com/@MS4wLjABAAAADPv2xYbS-q7ZDgYONiv2SoNC07OIfN6ASVhbHp01U-q3uxD-jE4hA57nI1kqWMyc" },
  ],

  /* ---------- Links & projects ----------
     icon: server | cube | path | globe | code | link | mail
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
      title: "Minecraft Server",
      description: "My Minecraft server.",
      icon: "cube",
      url: "",
      copy: "",
    },
    {
      title: "كرتون تمر",
      description: "اترك لي رسالة هنا.",
      icon: "mail",
      url: "https://karton.tamr-ramadan.workers.dev/h/4yun9dt",
      copy: "",
    },
  ],

  /* ---------- Notes / journal ----------
     date: "YYYY-MM-DD". Newest is shown first.
     body: one "quoted" string per paragraph.                         */
 notes: [
      {
        title: "2027",
        date: "2027-01-01",
        body: [
          "يا رب، اجعل سنة ٢٠٢٧ سنة خير وفرح، وثبّتني على دينك، وارزقني التقوى.",
          "— يا رب، ارزقني رزقًا طيبًا مباركًا، واكتب لي فيه الخير.",
          "— يا رب، أعنّي على برّ والديّ، واجعلني سببًا في فرحهم ورضاهم.",
          "— يا رب، وفّقني في دراستي، ويسّر لي التخصص الذي أتمناه، واكتب لي الخير فيه.",
          "— يا رب، طهّر قلبي من الحقد والفتنة، واغفر لي إن أخطات في حق أحد، وأعنّي على الاعتذار.",
          "— يا رب، احفظ أهلي وأحبابي، وأبعد عنا الشر، وارزقنا صحبة طيبة.",
        ],
      },
    ],
  /* ---------- Lists ----------
     Each item is one line:  { title: "Name", done: false },
     Change false to true once it's finished. The counters update themselves.
     Under games, also give each item a status: "playing" or "completed".
     When you finish one, change it to  status: "completed", done: true
     Under movies, also give each item a type: "movie" or "series".
     Add  favorite: true  to any item to show a small star and move it to the
     top of its section.                                                      */
  lists: {
    anime: [
      { title: "Watari-kun's ***** is about to collapse", done: true },
      { title: "A Sign of Affection", done: true },
      { title: "Violet Evergarden", done: true },
      { title: "Love, Chunibyo & Other Delusions", done: true },
      { title: "Betrothed to My Sister's Ex", done: true },
      { title: "A Couple of Cuckoos", done: true },
      { title: "The Fragrant Flower Blooms with Dignity", done: true },
      { title: "Dan Da Dan", done: true },
      { title: "Call of the Night", done: true },
      { title: "Dealing with Mikadono Sisters Is a Breeze", done: true },
      { title: "Too Many Losing Heroines!", done: true },
      { title: "Masamune-kun's Revenge", done: true },
      { title: "Senpai is an Otokonoko", done: true },
      { title: "The Too-Perfect Saint: Tossed Aside by My Fiancé and Sold to Another Kingdom", done: true },
      { title: "Can a Boy-Girl Friendship Survive?", done: true },
      { title: "Hokkaido Gals Are Super Adorable!", done: true },
      { title: "The Shiunji Family Children", done: true },
      { title: "The Gorilla God's Go-To Girl", done: true },
      { title: "An Archdemon's Dilemma: How to Love Your Elf Bride", done: true },
      { title: "Orange", done: true },
      { title: "Tying the Knot with an Amagami Sister", done: true },
      { title: "Anyway, I'm Falling in Love with You", done: true },
      { title: "Medaka Kuroiwa Is Impervious to My Charms", done: true },
      { title: "Kono Oto Tomare!: Sounds of Life", done: true },
      { title: "How to Raise a Boring Girlfriend", done: true },
      { title: "Sound! Euphonium", done: true },
      { title: "Love Is Indivisible by Twins", done: true },
      { title: "The Girl I Like Forgot Her Glasses", done: true },
      { title: "Real Girl", done: true },
      { title: "Domestic Girlfriend", done: true },
      { title: "Engage Kiss", done: true },
      { title: "Pseudo Harem", done: true },
      { title: "Don't Toy with Me, Miss Nagatoro", done: true },
      { title: "I Want to Eat Your Pancreas", done: true },
      { title: "A Whisker Away", done: true },
      { title: "Weathering with You", done: true },
      { title: "A Silent Voice", done: true },
      { title: "Your Name", done: true },
      { title: "Ao Haru Ride", done: true },
      { title: "The Quintessential Quintuplets", done: true },
      { title: "My Teen Romantic Comedy SNAFU", done: true },
      { title: "Monthly Girls' Nozaki-kun", done: true },
      { title: "The Ice Guy and His Cool Female Colleague", done: true },
      { title: "Honey Lemon Soda", done: true },
      { title: "Nisekoi", done: true },
      { title: "Clannad", done: true },
      { title: "Tonikawa: Over the Moon for You", done: true },
      { title: "Insomniacs After School", done: true },
      { title: "Toradora!", done: true },
      { title: "Blue Box", done: true },
      { title: "Maid Sama!", done: true },
      { title: "The Dangers in My Heart", done: true },
      { title: "Plastic Memories", done: true },
      { title: "Fruits Basket", done: true },
      { title: "Romantic Killer", done: true },
      { title: "Alya Sometimes Hides Her Feelings in Russian", done: true },
      { title: "I Got Married to the Girl I Hate Most in My Class", done: true },
      { title: "My Dress-Up Darling", done: true },
      { title: "Yona of the Dawn", done: true },
      { title: "More than a Married Couple, but Not Lovers", done: true },
      { title: "Kaguya-sama: Love Is War", done: true },
      { title: "The Angel Next Door Spoils Me Rotten", done: true },
      { title: "Days with My Stepsister", done: true },
      { title: "Tomo-chan Is a Girl!", done: true },
      { title: "Rascal Does Not Dream of Bunny Girl Senpai", done: true },
      { title: "Rent-a-Girlfriend", done: true },
      { title: "Horimiya", done: true },
      { title: "Darling in the Franxx", done: true },
      { title: "Wotakoi: Love Is Hard for Otaku", done: true },
      { title: "Yakuza Fiancé", done: true },
      { title: "The Experienced You and the Inexperienced Me", done: true },
      { title: "Kimi ni Todoke", done: true },
      { title: "My Love Story with Yamada-kun at Lv999", done: true },
      { title: "Your Lie in April", done: true },
      { title: "My Happy Marriage", done: true },
      { title: "The Tunnel to Summer, the Exit of Goodbyes", done: true },
      { title: "Shikimori's Not Just a Cutie", done: true },
      { title: "You Are Ms. Servant", done: true },
      { title: "365 Days to the Wedding", done: true },
      { title: "Uzaki-chan Wants to Hang Out!", done: true },
      { title: "Girlfriend, Girlfriend", done: true },
      { title: "A Condition Called Love", done: true },
      { title: "ReLIFE", done: true },
      { title: "My Stepmom's Daughter Is My Ex", done: true },
      { title: "My Tiny Senpai", done: true },
      { title: "My Awkward Senpai", done: true },
      { title: "Tamon's B-Side", done: true },
      { title: "Hana-Kimi", done: true },
      { title: "You Can't Be in a Rom-Com with Your Childhood Friends", done: true },
      { title: "In the Clear Moonlit Dusk", done: true },
      { title: "You and I Are Polar Opposites", done: true },
      { title: "Pardon the Intrusion, I'm Home", done: true },
      { title: "Smoking Behind the Supermarket with You", done: true },
      { title: "Gals Can't Be Kind to Otaku", done: true },
      { title: "I Made Friends with the Second Prettiest Girl in My Class", done: true },
      { title: "I Want to End This Love Game", done: true },
      { title: "Gamers!", done: true },
      { title: "The Ramparts of Ice", done: true },
      { title: "Love Unseen Beneath the Clear Night Sky", done: true },
      { title: "Oh Boy, Was I Wrong About Her", done: true },
      { title: "Hello, I Am a Witch, and My Crush Wants Me to Make a Love Potion!", done: true },
      { title: "Kaiju Girl Caramelise", done: true },
    ],
    games: [
      // Completed
      { title: "The Last of Us Part I", status: "completed", done: true, favorite: true },
      { title: "God of War", status: "completed", done: true },

      // Playing
      { title: "God of War Ragnarök", status: "playing", done: false },
      { title: "Ghost of Tsushima", status: "playing", done: false },
      { title: "Detroit: Become Human", status: "playing", done: false },
      { title: "Elden Ring", status: "playing", done: false },
    ],
    movies: [
      // Series
      { title: "The Blacklist", done: true, type: "series", favorite: true },
      { title: "Prison Break", done: true, type: "series" },
      { title: "Breaking Bad", done: true, type: "series" },
      { title: "Chernobyl", done: true, type: "series" },
      { title: "Banshee", done: true, type: "series" },

      // Movies
      { title: "Harry Potter and the Sorcerer's Stone", done: true, type: "movie" },
      { title: "Harry Potter and the Chamber of Secrets", done: true, type: "movie" },
      { title: "Harry Potter and the Prisoner of Azkaban", done: true, type: "movie" },
      { title: "Harry Potter and the Goblet of Fire", done: true, type: "movie" },
      { title: "Harry Potter and the Order of the Phoenix", done: true, type: "movie" },
      { title: "Harry Potter and the Half-Blood Prince", done: true, type: "movie" },
      { title: "Harry Potter and the Deathly Hallows – Part 1", done: true, type: "movie" },
      { title: "Harry Potter and the Deathly Hallows – Part 2", done: true, type: "movie" },
      { title: "10 Things I Hate About You", done: true, type: "movie" },
      { title: "Hacksaw Ridge", done: true, type: "movie" },
      { title: "Obsession", done: true, type: "movie" },
      { title: "Voicemails for Isabelle", done: true, type: "movie" },
      { title: "Me Before You", done: true, type: "movie" },
      { title: "Anyone But You", done: true, type: "movie" },
      { title: "(500) Days of Summer", done: true, type: "movie", favorite: true },
      { title: "Good Will Hunting", done: true, type: "movie" },
      { title: "The Green Mile", done: true, type: "movie" },
      { title: "12 Angry Men", done: true, type: "movie" },
      { title: "Fast X", done: true, type: "movie" },
      { title: "The Fast and the Furious: Tokyo Drift", done: true, type: "movie" },
    ],
  },

  /* ---------- Music ----------
     Put the .mp3 in  assets/music/   and write its exact file name in "file".
     Put cover art in assets/covers/  and write its file name in "cover",
     or leave cover empty for the default icon.                        */
  music: {
    volume: 0.5, // starting volume, from 0 to 1
    tracks: [
      { title: "Where'd All The Time Go", artist: "-Dr. Dog", file: "Where'd All The Time Go - Dr. Dog.mp3", cover: "cover.jpg" },
      { title: "ضناني الشوق", artist: "- محمد عبده", file: "ضناني الشوق.mp3", cover: "cover2.jpg" },
    ],
  },
};
