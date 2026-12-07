// The story content: items, scenes, hotspots and every line of dialogue.
// No logic lives here — scenes.js decides what a click does, dialog.js speaks it.
export const ITEMS = {
  flint: {
    name: 'Flint',
    blurb: 'A grey flint stone. It throws sparks when struck.',
    icon: '<svg viewBox="0 0 32 32"><path d="M6 22 L14 8 L24 12 L20 24 Z" fill="#9aa3ad" stroke="#5c6670" stroke-width="1.5"/><path d="M12 12 L18 18" stroke="#e8edf2" stroke-width="1.5"/></svg>',
  },
  jar: {
    name: 'Empty Jar',
    blurb: 'A glass jar with a loose lid. Good for catching light.',
    icon: '<svg viewBox="0 0 32 32"><rect x="9" y="7" width="14" height="20" rx="3" fill="#bfe3ea" opacity="0.85" stroke="#5c7a82" stroke-width="1.5"/><rect x="11" y="4" width="10" height="4" rx="1.5" fill="#8d97a3"/></svg>',
  },
  fireflyJar: {
    name: 'Firefly Jar',
    blurb: 'A jar full of sleepy fireflies, glowing soft gold.',
    icon: '<svg viewBox="0 0 32 32"><rect x="9" y="7" width="14" height="20" rx="3" fill="#bfe3ea" opacity="0.85" stroke="#5c7a82" stroke-width="1.5"/><rect x="11" y="4" width="10" height="4" rx="1.5" fill="#8d97a3"/><circle cx="14" cy="16" r="2.4" fill="#ffe98a"/><circle cx="19" cy="20" r="2" fill="#ffd34d"/><circle cx="17" cy="12" r="1.6" fill="#fff3b0"/></svg>',
  },
  honey: {
    name: 'Honeycomb',
    blurb: 'A dripping honeycomb from the old oak. Sweet and warm.',
    icon: '<svg viewBox="0 0 32 32"><path d="M16 5 L25 11 L25 21 L16 27 L7 21 L7 11 Z" fill="#e8a33d" stroke="#9c6a1d" stroke-width="1.5"/><path d="M16 5 L16 27 M7 11 L25 21 M25 11 L7 21" stroke="#c98a2e" stroke-width="1"/><circle cx="20" cy="24" r="2" fill="#f7c65c"/></svg>',
  },
  moonpetal: {
    name: 'Moonpetal',
    blurb: 'A pale petal that glows like moonlight. It never gets wet.',
    icon: '<svg viewBox="0 0 32 32"><path d="M16 4 C20 10 20 16 16 22 C12 16 12 10 16 4 Z" fill="#eef4ff" stroke="#9fb6d8" stroke-width="1.2"/><path d="M8 14 C13 14 16 18 16 23 C11 22 8 19 8 14 Z" fill="#dfe9fb"/><path d="M24 14 C19 14 16 18 16 23 C21 22 24 19 24 14 Z" fill="#dfe9fb"/><circle cx="16" cy="24" r="2" fill="#ffe98a"/></svg>',
  },
  glowcap: {
    name: 'Glowcap',
    blurb: 'A small blue mushroom that hums softly in the dark.',
    icon: '<svg viewBox="0 0 32 32"><path d="M7 16 C7 8 25 8 25 16 C25 18 7 18 7 16 Z" fill="#7aa7e8" stroke="#4a6ea8" stroke-width="1.5"/><rect x="14" y="16" width="4" height="10" rx="2" fill="#f3ead2"/><circle cx="13" cy="12" r="1.6" fill="#fff"/><circle cx="20" cy="13" r="1.3" fill="#fff"/></svg>',
  },
};

// Scenes in walk order. Each hotspot has an id, a label, and a hit area
// (cx, cy, rx, ry) in the 1280x560 scene space.
export const SCENES = {
  clearing: {
    name: 'Forest Clearing',
    hint: 'The old oak, Bramble, and the first lantern. The pond path leads right.',
    hotspots: [
      { id: 'oak', label: 'Old Oak', cx: 210, cy: 250, rx: 130, ry: 170 },
      { id: 'bramble', label: 'Bramble', cx: 640, cy: 400, rx: 110, ry: 90 },
      { id: 'lantern1', label: 'Lantern Post', cx: 1010, cy: 300, rx: 70, ry: 130 },
    ],
    exits: [{ id: 'toPond', label: 'Path to the Pond', to: 'pond', cx: 1190, cy: 500, rx: 104, ry: 46 }],
  },
  pond: {
    name: 'Moonlit Pond',
    hint: 'Reeds, fireflies, and the second lantern. The hollow path leads right.',
    hotspots: [
      { id: 'reeds', label: 'Reeds', cx: 220, cy: 420, rx: 110, ry: 90 },
      { id: 'fireflies', label: 'Fireflies', cx: 620, cy: 210, rx: 130, ry: 80 },
      { id: 'lantern2', label: 'Lantern Post', cx: 1010, cy: 300, rx: 70, ry: 130 },
    ],
    exits: [
      { id: 'toHollow', label: 'Path to the Hollow', to: 'hollow', cx: 1190, cy: 500, rx: 104, ry: 46 },
      { id: 'toClearing', label: 'Back to the Clearing', to: 'clearing', cx: 90, cy: 500, rx: 104, ry: 46 },
    ],
  },
  hollow: {
    name: 'The Hollow Tree',
    hint: 'A hollow tree, mushrooms, and the third lantern. The clearing path leads left.',
    hotspots: [
      { id: 'door', label: 'Hollow Door', cx: 300, cy: 320, rx: 110, ry: 150 },
      { id: 'mushroom', label: 'Mushroom', cx: 640, cy: 470, rx: 90, ry: 50 },
      { id: 'lantern3', label: 'Lantern Post', cx: 1010, cy: 300, rx: 70, ry: 130 },
    ],
    exits: [{ id: 'toClearing2', label: 'Back to the Clearing', to: 'clearing', cx: 90, cy: 500, rx: 104, ry: 46 }],
  },
};

