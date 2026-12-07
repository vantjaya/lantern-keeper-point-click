# The Lantern Keeper of the Quiet Forest

An original point and click adventure for the make.fun bounty
"Make the best point and click game" (`best-point-and-click-game-20261206-2000`).

## The game

Wren, a young lantern keeper, must light three cold lanterns to wake Bramble,
the sleepy forest spirit, and bring the glow back to the Quiet Forest. Each
lantern needs its own right thing — a spark is not enough everywhere:

- **Lantern 1 (Forest Clearing):** strike the flint on it.
- **Lantern 2 (Moonlit Pond):** it is damp from the mist — lay a moonpetal in
  it first, then strike the flint.
- **Lantern 3 (The Hollow Tree):** it has no wick — light it with a jar of
  fireflies.

Bramble remembers what you do: give him the honeycomb from the old oak and he
wakes enough to tell you the lanterns' secrets — and he remembers the glowcap
too. The game has 3 scenes, a win state, restart, mouse and keyboard play
(Tab moves, Enter uses, 1–9 picks an item, Esc puts an item away, R restarts),
hover cursors, immediate feedback, and small Web Audio chimes (no audio files).

All art is drawn as inline SVG in the game's own code — no external images,
fonts, or network requests. All names, story, and art are original.

## How to play

```sh
node serve.ts
# open http://localhost:8080 in a desktop browser
```

Click a glowing hotspot. Select an item in the satchel, then click a hotspot
to use it on it. Walk between scenes with the path arrows at the edges.

Win path: Old Oak → take the Honeycomb → give it to Bramble → use the Flint
on Lantern 1 → Path to the Pond → Reeds → take the Moonpetal → Moonpetal on
Lantern 2 → Flint on Lantern 2 → Jar on the Fireflies → Path to the Hollow →
Firefly Jar on Lantern 3 → the forest wakes.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to the output directory and writes `dossier.json` with `buildDossier` from
`vendor/makefun-game.ts` (the kit's copy, unchanged).

## Layout

```
game/
  index.html        page shell: scene, dialogue, inventory
  style.css         look and layout
  src/
    config.js       tuning numbers and palette
    data.js         items, scenes, hotspots, dialogue lines
    state.js        inventory, flags, lantern count, win check
    dialog.js       typewriter dialogue, one line at a time
    inventory.js    the satchel strip and item selection
    render.js       painted SVG scenes, characters, lanterns, hotspots
    scenes.js       the rules: what each click does
    input.js        mouse and keyboard input
    sound.js        tiny Web Audio chimes, no audio files
    shots.js        screenshot scenes (?shot=start|play|hollow|end)
    main.js         boot and wiring
main.ts             hand-in program
serve.ts            local static server for game/
vendor/
  makefun-game.ts   kit library, unchanged
screenshots/       3–4 real renders of the game (first by name is the cover)
```

## License

MIT — see LICENSE.
