import { getCardDef, getCardSets } from '../data/cards.js';
import { resolveBossDef } from '../data/bosses.js';

const SET_GRADIENTS = {
  prism:   ['#5be2ff', '#c084fc', '#ff7cc8'],
  relay:   ['#5be2ff', '#9beeff', '#ff7cc8'],
  gain:    ['#45ebd0', '#5eead4', '#6eb2ff'],
  loop:    ['#a77dff', '#c084fc', '#4ceeff'],
  sync:    ['#ff9c52', '#ff7cc8', '#ff62b0'],
  scrap:   ['#ff8e52', '#ffd269', '#4be2f2'],
  dub:     ['#ffd269', '#fde047', '#c484ff'],
  general: ['#93b4ff', '#e2e8f0', '#c5b3ff'],
};

function computeExecutionOrder(run) {
  const boss = resolveBossDef(run.roundEncounter);
  const order = typeof boss?.getExecutionOrder === 'function' ? boss.getExecutionOrder() : [0, 1, 2, 3, 4, 5];
  const disabledSlot = typeof boss?.isSlotBlocked === 'function'
    ? [0, 1, 2, 3, 4, 5].find((s) => boss.isSlotBlocked(s)) ?? -1
    : (typeof boss?.disabledSlot === 'number' ? boss.disabledSlot : -1);
  return { order, disabledSlot, boss };
}

function getOrderNumbers(run) {
  const { order, disabledSlot } = computeExecutionOrder(run);
  const map = {};
  let seq = 1;
  for (const s of order) {
    if (s === disabledSlot) continue;
    if (run.deck[s]) map[s] = seq++;
  }
  return map;
}

