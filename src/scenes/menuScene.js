import { store, $, addLog } from '../state/gameStore.js';
import {
  TAPE_MODES, createInitialRun, isTapeUnlocked, isTapeCompleted,
  grantStarterCard, rollShop, saveRun, loadRun,
} from '../engine/shop.js';
import { formatCompactNum } from '../engine/combat.js';
import { getTapeStat, TAPE_ACHIEVEMENTS, getCollectionSummary } from '../state/profileStore.js';
import { SET_META, ALL_PLAYABLE_SETS } from '../data/cards.js';
import { getSetEmblemSvg, renderCassetteHeroSvg, UI_ICONS } from '../ui/cardIcons.js';

export function renderMenu() {
  const saved = loadRun();
  const contWrap = $('menu-continue-wrap');
  const btnCont = $('menu-btn-continue');
  const metaEl = $('menu-save-meta');

  if (saved) {
    if (contWrap) contWrap.classList.remove('hidden');
    if (btnCont) btnCont.classList.remove('hidden');
    if (metaEl) {
      metaEl.classList.remove('hidden');
      const roundStr = saved.endlessMode ? `PISTA ${saved.round} ∞` : `PISTA ${saved.round}/${saved.maxRounds}`;
      metaEl.textContent = `${roundStr} // ${saved.lives} VIDAS // ${saved.enabledSets.map((s) => SET_META[s]?.code || s).join('+')}`;
    }
  } else {
    if (contWrap) contWrap.classList.add('hidden');
    if (btnCont) btnCont.classList.add('hidden');
    if (metaEl) metaEl.classList.add('hidden');
  }

  const albumBtnLabel = $('menu-album-label');
  if (albumBtnLabel) {
    const sum = getCollectionSummary();
    albumBtnLabel.textContent = `ALBUM (${sum.pct}%)`;
  }
}

function toggleNormalSet(setKey) {
  store.audio.playUI('snap');
  if (store.selectedNormalSets.includes(setKey)) {
    if (store.selectedNormalSets.length <= 1) return;
    store.selectedNormalSets = store.selectedNormalSets.filter((s) => s !== setKey);
  } else {
    store.selectedNormalSets = store.selectedNormalSets.length >= 2 ? [store.selectedNormalSets[1], setKey] : [...store.selectedNormalSets, setKey];
  }
  renderTapeSelector();
}

export function renderTapeSelector() {
  const mode = TAPE_MODES[store.tapeCursor];
  const unlocked = isTapeUnlocked(mode, store.settings);
  const completed = isTapeCompleted(mode.id);
  const stat = getTapeStat(mode.id);
  const stage = $('tape-stage');

  if (store.currentScene === 'tapes') {
    const tSet = mode.defaultSets[0] || 'general';
    store.audio.setSceneContext('tapes', tSet);
    store.backdrop?.setTheme(tSet);
  }

  stage.classList.toggle('is-completed', completed);

  let setBoxHtml = '';
  if (mode.selectableSets) {
    const chips = ALL_PLAYABLE_SETS.map((key) => `<button class="set-chip ${store.selectedNormalSets.includes(key) ? 'enabled' : ''}" data-set="${key}" ${!unlocked ? 'disabled' : ''}>${getSetEmblemSvg(key)}<span>${SET_META[key].label}</span></button>`).join('');
    setBoxHtml = `<span class="set-picker-title">ELIGE 2 SETS (${store.selectedNormalSets.length}/2)</span><div class="set-toggle-grid">${chips}</div>`;
  } else {
    const setKey = mode.defaultSets[0], meta = SET_META[setKey];
    const reqTape = mode.requires ? TAPE_MODES.find((m) => m.id === mode.requires) : null;
    setBoxHtml = `<span class="set-picker-title">SET DEDICADO DE ESTA CINTA</span><div class="set-toggle-grid"><span class="set-chip enabled" style="cursor:default;">${getSetEmblemSvg(setKey)}<span>${meta.label}</span></span><span class="tag">OST: ${mode.genreLabel}</span>${completed ? '<span class="tag tag-mastered">★ COMPLETADA</span>' : ''}${!unlocked && reqTape ? `<span class="tag tag-outro">REQ: COMPLETAR ${reqTape.code}</span>` : ''}</div>`;
  }

  const maxTrackStr = stat.maxRoundReached > 0
    ? (stat.maxRoundReached > mode.maxRounds ? `Pista ${stat.maxRoundReached} ∞` : `Pista ${stat.maxRoundReached} / ${mode.maxRounds}`)
    : 'Sin intentar';
  const bestLumensStr = stat.bestLumens > 0 ? `${formatCompactNum(stat.bestLumens)} LM` : '—';
  const achBadgesHtml = TAPE_ACHIEVEMENTS.map((a) => {
    const earned = (stat.achievements || []).includes(a.id);
    return `<span class="tape-ach-pill ${earned ? 'earned' : ''}" title="${a.desc}"><span class="ach-dot">${earned ? '★' : '○'}</span><span>${a.label}</span></span>`;
  }).join('');

  stage.innerHTML = `
    <div class="cassette-art prism-border ${unlocked ? '' : 'locked'} ${completed ? 'completed' : ''}">
      ${renderCassetteHeroSvg(mode, { completed })}
      <div class="tag ${completed ? 'tag-mastered' : ''}">${unlocked ? (completed ? `★ ${mode.code} // MASTERED` : mode.code) : 'BLOQUEADA'}</div>
      <div class="tape-mini-clears">${stat.clears > 0 ? `${stat.clears} ${stat.clears === 1 ? 'Victoria' : 'Victorias'}` : (unlocked ? 'Sin completar' : 'Bloqueada')}</div>
    </div>
    <div class="tape-info">
      <div class="tape-rules-row"><span class="tag">${mode.code}</span><span class="tag">${mode.maxRounds} PISTAS</span><span class="tag">${mode.lives} VIDAS</span><span class="tag">${mode.maxSets === 1 ? '1 SET + GEN' : '2 SETS + GEN'}</span><span class="tag">${mode.genreLabel}</span></div>
      <h3 class="tape-mode-name">${mode.name}</h3>
      <p class="tape-mode-desc">${mode.desc}</p>
      <div class="tape-records-panel">
        <div class="tape-record-metric">
          <span class="metric-label">RECORD LUMENS</span>
          <strong class="tape-record-val">${bestLumensStr}</strong>
        </div>
        <div class="tape-record-metric">
          <span class="metric-label">PISTA MAS ALTA</span>
          <strong class="tape-record-val">${maxTrackStr}</strong>
        </div>
        <div class="tape-ach-row">${achBadgesHtml}</div>
      </div>
      <div class="set-picker-box">${setBoxHtml}</div>
    </div>
  `;

  if (mode.selectableSets && unlocked) stage.querySelectorAll('.set-chip').forEach((btn) => { btn.onclick = () => toggleNormalSet(btn.dataset.set); });
  const dotsEl = $('tapes-dots');
  dotsEl.innerHTML = TAPE_MODES.map((m, idx) => {
    const done = isTapeCompleted(m.id);
    return `<span class="tape-dot ${idx === store.tapeCursor ? 'active' : ''} ${done ? 'completed' : ''}" data-idx="${idx}" title="${m.code} ${m.name}${done ? ' (Completada)' : ''}"></span>`;
  }).join('');
  dotsEl.querySelectorAll('.tape-dot').forEach((d) => { d.onclick = () => { store.audio.playUI('snap'); store.tapeCursor = Number(d.dataset.idx); renderTapeSelector(); }; });

  const startBtn = $('tapes-btn-start');
  startBtn.disabled = !unlocked || (mode.selectableSets && store.selectedNormalSets.length !== 2);
  startBtn.innerHTML = unlocked ? `${UI_ICONS.play}<span>INSERTAR ${mode.code} // INICIAR</span>` : `${UI_ICONS.lock}<span>CINTA BLOQUEADA</span>`;
}

