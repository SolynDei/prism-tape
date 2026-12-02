import { CARDS, SET_META, RARITY_META, getCardDef, rankLabel } from '../data/cards.js';
import { OPTICAL_HEADS, getHeadDesc, headRankLabel, renderHeadIconSvg } from '../data/heads.js';
import { TAPE_MODES } from '../data/tapes.js';
import { formatCompactNum } from '../engine/combat.js';
import {
  loadProfile, getCollectionSummary, TAPE_ACHIEVEMENTS, GLOBAL_ACHIEVEMENTS,
} from '../state/profileStore.js';
import { buildCardElement, formatPrismDescription } from './boardUI.js';
import { getCardIconSvg, getSetEmblemSvg, renderRarityStarsSvg } from './cardIcons.js';

function formatShortDate(ts) {
  if (!ts) return '—';
  try {
    const d = new Date(ts);
    return d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  } catch {
    return '—';
  }
}

export function initEncyclopedia({ modalEl, tabsEl, progressEl, filterBarEl, gridEl, panelEl, subtitleEl, closeBtn, onSpawnCard, canSpawn }) {
  let activeTab = 'cards';
  let activeCardFilter = 'all';
  let activeHeadFilter = 'all';
  let revealUndiscovered = false;

  const cardFilters = [
    { key: 'all', label: `Todas (${CARDS.length})` },
    ...Object.entries(SET_META).map(([key, meta]) => ({
      key,
      label: `${meta.label} (${CARDS.filter((c) => c.set === key).length})`,
    })),
  ];

  const headFilters = [
    { key: 'all', label: `Todos (${OPTICAL_HEADS.length})` },
    { key: '2', label: `2* Raros (${OPTICAL_HEADS.filter((h) => h.rarity === 2).length})` },
    { key: '3', label: `3* Epicos (${OPTICAL_HEADS.filter((h) => h.rarity === 3).length})` },
    { key: '4', label: `4* Legendarios (${OPTICAL_HEADS.filter((h) => h.rarity === 4).length})` },
  ];

  function renderHeaderProgress() {
    const sum = getCollectionSummary();
    if (progressEl) {
      progressEl.innerHTML = `
        <span>COLECCION <strong>${sum.pct}%</strong></span>
        <span class="alb-prog-sep">·</span>
        <span>${sum.discoveredCardCount}/${sum.totalCards} CARTAS</span>
        <span class="alb-prog-sep">·</span>
        <span>${sum.discoveredHeadCount}/${sum.totalHeads} CABEZALES</span>
        <span class="alb-prog-sep">·</span>
        <span>${sum.completedTapes}/${sum.totalTapes} CINTAS</span>
      `;
    }
    if (tabsEl) {
      tabsEl.querySelectorAll('button[data-atab]').forEach((btn) => {
        btn.classList.toggle('btn-active', btn.dataset.atab === activeTab);
      });
    }
  }

  function renderCardsTab() {
    const profile = loadProfile();
    const sandbox = canSpawn();
    const showAll = sandbox || revealUndiscovered;
    const discoveredCount = Object.keys(profile.discoveredCards).filter((id) => CARDS.some((c) => c.id === id)).length;

    subtitleEl.textContent = sandbox
      ? `Modo Sandbox activo: haz clic en cualquier carta para inyectarla en tu bandeja (${discoveredCount}/${CARDS.length} descubiertas)`
      : `Progreso de cartas: ${discoveredCount} / ${CARDS.length} descubiertas en partida (juega o compra cartas para desbloquearlas)`;

    filterBarEl.classList.remove('hidden');
    gridEl.classList.remove('hidden');
    if (panelEl) panelEl.classList.add('hidden');

    filterBarEl.innerHTML = '';
    for (const f of cardFilters) {
      const btn = document.createElement('button');
      btn.className = `btn filter-btn ${activeCardFilter === f.key ? 'active' : ''}`;
      btn.textContent = f.label;
      btn.onclick = () => { activeCardFilter = f.key; renderCardsTab(); };
      filterBarEl.appendChild(btn);
    }

    if (!sandbox) {
      const revBtn = document.createElement('button');
      revBtn.className = `btn filter-btn alb-reveal-btn ${revealUndiscovered ? 'active' : ''}`;
      revBtn.textContent = revealUndiscovered ? 'Ocultar bloqueadas' : 'Ver catalogo completo';
      revBtn.onclick = () => { revealUndiscovered = !revealUndiscovered; renderCardsTab(); };
      filterBarEl.appendChild(revBtn);
    }

    gridEl.innerHTML = '';
    const list = activeCardFilter === 'all' ? CARDS : CARDS.filter((c) => c.set === activeCardFilter);
    for (const def of list) {
      const disc = profile.discoveredCards[def.id];
      const isDiscovered = !!disc;

      if (!isDiscovered && !showAll) {
        const lockedEl = document.createElement('div');
        lockedEl.className = `album-locked-card set-${def.set} rarity-${def.rarity}`;
        lockedEl.innerHTML = `
          <div class="alb-lock-top">
            <div class="rarity-stars-wrap">${renderRarityStarsSvg(def.rarity)}</div>
            <span class="card-set-badge set-badge-${def.set}">${getSetEmblemSvg(def.set)}<span>${SET_META[def.set].code}</span></span>
          </div>
          <div class="alb-lock-center">
            <div class="alb-lock-q">?</div>
            <div class="alb-lock-label">NO DESCUBIERTA</div>
            <div class="alb-lock-sub">${def.type} · ${def.cost} CR</div>
          </div>
        `;
        gridEl.appendChild(lockedEl);
        continue;
      }

      const wrap = document.createElement('div');
      wrap.className = `album-card-cell ${isDiscovered ? 'is-discovered' : 'is-unseen-preview'}`;
      const cardEl = buildCardElement({ cardId: def.id, rank: 1 }, { mode: 'catalog', showCost: true });
      if (sandbox) {
        cardEl.title = 'Clic para inyectar en Bandeja (Sandbox)';
        cardEl.onclick = () => onSpawnCard(def.id);
      } else {
        cardEl.style.cursor = 'default';
      }
      wrap.appendChild(cardEl);

      const metaBar = document.createElement('div');
      metaBar.className = 'album-card-meta';
      if (isDiscovered) {
        metaBar.innerHTML = `
          <span class="alb-meta-ok">MAX ${rankLabel(disc.maxRank || 1)}</span>
          <span>${disc.bestDamage > 0 ? `REC ${formatCompactNum(disc.bestDamage)} LM` : `x${disc.count || 1} vista`}</span>
        `;
      } else {
        metaBar.innerHTML = `<span class="alb-meta-unseen">SIN DESCUBRIR</span><span>VISTA PREVIA</span>`;
      }
      wrap.appendChild(metaBar);
      gridEl.appendChild(wrap);
    }
  }

  function renderHeadsTab() {
    const profile = loadProfile();
    const showAll = canSpawn() || revealUndiscovered;
    const discoveredCount = Object.keys(profile.discoveredHeads).filter((id) => OPTICAL_HEADS.some((h) => h.id === id)).length;

    subtitleEl.textContent = `Cabezales Opticos: ${discoveredCount} / ${OPTICAL_HEADS.length} descubiertos · Fusionables hasta MK.III arrastrando copias iguales`;
    filterBarEl.classList.remove('hidden');
    gridEl.classList.add('hidden');
    if (panelEl) panelEl.classList.remove('hidden');

    filterBarEl.innerHTML = '';
    for (const f of headFilters) {
      const btn = document.createElement('button');
      btn.className = `btn filter-btn ${activeHeadFilter === f.key ? 'active' : ''}`;
      btn.textContent = f.label;
      btn.onclick = () => { activeHeadFilter = f.key; renderHeadsTab(); };
      filterBarEl.appendChild(btn);
    }
    const revBtn = document.createElement('button');
    revBtn.className = `btn filter-btn alb-reveal-btn ${revealUndiscovered ? 'active' : ''}`;
    revBtn.textContent = revealUndiscovered ? 'Ocultar bloqueados' : 'Ver todos los cabezales';
    revBtn.onclick = () => { revealUndiscovered = !revealUndiscovered; renderHeadsTab(); };
    filterBarEl.appendChild(revBtn);

    const list = activeHeadFilter === 'all'
      ? OPTICAL_HEADS
      : OPTICAL_HEADS.filter((h) => String(h.rarity) === activeHeadFilter);

    panelEl.innerHTML = `<div class="album-heads-grid">${list.map((h) => {
      const disc = profile.discoveredHeads[h.id];
      const unlocked = !!disc;
      if (!unlocked && !showAll) {
        return `
          <div class="album-head-card is-locked">
            <div class="alb-head-top">
              <div class="head-disc hd-r${h.rarity} alb-head-mystery">?</div>
              <div class="alb-head-titles">
                <strong>CABEZAL DESCONOCIDO</strong>
                <div class="alb-head-sub">${renderRarityStarsSvg(h.rarity)}<span>${h.code} · ${h.cost} CR</span></div>
              </div>
            </div>
            <p class="alb-head-desc">Encuentra y compra este cabezal en la Tienda para registrarlo en tu Album.</p>
          </div>
        `;
      }
      const rMeta = RARITY_META[h.rarity] || RARITY_META[2];
      const tiersHtml = [0, 1, 2].map((r) => `<span class="tt-mk-pill ${unlocked && (disc.maxRank || 1) - 1 === r ? 'active' : ''}">${['MK.I', 'MK.II', 'MK.III'][r]}: ${h.mkSummary(r)}</span>`).join('');
      return `
        <div class="album-head-card ${unlocked ? 'is-discovered' : 'is-preview'}">
          <div class="alb-head-top">
            <div class="head-disc hd-r${h.rarity}" style="pointer-events:none; flex-shrink:0;">${renderHeadIconSvg(h.id)}</div>
            <div class="alb-head-titles">
              <div class="alb-head-name-row"><strong>${h.name}</strong><span class="head-offer-cost">${h.cost} CR</span></div>
              <div class="alb-head-sub">${renderRarityStarsSvg(h.rarity)}<span>${rMeta.label} · ${h.code}</span>${unlocked ? `<span class="card-rank-badge">MAX ${headRankLabel(disc.maxRank || 1)}</span>` : '<span class="tag">SIN DESCUBRIR</span>'}</div>
            </div>
          </div>
          <p class="alb-head-desc">${formatPrismDescription(getHeadDesc(h.id, 1))}</p>
          <div class="tt-mk-row">${tiersHtml}</div>
        </div>
      `;
    }).join('')}</div>`;
  }

  function renderRecordsTab() {
    const profile = loadProfile();
    const rec = profile.records;
    const sum = getCollectionSummary();

    subtitleEl.textContent = 'Records globales de Lumens, dominio por cinta y logros desbloqueados';
    filterBarEl.classList.add('hidden');
    gridEl.classList.add('hidden');
    if (panelEl) panelEl.classList.remove('hidden');

    const bestCombatTape = TAPE_MODES.find((m) => m.id === rec.bestSingleCombatLumens?.modeId);
    const highestRoundTape = TAPE_MODES.find((m) => m.id === rec.highestRound?.modeId);

    const kpisHtml = `
      <div class="album-kpi-grid">
        <div class="album-kpi-card kpi-gold">
          <span class="metric-label">RECORD LUMENS (1 COMBATE)</span>
          <strong>${rec.bestSingleCombatLumens?.value > 0 ? `${formatCompactNum(rec.bestSingleCombatLumens.value)} LM` : '—'}</strong>
          <small>${bestCombatTape ? `${bestCombatTape.code} · Pista ${rec.bestSingleCombatLumens.round}` : 'Sin registro'}</small>
        </div>
        <div class="album-kpi-card kpi-cyan">
          <span class="metric-label">RECORD LUMENS (PARTIDA)</span>
          <strong>${rec.bestRunTotalLumens?.value > 0 ? `${formatCompactNum(rec.bestRunTotalLumens.value)} LM` : '—'}</strong>
          <small>Acumulado en una partida</small>
        </div>
        <div class="album-kpi-card kpi-purple">
          <span class="metric-label">PISTA MAS ALTA</span>
          <strong>${rec.highestRound?.value > 0 ? `Pista ${rec.highestRound.value}${rec.highestRound.value > 9 ? ' ∞' : ''}` : '—'}</strong>
          <small>${highestRoundTape ? highestRoundTape.name : 'Sin registro'}</small>
        </div>
        <div class="album-kpi-card">
          <span class="metric-label">VICTORIAS / PARTIDAS</span>
          <strong>${rec.totalVictories || 0} / ${rec.totalRuns || 0}</strong>
          <small>${rec.totalCombatsWon || 0} combates ganados</small>
        </div>
        <div class="album-kpi-card">
          <span class="metric-label">FUSIONES TOTALES</span>
          <strong>${(rec.totalMerges || 0) + (rec.totalHeadMerges || 0)}</strong>
          <small>${rec.totalMerges || 0} cintas · ${rec.totalHeadMerges || 0} cabezales</small>
        </div>
        <div class="album-kpi-card">
          <span class="metric-label">COLECCION GLOBAL</span>
          <strong>${sum.pct}%</strong>
          <small>${sum.discoveredCardCount}/${sum.totalCards} cartas · ${sum.discoveredHeadCount}/${sum.totalHeads} cabezales</small>
        </div>
      </div>
    `;

    const tapesHtml = `
      <div class="album-section-heading">DOMINIO DE CINTAS (${sum.completedTapes} / ${sum.totalTapes})</div>
      <div class="album-tapes-grid">
        ${TAPE_MODES.map((m) => {
          const st = profile.tapeStats[m.id] || {};
          const done = profile.completedModes.includes(m.id);
          const badges = TAPE_ACHIEVEMENTS.map((a) => {
            const ok = (st.achievements || []).includes(a.id);
            return `<span class="tape-ach-pill ${ok ? 'earned' : ''}" title="${a.desc}"><span class="ach-dot">${ok ? '★' : '○'}</span><span>${a.label}</span></span>`;
          }).join('');
          return `
            <div class="album-tape-row ${done ? 'is-completed' : ''}">
              <div class="alb-tape-head">
                <span class="tag ${done ? 'tag-mastered' : ''}">${done ? `★ ${m.code}` : m.code}</span>
                <strong>${m.name}</strong>
              </div>
              <div class="alb-tape-stats">
                <span>Record: <strong>${st.bestLumens > 0 ? `${formatCompactNum(st.bestLumens)} LM` : '—'}</strong></span>
                <span>Pista Max: <strong>${st.maxRoundReached > 0 ? `${st.maxRoundReached}${st.maxRoundReached > 9 ? ' ∞' : '/9'}` : '—'}</strong></span>
                <span>Victorias: <strong>${st.clears || 0}</strong></span>
              </div>
              <div class="tape-ach-row">${badges}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    const earnedGlobal = profile.globalAchievements || [];
    const achHtml = `
      <div class="album-section-heading">LOGROS GLOBALES (${earnedGlobal.length} / ${GLOBAL_ACHIEVEMENTS.length})</div>
      <div class="album-ach-grid">
        ${GLOBAL_ACHIEVEMENTS.map((a) => {
          const ok = earnedGlobal.includes(a.id);
          return `
            <div class="album-ach-card ${ok ? 'earned' : ''}">
              <div class="alb-ach-icon">${ok ? '★' : '○'}</div>
              <div>
                <div class="alb-ach-title">${a.label}</div>
                <div class="alb-ach-desc">${a.desc}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    panelEl.innerHTML = `<div class="album-records-wrap">${kpisHtml}${tapesHtml}${achHtml}</div>`;
  }

  function renderHistoryTab() {
    const profile = loadProfile();
    const list = profile.runHistory || [];

    subtitleEl.textContent = `Historial de tus ultimas ${list.length} partidas completadas o finalizadas`;
    filterBarEl.classList.add('hidden');
    gridEl.classList.add('hidden');
    if (panelEl) panelEl.classList.remove('hidden');

    if (!list.length) {
      panelEl.innerHTML = `<div class="album-empty-state">Aun no tienes partidas registradas en el historial. Completa o finaliza una cinta para ver tu registro aqui.</div>`;
      return;
    }

    panelEl.innerHTML = `<div class="album-history-list">${list.map((entry) => {
      const outcomeClass = entry.outcome === 'victory' ? 'out-win' : entry.outcome === 'endless_finish' ? 'out-endless' : 'out-loss';
      const outcomeLabel = entry.outcome === 'victory' ? '★ VICTORIA' : entry.outcome === 'endless_finish' ? `∞ INFINITO P.${entry.roundReached}` : 'DERROTA';
      const setChips = (entry.sets || []).map((s) => `<span class="tag">${SET_META[s]?.code || s}</span>`).join('');
      const deckIcons = (entry.deckSnapshot || []).map((c) => {
        const def = getCardDef(c.cardId);
        if (!def) return '';
        return `<div class="alb-hist-card-chip set-${def.set}" title="${def.name} ${rankLabel(c.rank)}">${getCardIconSvg(def.id, def.set)}<span>${rankLabel(c.rank)}</span></div>`;
      }).join('');

      return `
        <div class="album-history-item ${outcomeClass}">
          <div class="alb-hist-left">
            <div class="alb-hist-top">
              <span class="alb-outcome-pill ${outcomeClass}">${outcomeLabel}</span>
              <strong>${entry.modeName || entry.modeId}</strong>
              ${setChips}
              <span class="alb-hist-date">${formatShortDate(entry.date)}</span>
            </div>
            <div class="alb-hist-metrics">
              <span>Pista: <strong>${entry.roundReached}${entry.endlessMode ? ' ∞' : `/${entry.maxRounds || 9}`}</strong></span>
              <span>Pico: <strong>${formatCompactNum(entry.peakLumens)} LM</strong></span>
              <span>Total: <strong>${formatCompactNum(entry.totalLumens)} LM</strong></span>
              <span>Fusiones: <strong>${entry.totalMerges || 0}</strong></span>
              ${entry.mvpCardName ? `<span>MVP: <strong>${entry.mvpCardName}</strong></span>` : ''}
            </div>
          </div>
          <div class="alb-hist-deck">${deckIcons}</div>
        </div>
      `;
    }).join('')}</div>`;
  }

  function renderActiveTab() {
    renderHeaderProgress();
    if (activeTab === 'cards') renderCardsTab();
    else if (activeTab === 'heads') renderHeadsTab();
    else if (activeTab === 'records') renderRecordsTab();
    else if (activeTab === 'history') renderHistoryTab();
  }

  if (tabsEl) {
    tabsEl.querySelectorAll('button[data-atab]').forEach((btn) => {
      btn.onclick = () => { activeTab = btn.dataset.atab; renderActiveTab(); };
    });
  }

  closeBtn.onclick = () => modalEl.classList.remove('open');
  modalEl.addEventListener('click', (e) => { if (e.target === modalEl) modalEl.classList.remove('open'); });

  return {
    open(initialTab = 'cards') {
      activeTab = initialTab || 'cards';
      renderActiveTab();
      modalEl.classList.add('open');
    },
  };
}
