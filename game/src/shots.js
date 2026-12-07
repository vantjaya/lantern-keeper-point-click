// The screenshot scenes behind ?shot=start|play|hollow|end. Each one stages a
// real game state (no fake pixels) and paints it, then sets window.__shotReady
// so a screenshot tool knows the frame is done.
import { LINES } from './data.js';

export function stageShot(name, state, dialog, render) {
  if (name === 'play') {
    state.scene = 'pond';
    state.inventory = ['flint', 'jar', 'honey', 'moonpetal'];
    state.flags.moonpetalTaken = true;
    state.flags.honeyTaken = true;
    state.flags.lantern1 = true;
    dialog.sayOne('Wren', 'The pond lantern is damp from the mist. The moonpetal should dry it first — then a spark.');
    dialog.advance();
    render();
    window.__shotReady = true;
    return;
  }
  if (name === 'hollow') {
    state.scene = 'hollow';
    state.inventory = ['flint', 'fireflyJar'];
    state.flags.lantern1 = true;
    state.flags.lantern2 = true;
    state.flags.lantern2Petal = true;
    state.flags.firefliesCaught = true;
    dialog.sayOne('Wren', 'This lantern has no wick at all — only a glass bell. The fireflies in my jar could light it.');
    dialog.advance();
    render();
    window.__shotReady = true;
    return;
  }
  if (name === 'end') {
    state.scene = 'clearing';
    state.inventory = ['flint', 'jar'];
    state.flags.honeyGiven = true;
    state.flags.lantern1 = true;
    state.flags.lantern2 = true;
    state.flags.lantern2Petal = true;
    state.flags.lantern3 = true;
    state.won = true;
    dialog.sayOne('Bramble', 'Wren... I am awake! The forest is glowing again, and it is all because of you. Thank you, little keeper.');
    dialog.advance();
    render();
    window.__shotReady = true;
    return;
  }
  // start (the cover): the clearing, Wren with flint and jar, Bramble asleep,
  // three hotspots glowing, and a line of dialogue on screen.
  state.scene = 'clearing';
  state.inventory = ['flint', 'jar'];
  dialog.sayOne('Bramble', 'Zzz... so tired... the forest is so dark... zzz...');
  dialog.advance();
  render();
  window.__shotReady = true;
}