function analyzeSlotSynergies(run, srcSlot) {
  const { order, disabledSlot } = computeExecutionOrder(run);
  const card = run.deck[srcSlot];
  const head = (run.deckHeads || [])[srcSlot];
  if (!card && !head) return { links: [], orderNums: {}, disabledSlot };

  const links = [];
  const srcPos = order.indexOf(srcSlot);
  const nextSlots = order.slice(srcPos + 1).filter((s) => s !== disabledSlot && run.deck[s]);
  const prevSlots = order.slice(0, srcPos).filter((s) => s !== disabledSlot && run.deck[s]);
  const findNextSignal = () => nextSlots.find((s) => getCardDef(run.deck[s].cardId)?.type !== 'FILTER');
  const lastOccupied = [...order].reverse().find((s) => s !== disabledSlot && run.deck[s]);

  if (card) {
    const def = getCardDef(card.cardId);
    const checkIds = Array.isArray(def?.hybridParts) && def.hybridParts.length ? def.hybridParts : [def?.id];
    const checkSets = getCardSets(def);

    for (const cid of checkIds) {
      const pDef = getCardDef(cid) || def;
      const set = pDef?.set || def?.set || 'general';
      if (cid === 'mirror_dub' && prevSlots.length > 0) links.push({ from: srcSlot, to: prevSlots[prevSlots.length - 1], color: 'prism', label: 'CLONA' });
      if (cid === 're_dub_bridge' && prevSlots.length > 0) links.push({ from: srcSlot, to: prevSlots[prevSlots.length - 1], color: 'dub', label: 'ECO IZQ' });
      if (['lead_in_beam', 'overclock_relay', 'optical_cascade'].includes(cid)) {
        const target = findNextSignal();
        if (target !== undefined) links.push({ from: srcSlot, to: target, color: 'relay', label: cid === 'optical_cascade' ? 'RELEVO 100%' : cid === 'overclock_relay' ? 'BUFF MULT' : 'RELEVO' });
      }
      if (cid === 'auto_rewind' && srcPos + 1 < order.length) {
        const nxt = order[srcPos + 1];
        if (nxt !== disabledSlot && run.deck[nxt]) links.push({ from: srcSlot, to: nxt, color: 'loop', label: 'RE-DISPARA' });
      }
      if (['static_charge', 'capacitor_bank', 'voltage_multiplier', 'flash_discharge'].includes(cid)) {
        const target = findNextSignal();
        if (target !== undefined) links.push({ from: srcSlot, to: target, color: 'loop', label: 'CARGA CHG' });
      }
      if (cid === 'signal_bus') nextSlots.forEach((s) => { if (getCardDef(run.deck[s].cardId)?.type === 'FILTER') links.push({ from: srcSlot, to: s, color: 'loop', label: '+CHARGE' }); });
      if (['lumen_bias', 'spectral_wash', 'pre_amp_bus', 'clock_directive', 'smelt_deck'].includes(cid)) nextSlots.forEach((s) => { if (getCardDef(run.deck[s].cardId)?.type !== 'FILTER') links.push({ from: srcSlot, to: s, color: set, label: 'BUFEA' }); });
      if (['harmonic_boost', 'feedback_doubler', 'bitrate_converter', 'analog_amp', 'deep_calibration'].includes(cid)) {
        nextSlots.forEach((s) => {
          const td = getCardDef(run.deck[s].cardId);
          if (td?.tags.includes('GAIN') || td?.type === 'SIGNAL') links.push({ from: srcSlot, to: s, color: 'gain', label: '+GAIN' });
        });
      }
      if (cid === 'prism_master') {
        nextSlots.forEach((s) => {
          const td = getCardDef(run.deck[s].cardId);
          const tParts = td?.hybridParts || [td?.id];
          if (tParts.includes('prism_master') || tParts.includes('re_dub_bridge') || tParts.includes('chromatic_burn')) links.push({ from: srcSlot, to: s, color: 'dub', label: 'ECO +%' });
        });
      }
      if (cid === 'chromatic_burn') prevSlots.forEach((s) => { if (getCardDef(run.deck[s].cardId)?.tags.includes('ECHO')) links.push({ from: s, to: srcSlot, color: 'dub', label: 'ABSORBE' }); });
      if (cid === 'prism_finale') prevSlots.forEach((s) => { links.push({ from: s, to: srcSlot, color: 'prism', label: '+% FINALE' }); });
    }

    if (checkSets.includes('sync')) {
      if (checkIds.includes('master_out')) {
        prevSlots.forEach((s) => { if (getCardSets(getCardDef(run.deck[s].cardId)).includes('sync')) links.push({ from: s, to: srcSlot, color: 'sync', label: 'SYNC' }); });
      } else {
        const nextSync = nextSlots.find((s) => getCardSets(getCardDef(run.deck[s].cardId)).includes('sync'));
        if (nextSync !== undefined) links.push({ from: srcSlot, to: nextSync, color: 'sync', label: 'CADENA SYNC' });
        if (checkIds.includes('link_relay_b') && lastOccupied !== undefined && lastOccupied !== srcSlot) links.push({ from: srcSlot, to: lastOccupied, color: 'sync', label: 'BUFF OUTRO' });
      }
    }
  }

  if (head) {
    if (head.headId === 'rewind_head' && prevSlots.length > 0) links.push({ from: srcSlot, to: prevSlots[prevSlots.length - 1], color: 'loop', label: 'REGRESA' });
    if (head.headId === 'prism_pass_head' || head.headId === 'cascade_lens_head') {
      const target = findNextSignal();
      if (target !== undefined) links.push({ from: srcSlot, to: target, color: 'prism', label: head.headId === 'prism_pass_head' ? 'PASA MULT' : 'CASCADA' });
    }
    if (head.headId === 'echo_mirror_head' && card) {
      const mySet = getCardDef(card.cardId)?.set;
      nextSlots.forEach((s) => { if (getCardDef(run.deck[s].cardId)?.set === mySet) links.push({ from: srcSlot, to: s, color: 'dub', label: 'CABEZAL ECO' }); });
    }
    if (head.headId === 'prism_battery_head') {
      const target = findNextSignal();
      if (target !== undefined) links.push({ from: srcSlot, to: target, color: 'loop', label: 'RETIENE CHG' });
    }
    if (head.headId === 'filter_overdrive_head' && card && getCardDef(card.cardId)?.type === 'FILTER') {
      nextSlots.forEach((s) => { if (getCardDef(run.deck[s].cardId)?.type !== 'FILTER') links.push({ from: srcSlot, to: s, color: 'gain', label: 'ACEL. FILTRO' }); });
    }
    if (head.headId === 'chronos_loop_head') {
      prevSlots.forEach((s) => links.push({ from: s, to: srcSlot, color: 'prism', label: '+CRONOS' }));
    }
  }

  const seen = new Set();
  const uniqueLinks = links.filter((l) => { const k = `${l.from}_${l.to}`; if (seen.has(k) || l.from === l.to) return false; seen.add(k); return true; });
  return { links: uniqueLinks, orderNums: getOrderNumbers(run), disabledSlot };
}

export function clearSynergyOverlay(deckGridEl = null) {
  const layer = document.getElementById('synergy-overlay-layer');
  if (layer) layer.innerHTML = '';
  const root = deckGridEl || document;
  root.querySelectorAll('.slot.syn-source, .slot.syn-target').forEach((s) => s.classList.remove('syn-source', 'syn-target'));
  root.querySelectorAll('.syn-order-pill').forEach((p) => p.remove());
}

