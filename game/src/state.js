// The game's state, and nothing else: what the player carries, what they
// have done, and which lanterns burn. The rules in scenes.js read and change it.
import { LANTERNS_NEEDED } from './config.js';

export function createState() {
  return {
    scene: 'clearing',
    inventory: ['flint', 'jar'],
    selected: null,
    won: false,
    flags: {
      honeyTaken: false,
      honeyGiven: false,
      brambleMet: false,
      glowcapGiven: false,
      moonpetalTaken: false,
      firefliesCaught: false,
      glowcapTaken: false,
      lantern1: false,
      lantern2Petal: false,
      lantern2: false,
      lantern3: false,
    },
  };
}

export function litCount(state) {
  return (state.flags.lantern1 ? 1 : 0) + (state.flags.lantern2 ? 1 : 0) + (state.flags.lantern3 ? 1 : 0);
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function addItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((item) => item !== id);
  if (state.selected === id) state.selected = null;
}

export function replaceItem(state, oldId, newId) {
  removeItem(state, oldId);
  addItem(state, newId);
}

export function allLanternsLit(state) {
  return litCount(state) >= LANTERNS_NEEDED;
}
