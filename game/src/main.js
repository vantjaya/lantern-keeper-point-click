// Boot and wiring: the state, the renderer, dialogue, inventory and input,
// and the one place that knows how they talk to each other.
//
// ?shot=start|play|hollow|end stages a screenshot scene instead of starting
// the game, paints it and sets window.__shotReady.
import { LANTERNS_NEEDED } from './config.js';
import { SCENES } from './data.js';
import { createState, litCount } from './state.js';
import { createDialog } from './dialog.js';
import { createInventory } from './inventory.js';
import { createRenderer } from './render.js';
import { createScenes } from './scenes.js';
import { createInput } from './input.js';
import { createSound } from './sound.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const svg = document.getElementById('scene');
const sceneNameEl = document.getElementById('sceneName');
const hintEl = document.getElementById('hint');
const lanternCountEl = document.getElementById('lanternCount');
const statusEl = document.getElementById('status');
const dialogBox = document.getElementById('dialog');
const speakerEl = document.getElementById('speaker');
const dialogTextEl = document.getElementById('dialogText');
const dialogNextEl = document.getElementById('dialogNext');
const inventoryEl = document.getElementById('inventory');
const selectedHintEl = document.getElementById('selectedHint');
const soundBtn = document.getElementById('soundBtn');
const restartBtn = document.getElementById('restartBtn');

const sound = createSound();
let state = createState();
const renderer = createRenderer(svg);
const dialog = createDialog(speakerEl, dialogTextEl, dialogNextEl, null);
const inventory = createInventory(inventoryEl, selectedHintEl, (id) => selectItem(id));

function announce(message) {
  statusEl.textContent = message;
}

function showWin() {
  const overlay = document.createElement('div');
  overlay.id = 'winOverlay';
  overlay.innerHTML = `<h2>The forest wakes!</h2>
    <p>All three lanterns burn, and Bramble stretches, blinking in the warm light.
    Fireflies rise, the pond shimmers, and the Quiet Forest glows again — because of you.</p>
    <button type="button" id="playAgainBtn">Play again</button>`;
  document.getElementById('sceneWrap').appendChild(overlay);
  document.getElementById('playAgainBtn').addEventListener('click', restart);
  announce('You win! All three lanterns are lit and the forest wakes.');
}

function renderAll() {
  renderer.draw(state);
  sceneNameEl.textContent = SCENES[state.scene].name;
  hintEl.textContent = SCENES[state.scene].hint;
  lanternCountEl.textContent = `Lanterns lit: ${litCount(state)} of ${LANTERNS_NEEDED}`;
  inventory.render(state);
  const old = document.getElementById('winOverlay');
  if (old && !state.won) old.remove();
}

const scenes = createScenes(state, dialog, sound, showWin, renderAll);

function selectItem(id) {
  state.selected = state.selected === id ? null : id;
  renderAll();
}

function restart() {
  const keepSound = sound.isEnabled();
  state = createState();
  if (!keepSound) sound.toggle();
  const fresh = createScenes(state, dialog, sound, showWin, renderAll);
  scenes.activate = fresh.activate;
  scenes.goTo = fresh.goTo;
  scenes.checkWin = fresh.checkWin;
  const old = document.getElementById('winOverlay');
  if (old) old.remove();
  dialog.say([
    ['Wren', 'Night is falling on the Quiet Forest, and the lanterns are cold. If I light all three, Bramble the forest spirit will wake — and the forest will glow again.'],
    ['Wren', 'First, I should look around. The old oak might be hiding something.'],
  ]);
  renderAll();
  announce('A new game begins in the Forest Clearing.');
}

svg.addEventListener('click', (event) => {
  const hotspot = event.target.closest('[data-hotspot]');
  if (hotspot) {
    scenes.activate(hotspot.dataset.hotspot);
    return;
  }
  const exit = event.target.closest('[data-exit]');
  if (exit) scenes.goTo(exit.dataset.exit);
});

svg.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  const hotspot = event.target.closest('[data-hotspot]');
  if (hotspot) {
    event.preventDefault();
    scenes.activate(hotspot.dataset.hotspot);
    return;
  }
  const exit = event.target.closest('[data-exit]');
  if (exit) {
    event.preventDefault();
    scenes.goTo(exit.dataset.exit);
  }
});

dialogBox.addEventListener('click', () => dialog.advance());
soundBtn.addEventListener('click', () => {
  soundBtn.textContent = sound.toggle() ? 'Sound: on' : 'Sound: off';
});
restartBtn.addEventListener('click', restart);

createInput({
  escape() {
    if (state.selected) {
      state.selected = null;
      renderAll();
    }
  },
  pickNumber(index) {
    const id = state.inventory[index];
    if (id) selectItem(id);
  },
  restart,
  toggleSound() {
    soundBtn.textContent = sound.toggle() ? 'Sound: on' : 'Sound: off';
  },
  activateFocused(el) {
    if (el.dataset.hotspot) scenes.activate(el.dataset.hotspot);
    else if (el.dataset.exit) scenes.goTo(el.dataset.exit);
  },
  dialogAdvance() { dialog.advance(); },
});

if (shot) {
  stageShot(shot, state, dialog, renderAll);
} else {
  dialog.say([
    ['Wren', 'Night is falling on the Quiet Forest, and the lanterns are cold. If I light all three, Bramble the forest spirit will wake — and the forest will glow again.'],
    ['Wren', 'First, I should look around. The old oak might be hiding something.'],
  ]);
  renderAll();
}