export function showSynergyOverlay(deckGridEl, run, srcSlot) {
  clearSynergyOverlay();
  if (!deckGridEl || !run) return;
  const { links, orderNums, disabledSlot } = analyzeSlotSynergies(run, srcSlot);
  const slotEls = Array.from(deckGridEl.children).filter((el) => el.classList.contains('slot'));
  if (!slotEls.length) return;

  slotEls.forEach((sEl, idx) => {
    if (!run.deck[idx]) return;
    const def = getCardDef(run.deck[idx].cardId);
    const pill = document.createElement('div');
    pill.className = 'syn-order-pill';
    if (idx === disabledSlot) { pill.classList.add('syn-blocked'); pill.textContent = 'BLOQUEADO'; }
    else if (orderNums[idx]) {
      pill.textContent = `#${orderNums[idx]} ${def?.type === 'FILTER' ? 'BUFF' : 'ATACA'}`;
      if (idx === srcSlot) pill.classList.add('syn-active');
    }
    sEl.appendChild(pill);
  });

  slotEls[srcSlot]?.classList.add('syn-source');
  links.forEach((l) => { const t = l.to === srcSlot ? l.from : l.to; slotEls[t]?.classList.add('syn-target'); });
  if (!links.length || document.body?.classList?.contains('is-mobile-mode')) return;

  const layer = document.getElementById('synergy-overlay-layer');
  if (!layer) return;

  const W = window.innerWidth, H = window.innerHeight;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'synergy-svg-fixed');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('width', `${W}`);
  svg.setAttribute('height', `${H}`);

  let defsHtml = `<defs><filter id="synGlow" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="2.8" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
  Object.entries(SET_GRADIENTS).forEach(([key, cols]) => {
    defsHtml += `<linearGradient id="synGrad_${key}" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="${cols[0]}"/><stop offset="50%" stop-color="${cols[1]}"/><stop offset="100%" stop-color="${cols[2]}"/></linearGradient><marker id="synArr_${key}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="${cols[2]}"/></marker>`;
  });
  defsHtml += '</defs>';

  let pathsHtml = '';
  links.forEach((l, i) => {
    const aEl = slotEls[l.from], bEl = slotEls[l.to];
    if (!aEl || !bEl) return;
    const aRect = aEl.getBoundingClientRect(), bRect = bEl.getBoundingClientRect();
    const x1 = aRect.left + aRect.width * 0.5, x2 = bRect.left + bRect.width * 0.5;
    const baseY = aRect.top + 8, dist = Math.abs(l.to - l.from);
    const peakY = Math.max(18, baseY - (34 + dist * 16 + (i % 3) * 11));
    const cx = (x1 + x2) * 0.5;
    const d = `M ${x1.toFixed(1)} ${baseY.toFixed(1)} Q ${cx.toFixed(1)} ${peakY.toFixed(1)} ${x2.toFixed(1)} ${baseY.toFixed(1)}`;
    const gKey = SET_GRADIENTS[l.color] ? l.color : 'prism';

    pathsHtml += `<path d="${d}" fill="none" stroke="url(#synGrad_${gKey})" stroke-width="4.2" opacity="0.28" filter="url(#synGlow)"/><path d="${d}" fill="none" stroke="url(#synGrad_${gKey})" stroke-width="2.4" class="syn-arc-flow" marker-end="url(#synArr_${gKey})"/><circle cx="${x1.toFixed(1)}" cy="${baseY.toFixed(1)}" r="4.2" fill="${SET_GRADIENTS[gKey][0]}"/>`;
    if (i < 3) {
      const labelY = Math.max(16, (baseY + peakY) * 0.5 - 3);
      const pillW = Math.max(58, l.label.length * 6.8 + 14);
      pathsHtml += `<g transform="translate(${cx.toFixed(1)}, ${labelY.toFixed(1)})"><rect x="${(-pillW / 2).toFixed(1)}" y="-10" width="${pillW.toFixed(1)}" height="18" rx="9" fill="rgba(10,14,24,0.94)" stroke="${SET_GRADIENTS[gKey][1]}" stroke-width="1.2"/><text x="0" y="2.5" text-anchor="middle" fill="#f3f6fd" font-family="JetBrains Mono, monospace" font-size="9" font-weight="800">${l.label}</text></g>`;
    }
  });

  svg.innerHTML = defsHtml + pathsHtml;
  layer.appendChild(svg);
}