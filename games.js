// =====================================================================
//  MONSTER PIZZA — the arcade list
//  Add a game = add one block to `games`. The hallway grows by one wall.
//  Remove a game = delete its block. Order here = order on the wall.
// =====================================================================

window.MONSTER_PIZZA = {

  // Leave this out and games open inside the site on github.io, in a new tab elsewhere.
  // openInPage: true,

  // Your hand-drawn wall tiles. They're laid side by side behind the whole hallway,
  // picked at random. Higher weight = shows up more often. Two "special" walls
  // never land next to each other. Any width works; all should be the same height.
  // Leave the list empty to use the built-in doodle walls.
  walls: [
    { src: "walls/wall-plain.jpg",   weight: 6 },   // the everyday wall
    { src: "walls/wall-peeling.jpg", weight: 1 },
    { src: "walls/wall-frames.jpg",  weight: 1 },
  ],

  // One straight-on floor tile that repeats under everything, and how far down
  // (in % of the wall height) your floor starts in the wall art.
  floor: "walls/floor.jpg",
  floorTop: 84,

  // Optional art for the two ends of the hallway (same height as a wall,
  // 60/100 as wide — e.g. 540x900). Leave blank for the built-in doodles.
  leftCap: "",   // the exit door back outside

  // Where the exit door goes. Paste the Sylli Town itch.io link here.
  // Leave it empty and the door goes back out to the Monster Pizza street.
  exitUrl: "https://stephen-petronis.itch.io/syllitown",
  exitLabel: "SYLLI TOWN",

  // The "feed the monster" quarter machine at the end of the hallway.
  // Paste your tip/donation link in url (Ko-fi, Buy Me a Coffee, PayPal.me, Venmo, Cash App, GoFundMe...).
  // Leave url empty and the machine says COMING SOON.
  tip: {
    url: "",
    label: "FEED ME",
    thanks: "THANK YOU!",
  },

  // The gift shop window at the end of the hallway. The first 3 items show up in the window.
  // For each item: a picture, a price, and the link to buy it (Etsy, Shopify, Printful, etc.).
  // soon: true shows it as COMING SOON and doesn't link anywhere.
  shop: {
    storeUrl: "",            // link to the whole store, shown at the top of the shop
    items: [
      { name: "Monster Pizza Tee",        image: "art/logo.webp",                      price: "", url: "", soon: true },
      { name: "Monster Hockey Poster",    image: "games/monster-ice/cabinet.webp",     price: "", url: "", soon: true },
      { name: "Hoofbeat Hills Sticker",   image: "games/hoofbeat-hills/cabinet.webp",  price: "", url: "", soon: true },
      { name: "Whack-A-Ghost Poster",     image: "games/whack-a-ghost/cabinet.webp",   price: "", url: "", soon: true },
      { name: "Nothing But Net Sticker",  image: "games/nothin-but-net/cabinet.webp",  price: "", url: "", soon: true },
      { name: "Worst Commute Mug",        image: "games/worst-commute/cabinet.webp",   price: "", url: "", soon: true },
      { name: "Shuck Shack Sticker",      image: "games/shuck-shack/cabinet.webp",     price: "", url: "", soon: true },
    ],
  },
  rightCap: "",  // the "more games coming" end

  // Any game can have  soon: true  to wear a COMING SOON sash while still being playable.
  games: [
    {
      id: "monster-ice",
      title: "Monster Hockey: Ice Scream!",
      blurb: "3-on-3 monster hockey. Bites, frenzies, finishers, one big fight a game, and a Zomboni break between periods. Play a friend online with a room code, or 2-player on one iPad.",
      url: "games/monster-ice/index.html",            // lives inside this repo
      cabinet: "games/monster-ice/cabinet.webp",
      screen: "games/monster-ice/screen.gif",
      screenBox: [19.04, 25.26, 61.91, 29.56],
      color: "#3a9ae8",
    },
    {
      id: "monster-general",
      title: "Monster General",
      blurb: "Run the hospital where monsters and humans get better together. Build rooms, hire staff, cure Fuzz Loss and Too Many Teeth, and shoo the dust bunnies.",
      url: "games/monster-general/index.html",        // lives inside this repo
      screen: "games/monster-general/screen.gif",     // no drawn cabinet yet: uses the built-in one
      color: "#0f9d8a",
    },
    {
      id: "zomboni",
      title: "Zomboni",
      blurb: "Drive the zombie Zamboni! Clean up after monster hockey: 8 nights, snow goblins, ghosts, and lights out at midnight.",
      url: "games/zomboni/index.html",                // lives inside this repo
      cabinet: "games/zomboni/cabinet.webp",
      screen: "games/zomboni/screen.gif",
      screenBox: [16.9, 25, 66.9, 22.8],
      color: "#5ac43a",
    },
    {
      id: "whack-a-ghost",
      title: "Whack-A-Ghost",
      blurb: "Pop the ghosts, spare the kitties, grab the hearts. Boss every 3 rounds.",
      url: "games/whack-a-ghost/index.html",          // lives inside this repo
      cabinet: "games/whack-a-ghost/cabinet.webp",
      screen: "games/whack-a-ghost/screen.gif",       // plays on the drawn glass
      screenBox: [24.5, 25.6, 51, 20],
      color: "#7a5a40",
    },
    {
      id: "worst-commute",                 // short name, used for links like monsterpizza/#worst-commute
      title: "The Worst Commute",
      blurb: "Get Jason from Borough Hall to the office in one piece.",
      url: "https://stephen-petronis.github.io/worst-commute/",
      cabinet: "games/worst-commute/cabinet.webp",  // drawn cabinet, cut out on transparent
      screen: "games/worst-commute/screen.gif",     // gameplay GIF that plays on the drawn glass
      screenBox: [17.5, 24.4, 65, 23],              // left, top, width, height of the glass, in % of the cabinet art
      color: "#2f7fd0",                              // cabinet paint
    },
    {
      id: "nothin-but-net",
      title: "Nothing But Net",
      blurb: "Off the bleachers, off the rafters. 8 courts, 8 snacks, 1 legend.",
      url: "https://stephen-petronis.github.io/NothinButNet/",
      cabinet: "games/nothin-but-net/cabinet.webp",
      screen: "games/nothin-but-net/screen.gif",
      screenBox: [23.5, 25.2, 53, 21],
      color: "#7b4bc4",
    },
    {
      id: "hoofbeat-hills",
      title: "Hoofbeat Hills",
      blurb: "Race horses through 19 wild worlds, befriend the bosses with a dance party, and hit STAR TURBO.",
      url: "https://stephen-petronis.github.io/hoofbeat-hills/",
      // A full drawn cabinet replaces the built-in one. Cut out on a transparent background.
      cabinet: "games/hoofbeat-hills/cabinet.webp",
      screen: "games/hoofbeat-hills/screen.gif",
      screenBox: [22, 24.6, 56, 22],
      color: "#e2608f",
    },
    {
      id: "cpm",
      title: "Chris the Project Manager",
      blurb: "Survive the commute, the office brawl and the pudding run.",
      url: "https://stephen-petronis.github.io/CPM/",
      cabinet: "games/cpm/cabinet.webp",
      screen: "games/cpm/screen.gif",
      screenBox: [22, 24, 56, 22.5],
      color: "#3c9a4e",
    },
    {
      id: "shuck-shack",
      title: "Shuck Shack",
      blurb: "Trace the shell, pop the top, fill the order. Watch your fingers.",
      url: "https://stephen-petronis.github.io/shuck-shack/",
      cabinet: "games/shuck-shack/cabinet.webp",
      screen: "games/shuck-shack/screen.gif",
      screenBox: [22.6, 25.2, 54.7, 21],
      color: "#d9862b",
    },
    {
      id: "super-sullivan",
      title: "Super Sullivan",
      blurb: "Blow out the candles, pop the cake goblins, backflip the dirt bike, and win the big game.",
      url: "https://stephen-petronis.github.io/super-sullivan/",
      cabinet: "games/super-sullivan/cabinet.webp",
      screen: "games/super-sullivan/screen.gif",
      screenBox: [20.3, 25.9, 59.4, 25.5],
      color: "#1d4fd8",
    },
    {
      id: "fairy-garden",
      title: "Fairy Garden",
      blurb: "Fly out for seeds, grow a magic garden, brew potions and make bug friends.",
      url: "games/fairy-garden/index.html",           // lives inside this repo
      screen: "games/fairy-garden/screen.gif",        // no drawn cabinet yet: uses the built-in one
      color: "#ff6fae",
    },
    {
      id: "witchity-witch",
      title: "Witchity Witch",
      blurb: "Witch School! Trace letters to zap monsters, brew math potions, fly the Dark Forest and fix the spellbook.",
      url: "https://stephen-petronis.github.io/witchity-witch/",
      screen: "games/witchity-witch/screen.gif",      // no drawn cabinet yet: uses the built-in one
      color: "#7a3fd1",
    },
    {
      id: "jasper-chow",
      title: "Jasper Chow",
      blurb: "Scooter home through Carroll Gardens without losing your teeth, then blow out the birthday candles. Endless ride all the way to the woods.",
      url: "games/jasper-chow/index.html",           // lives inside this repo
      screen: "games/jasper-chow/screen.gif",         // no drawn cabinet yet: uses the built-in one
      color: "#ff6b9a",
    },
    {
      id: "lone-blade",
      title: "Lone Blade",
      blurb: "Draw a line and the lone samurai cuts through robot ninjas, archer bots and oni. War mode zooms out to hundreds of enemies. Plus Unicorn Realm: rainbows vs goblins.",
      url: "games/lone-blade/index.html",             // lives inside this repo
      screen: "games/lone-blade/screen.gif",          // no drawn cabinet yet: uses the built-in one
      color: "#d64933",
    },
    {
      id: "stand-clear",
      title: "Stand Clear of the Closing Doors",
      blurb: "Strike the right pose and squeeze onto the train before the doors shut. Bonus chalk murals every 3 trains.",
      url: "games/stand-clear/index.html",           // lives inside this repo
      screen: "games/stand-clear/screen.gif",         // no drawn cabinet yet: uses the built-in one
      color: "#ee352e",
    },
    {
      id: "ships-come-in",
      title: "Your Ship's Come In, Buddy",
      blurb: "Federation provisioner school. Peel, chop, flip and plate your way to 3 stars, and learn to really cook.",
      url: "games/ships-come-in/index.html",          // lives inside this repo
      screen: "games/ships-come-in/screen.gif",       // no drawn cabinet yet: uses the built-in one
      color: "#e2552f",
    },
    {
      id: "neo-nyc",
      title: "NEO NYC (17+)",
      blurb: "Grown-ups only. Top-down neon biker gang war: RED vs BLUE vs the Military. Find the pill, become S.T.Eve. Controller + 2-player.",
      url: "games/neo-nyc/index.html",                // lives inside this repo (age gate inside)
      screen: "games/neo-nyc/screen.gif",             // no drawn cabinet yet: uses the built-in one
      color: "#ff3ad4",
    },
    {
      id: "en-garde",
      title: "En Garde!",
      blurb: "Punch-Out, but fencing. Read the glint, parry, duck, then thrust while they're dizzy. Beat Baron Brie, Madame Flamingo, Count Kebab and Lord Ironpants.",
      url: "games/en-garde/index.html",               // lives inside this repo
      screen: "games/en-garde/screen.gif",            // no drawn cabinet yet: uses the built-in one
      color: "#e8a920",
      soon: true,                                     // COMING SOON sash on the cabinet, still fully playable
    },
    {
      id: "bram-and-pip",
      title: "Bram and Pip",
      blurb: "Two players, one iPad. Big Bram is the ladder, the weight, the sword and the shield. Little Pip climbs, squeezes and pulls the levers. 61 levels: into Lord Grumble's castle, then a long way back out. Works with two controllers.",
      url: "games/bram-and-pip/index.html",           // lives inside this repo
      screen: "games/bram-and-pip/screen.gif",        // no drawn cabinet yet: uses the built-in one
      color: "#1f8493",
      soon: true,                                     // COMING SOON sash on the cabinet, still fully playable
    },
    {
      id: "pepperoni-pictures",
      title: "Pepperoni Pictures",
      blurb: "Make your own cartoons! The characters boss you around and you run the show. Three episodes: a big escape, a haunted mansion, and an upside down prank day. Starring Princess Pip and Bram.",
      url: "games/pepperoni-pictures/index.html",     // lives inside this repo
      screen: "games/pepperoni-pictures/screen.gif",  // no drawn cabinet yet: uses the built-in one
      color: "#e3371e",
      soon: true,                                     // COMING SOON sash on the cabinet, still fully playable
    },
  ],
};