export function initMenuBindings() {
  $('menu-btn-continue').onclick = () => { const s = loadRun(); if (!s) return; store.audio.playUI('snap'); store.run = s; store.setScene(['planning', 'results', 'shop'].includes(s.scene) ? s.scene : 'planning'); };
  $('menu-btn-new').onclick = () => { store.audio.playUI('snap'); store.tapeCursor = 0; store.setScene('tapes'); };
  $('menu-btn-catalog').onclick = () => { store.audio.playUI('snap'); store.catalog.open('cards'); };
  if ($('menu-btn-guide')) $('menu-btn-guide').onclick = () => { store.audio.playUI('snap'); store.openPauseModal('guide', true); };
  $('menu-btn-settings').onclick = () => { store.audio.playUI('snap'); store.openPauseModal('settings', true); };

  $('tape-prev').onclick = () => { store.audio.playUI('snap'); store.tapeCursor = (store.tapeCursor - 1 + TAPE_MODES.length) % TAPE_MODES.length; renderTapeSelector(); };
  $('tape-next').onclick = () => { store.audio.playUI('snap'); store.tapeCursor = (store.tapeCursor + 1) % TAPE_MODES.length; renderTapeSelector(); };
  $('tapes-btn-back').onclick = () => { store.audio.playUI('snap'); store.setScene('menu'); };

  $('tapes-btn-start').onclick = () => {
    const mode = TAPE_MODES[store.tapeCursor];
    if (!isTapeUnlocked(mode, store.settings)) return;
    store.audio.playUI('merge');
    const sets = mode.selectableSets ? [...store.selectedNormalSets] : [...mode.defaultSets];
    const run = createInitialRun({ modeId: mode.id, enabledSets: sets });
    store.run = run;

    if (Array.isArray(mode.starters) && mode.starters.length >= 3) {
      grantStarterCard(run, mode.starters[0]);
      grantStarterCard(run, mode.starters[1]);
      grantStarterCard(run, mode.starters[2]);
      const [s0, s1] = mode.deckOrder || [2, 0];
      run.deck[0] = run.bench[s0]; run.bench[s0] = null;
      run.deck[1] = run.bench[s1]; run.bench[s1] = null;
    } else {
      const starters = { relay: 'lead_in_beam', gain: 'analog_amp', loop: 'static_charge', sync: 'sync_clock', scrap: 'echo_fire', dub: 'raw_master' };
      grantStarterCard(run, starters[sets[0]] || 'raw_signal');
      grantStarterCard(run, starters[sets[1]] || 'raw_signal');
      grantStarterCard(run, 'cold_open');
      run.deck[0] = run.bench[2]; run.bench[2] = null;
      run.deck[1] = run.bench[0]; run.bench[0] = null;
    }

    rollShop(run, true);
    addLog(`${mode.code} (${mode.name}) insertada. Organiza tu cinta y pulsa Iniciar Batalla.`);
    saveRun(run);
    store.setScene('planning');
  };
}
