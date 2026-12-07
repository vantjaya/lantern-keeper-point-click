// The satchel strip: what the player carries, and which item is selected.
// Clicking a slot selects it; clicking it again puts it away.
import { ITEMS } from './data.js';

export function createInventory(containerEl, hintEl, onSelect) {
  function render(state) {
    containerEl.innerHTML = '';
    if (state.inventory.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'inv-empty';
      empty.textContent = 'Empty satchel';
      containerEl.appendChild(empty);
    }
    state.inventory.forEach((id, index) => {
      const item = ITEMS[id];
      const slot = document.createElement('button');
      slot.type = 'button';
      slot.className = 'inv-slot' + (state.selected === id ? ' selected' : '');
      slot.dataset.item = id;
      slot.setAttribute('aria-label', `${item.name}. Press ${index + 1} to select.`);
      slot.innerHTML = `${item.icon}<span>${item.name}</span>`;
      slot.addEventListener('click', () => onSelect(id));
      containerEl.appendChild(slot);
    });
    hintEl.textContent = state.selected
      ? `${ITEMS[state.selected].name} selected — click a hotspot to use it (Esc to put it away)`
      : 'Nothing selected';
  }

  return { render };
}
