// The rules: what happens when the player clicks a hotspot, with or without
// a selected item. Puzzles come from the story, not from trying everything on
// everything: each lantern needs its own right thing, and Bramble remembers
// what the player did for him.
import { LINES, SCENES } from './data.js';
import { addItem, allLanternsLit, hasItem, litCount, removeItem, replaceItem } from './state.js';

export function createScenes(state, dialog, sound, onWin, onChange) {
  const f = state.flags;

  function refresh() {
    onChange();
  }

  function checkWin() {
    if (allLanternsLit(state) && !state.won) {
      state.won = true;
      sound.win();
      dialog.sayOne(...LINES.win);
      setTimeout(() => onWin(), 2600);
    }
  }

  function useItemOn(hotspotId) {
    const item = state.selected;
    if (!item) return false;
    if (hotspotId === 'lantern1' && item === 'flint') {
      f.lantern1 = true;
      sound.light();
      dialog.sayOne(...LINES.lantern1Lit);
      state.selected = null;
      refresh();
      checkWin();
      return true;
    }
    if (hotspotId === 'lantern2' && item === 'moonpetal' && !f.lantern2Petal) {
      f.lantern2Petal = true;
      removeItem(state, 'moonpetal');
      sound.light();
      dialog.sayOne(...LINES.lantern2Petal);
      refresh();
      return true;
    }
    if (hotspotId === 'lantern2' && item === 'flint' && f.lantern2Petal && !f.lantern2) {
      f.lantern2 = true;
      sound.light();
      dialog.sayOne(...LINES.lantern2Lit);
      state.selected = null;
      refresh();
      checkWin();
      return true;
    }
    if (hotspotId === 'lantern2' && item === 'flint' && !f.lantern2Petal) {
      dialog.sayOne(...LINES.lantern2Damp);
      return true;
    }
    if (hotspotId === 'lantern3' && item === 'fireflyJar') {
      f.lantern3 = true;
      replaceItem(state, 'fireflyJar', 'jar');
      sound.light();
      dialog.sayOne(...LINES.lantern3Jar);
      refresh();
      checkWin();
      return true;
    }
    if (hotspotId === 'bramble' && item === 'honey' && !f.honeyGiven) {
      f.honeyGiven = true;
      f.brambleMet = true;
      removeItem(state, 'honey');
      sound.happy();
      dialog.say([LINES.brambleHoney, LINES.brambleHint]);
      refresh();
      return true;
    }
    if (hotspotId === 'bramble' && item === 'glowcap' && !f.glowcapGiven) {
      f.glowcapGiven = true;
      removeItem(state, 'glowcap');
      sound.happy();
      dialog.sayOne(...LINES.brambleGlowcap);
      refresh();
      return true;
    }
    if (hotspotId === 'fireflies' && item === 'jar') {
      f.firefliesCaught = true;
      replaceItem(state, 'jar', 'fireflyJar');
      sound.happy();
      dialog.sayOne(...LINES.firefliesCaught);
      refresh();
      return true;
    }
    dialog.sayOne(...LINES.wrongItem);
    return true;
  }

  function activate(hotspotId) {
    if (state.selected) {
      useItemOn(hotspotId);
      return;
    }
    switch (hotspotId) {
      case 'oak':
        if (!f.honeyTaken) {
          f.honeyTaken = true;
          addItem(state, 'honey');
          sound.pickup();
          dialog.sayOne(...LINES.oakFirst);
        } else {
          dialog.sayOne(...LINES.oakAgain);
        }
        break;
      case 'bramble':
        if (f.honeyGiven && litCount(state) >= 2) dialog.sayOne(...LINES.brambleLit);
        else if (f.honeyGiven) dialog.sayOne(...LINES.brambleAgain);
        else dialog.sayOne(...LINES.brambleSleep);
        break;
      case 'lantern1':
        if (f.lantern1) dialog.sayOne(...LINES.lantern1Again);
        else dialog.sayOne(...LINES.lantern1NoFlint);
        break;
      case 'reeds':
        if (!f.moonpetalTaken) {
          f.moonpetalTaken = true;
          addItem(state, 'moonpetal');
          sound.pickup();
          dialog.sayOne(...LINES.reedsFirst);
        } else {
          dialog.sayOne(...LINES.reedsAgain);
        }
        break;
      case 'fireflies':
        if (f.firefliesCaught) dialog.sayOne(...LINES.firefliesAgain);
        else dialog.sayOne(...LINES.firefliesEmpty);
        break;
      case 'lantern2':
        if (f.lantern2) dialog.sayOne(...LINES.lantern2Again);
        else if (f.lantern2Petal) dialog.sayOne(...LINES.lantern2NoFlint);
        else dialog.sayOne(...LINES.lantern2Damp);
        break;
      case 'door':
        dialog.sayOne(...(f.honeyGiven ? LINES.doorAgain : LINES.doorLocked));
        break;
      case 'mushroom':
        if (!f.glowcapTaken) {
          f.glowcapTaken = true;
          addItem(state, 'glowcap');
          sound.pickup();
          dialog.sayOne(...LINES.mushroomFirst);
        } else {
          dialog.sayOne(...LINES.mushroomAgain);
        }
        break;
      case 'lantern3':
        if (f.lantern3) dialog.sayOne(...LINES.lantern3Again);
        else dialog.sayOne(...LINES.lantern3NoJar);
        break;
      default:
        dialog.sayOne(...LINES.needItem);
    }
    refresh();
  }

  function goTo(sceneId) {
    if (!SCENES[sceneId]) return;
    state.scene = sceneId;
    state.selected = null;
    sound.step();
    refresh();
  }

  return { activate, goTo, checkWin };
}
