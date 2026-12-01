import { CARDS, SET_META } from '../data/cards.js';
import { buildCardElement } from './boardUI.js';

export function initEncyclopedia({ modalEl, filterBarEl, gridEl, subtitleEl, closeBtn, onSpawnCard, canSpawn }) {
  let activeFilter = 'all';
  const filters = [
    { key: 'all', label: `Todas (${CARDS.length})` },
    ...Object.entries(SET_META).map(([key, meta]) => ({
      key,
      label: `${meta.label} (${CARDS.filter((c) => c.set === key).length})`,
    })),
  ];

  function renderFilters() {
    filterBarEl.innerHTML = '';
    for (const f of filters) {
      const btn = document.createElement('button');
      btn.className = `btn filter-btn ${activeFilter === f.key ? 'active' : ''}`;
      btn.textContent = f.label;
      btn.onclick = () => { activeFilter = f.key; renderFilters(); renderGrid(); };
      filterBarEl.appendChild(btn);
    }
  }

  function renderGrid() {
    gridEl.innerHTML = '';
    const sandbox = canSpawn();
    subtitleEl.textContent = sandbox
      ? 'Modo Sandbox activo: haz clic en cualquier carta para inyectarla en tu bandeja'
      : 'Consulta de las 48 cintas y palabras clave (activa Sandbox en Ajustes para inyectar cartas)';

    const list = activeFilter === 'all' ? CARDS : CARDS.filter((c) => c.set === activeFilter);
    for (const def of list) {
      const cardEl = buildCardElement({ cardId: def.id, rank: 1 }, { mode: 'catalog', showCost: true });
      if (sandbox) {
        cardEl.title = 'Clic para inyectar en Bandeja (Sandbox)';
        cardEl.onclick = () => onSpawnCard(def.id);
      } else {
        cardEl.style.cursor = 'default';
      }
      gridEl.appendChild(cardEl);
    }
  }

  closeBtn.onclick = () => modalEl.classList.remove('open');
  modalEl.addEventListener('click', (e) => { if (e.target === modalEl) modalEl.classList.remove('open'); });
  return { open() { renderFilters(); renderGrid(); modalEl.classList.add('open'); } };
}