export const LINES = {
  intro: [
    ['Wren', 'Night is falling on the Quiet Forest, and the lanterns are cold. If I light all three, Bramble the forest spirit will wake — and the forest will glow again.'],
    ['Wren', 'First, I should look around. The old oak might be hiding something.'],
  ],
  oakFirst: ['Wren', 'There — in the hollow of the old oak. A honeycomb, still warm from the bees. Bramble loves honey.'],
  oakAgain: ['Wren', 'The oak hollow is empty now. Just soft moss and the smell of rain.'],
  brambleSleep: ['Bramble', 'Zzz... so tired... the forest is so dark... zzz...'],
  brambleHoney: ['Bramble', 'Honey? For me? Oh, Wren — you remembered. I remember you now, little keeper. You always bring the sweet things.'],
  brambleHint: ['Bramble', 'Listen: the pond lantern is damp. A moonpetal will keep its flame dry. And the hollow lantern? Fireflies love it. They will light it for you, if you ask nicely.'],
  brambleLit: ['Bramble', 'The lanterns... I can feel them warming. One more, Wren. Just one more.'],
  brambleGlowcap: ['Bramble', 'A glowcap! You found my favourite. You are a kind keeper, Wren. I will not forget this.'],
  brambleAgain: ['Wren', 'Bramble is dozing, but he smiles when he sees me. He remembers the honey.'],
  lantern1Lit: ['Wren', 'Sparks catch! The first lantern burns warm and gold. One down, two to go.'],
  lantern1Again: ['Wren', 'The first lantern burns steady. Its light reaches the oak now.'],
  lantern1NoFlint: ['Wren', 'This lantern needs a spark. I should select the flint from my satchel first, then click the lantern.'],
  reedsFirst: ['Wren', 'Between the reeds — a moonpetal, glowing pale like the moon. It never gets wet. Perfect for a damp lantern.'],
  reedsAgain: ['Wren', 'Only reeds and ripples now. The moonpetal is safe in my satchel.'],
  firefliesEmpty: ['Wren', 'The fireflies dance just out of reach. If I had something to catch them in... my jar, perhaps?'],
  firefliesCaught: ['Wren', 'Got them! The fireflies settle in the jar, glowing soft gold. They look quite pleased with themselves.'],
  firefliesAgain: ['Wren', 'The jar glows warm. The fireflies are ready when I am.'],
  lantern2Damp: ['Wren', 'This lantern is damp from the pond mist. A spark alone will drown. The moonpetal should dry it first.'],
  lantern2Petal: ['Wren', 'The moonpetal settles into the lantern and glows. Now it is dry enough for a spark.'],
  lantern2Lit: ['Wren', 'It catches! The second lantern burns, pale and bright. Two down, one to go.'],
  lantern2Again: ['Wren', 'The second lantern burns pale and bright over the pond.'],
  lantern2NoFlint: ['Wren', 'The lantern is dry now. It only needs a spark — the flint, then the lantern.'],
  doorLocked: ['Wren', 'The hollow door is shut tight, and something inside is snoring. Best not to wake whatever lives in there.'],
  doorAgain: ['Wren', 'Still shut. Whatever lives in the hollow is a very sound sleeper.'],
  mushroomFirst: ['Wren', 'A glowcap! It hums softly, like a lullaby. Bramble loves these — I will keep it for him.'],
  mushroomAgain: ['Wren', 'The mushroom ring glows faintly. No more glowcaps here.'],
  lantern3Jar: ['Wren', 'The fireflies spill out of the jar and swirl around the lantern — and it lights itself, gold and warm! The third lantern burns!'],
  lantern3NoJar: ['Wren', 'This lantern has no wick at all — only a glass bell. Something glowing needs to live inside it. Fireflies, maybe?'],
  lantern3Again: ['Wren', 'The third lantern burns with firefly gold. All three are lit.'],
  wrongItem: ['Wren', 'That does not belong here. Let me think about what this really needs.'],
  needItem: ['Wren', 'Nothing happens. I think I am missing something for this.'],
  win: ['Bramble', 'Wren... I am awake! The forest is glowing again, and it is all because of you. Thank you, little keeper.'],
};
