// Mouse and keyboard input. Clicking is the main way to play; Tab moves
// between hotspots, Enter uses the focused one, number keys pick an item,
// Esc puts an item away, R restarts, M toggles sound.
export function createInput(handlers) {
  function onKey(event) {
    if (event.key === 'Escape') {
      handlers.escape();
      return;
    }
    if (event.key >= '1' && event.key <= '9') {
      handlers.pickNumber(Number(event.key) - 1);
      return;
    }
    const key = event.code;
    if (key === 'KeyR') handlers.restart();
    else if (key === 'KeyM') handlers.toggleSound();
    else if (key === 'Enter' || key === 'Space') {
      const active = document.activeElement;
      if (active && active.dataset && (active.dataset.hotspot || active.dataset.exit)) {
        event.preventDefault();
        handlers.activateFocused(active);
      } else if (handlers.dialogAdvance) {
        handlers.dialogAdvance();
      }
    }
  }

  window.addEventListener('keydown', onKey);
  return {};
}
