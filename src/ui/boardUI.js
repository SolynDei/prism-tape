import { getCardDef, SET_META, RARITY_META, rankIdx, rankLabel } from '../data/cards.js';
import { getCardIconSvg, getSetEmblemSvg, renderRarityStarsSvg, UI_ICONS } from './cardIcons.js';
import { formatCompactNum } from '../engine/combat.js';

let _arcUid = 1;

const INLINE_STAR_SVG = '<svg class="inline-star-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1.8 L14.9 8.9 L22.4 9.5 L16.6 14.5 L18.4 22 L12 17.9 L5.6 22 L7.4 14.5 L1.6 9.5 L9.1 8.9 Z"/></svg>';

export function formatRarityTokens(rawHtml) {
  if (!rawHtml) return '';
  const parts = String(rawHtml).split(/(<[^>]+>)/g);
  for (let i = 0; i < parts.length; i++) {
    if (parts[i].startsWith('<')) continue;
    parts[i] = parts[i].replace(
      /\b([1-4])\*(\+?)/g,
      (_, n, plus) => `<span class="rarity-inline ri-${n}">${n}${INLINE_STAR_SVG}${plus}</span>`
    );
  }
  return parts.join('');
}

const KEYWORD_RULES = [
  { rx: /\b(CHARGE)\b/g, cls: 'kw-prism kw-loop' },
  { rx: /\b(SYNC)\b/g, cls: 'kw-prism kw-sync' },
  { rx: /\b(GAIN(?:\s+permanente)?)\b/g, cls: 'kw-prism kw-gain' },
  { rx: /\b(BANDWIDTH|BW)\b/g, cls: 'kw-prism kw-scrap' },
  { rx: /(\[ECHO\]|\bECHO\b)/g, cls: 'kw-prism kw-dub' },
  { rx: /(\[SCRAP\]|\bSCRAP\b)/g, cls: 'kw-prism kw-scrap' },
  { rx: /(\[INTRO\]|\bINTRO\b)/g, cls: 'kw-prism kw-intro' },
  { rx: /(\[OUTRO\]|\bOUTRO\b)/g, cls: 'kw-prism kw-outro' },
  { rx: /(\[PARCHE\]|Re-dispara|Relevo(?:\s+total)?|Inicia cadena|fusionarse|Duplica|Absorbe|SIGNAL|FILTER|MOD|Prism Master|Gold Master Patch|Splice Patch)/g, cls: 'kw-prism' },
];

export function formatPrismDescription(rawHtml) {
  const withStars = formatRarityTokens(rawHtml);
  const parts = withStars.split(/(<[^>]+>)/g);
  for (let i = 0; i < parts.length; i++) {
    if (parts[i].startsWith('<')) continue;
    let seg = parts[i];
    for (const rule of KEYWORD_RULES) seg = seg.replace(rule.rx, `<span class="${rule.cls}">$1</span>`);
    parts[i] = seg;
  }
  return parts.join('');
}

function getBaseFilterBadge(def, r) {
  switch (def.id) {
    case 'lumen_bias': return `+${def.params.globalFlat[r]} LM`;
    case 'spectral_wash': return `+${Math.round(def.params.globalMult[r] * 100)}%`;
    case 'pre_amp_bus': return `+${def.params.onSignalGain[r]} GN`;
    case 'harmonic_boost': return `+${Math.round(def.params.amp[r] * 100)}% GN`;
    case 'feedback_doubler': return `x${(1 + def.params.multGain[r]).toFixed(2)} GN`;
    case 'static_charge':
    case 'capacitor_bank': return `+${def.params.charge[r]} CHG`;
    case 'signal_bus': return `+${def.params.onFilterCharge[r]} BUS`;
    case 'auto_rewind': return `+${def.params.extraTriggers[r]} REW`;
    case 'voltage_multiplier': return `+${Math.round(def.params.chargeStepBonus[r] * 100)}% CHG`;
    case 'daisy_booster': return `x${def.params.syncMult[r]} SNC`;
    case 'clock_directive': return `+${def.params.tempBw[r]} BW`;
    case 'bitrate_converter': return `${Math.round(def.params.convRatio[r] * 100)}% BW`;
    case 'smelt_deck': return `+${Math.round(def.params.dupMult[r] * 100)}% ECO`;
    case 'mirror_dub': return 'CLONE';
    default: return 'BUFF';
  }
}

function resolvePowerReadout(def, r, liveStats) {
  const isAttack = def.type === 'SIGNAL' || def.base[r] > 0;
  if (liveStats?.isBlocked) return { mainText: 'BLOQ', multText: 'x0.0', dmgState: 'debuffed', multState: 'debuffed' };

  if (!isAttack) {
    const label = liveStats?.filterBadge || (def.tags.includes('PATCH') ? (def.params?.targetRank === 1 ? 'MK.I->II' : 'MK.II->III') : getBaseFilterBadge(def, r));
    const trig = liveStats?.triggers || 1;
    return { mainText: label, multText: trig > 1 ? `x${trig} ACT` : def.type, dmgState: 'filter', multState: trig > 1 ? 'buffed' : 'base' };
  }

  const baseDmg = def.base[r] * def.hits[r];
  const dmg = liveStats ? (liveStats.damage ?? liveStats.totalDamage ?? baseDmg) : baseDmg;
  const mult = liveStats ? (liveStats.mult ?? 1) : 1;
  const multStr = `x${mult >= 10 ? mult.toFixed(1) : mult.toFixed(2).replace(/\.00$/, '.0')}`;

  return {
    mainText: formatCompactNum(dmg), multText: multStr,
    dmgState: dmg > baseDmg ? 'buffed' : dmg < baseDmg ? 'debuffed' : 'base',
    multState: mult > 1.01 ? 'buffed' : mult < 0.99 ? 'debuffed' : 'base',
  };
}

function getArcMainFontSize(mainText) {
  if (mainText.length >= 8) return 14.5;
  if (mainText.length >= 6) return 16.5;
  return 19;
}

function buildCurvedPowerArcSvg(uid, { mainText, multText, dmgState, multState }) {
  const pTop = `arcTop_${uid}`, pBot = `arcBot_${uid}`, gRim = `arcRim_${uid}`;
  const mainSize = getArcMainFontSize(mainText);

  return `
    <svg class="power-arc-svg dmg-${dmgState} mult-${multState}" viewBox="0 0 180 62" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <path id="${pTop}" d="M 12,38 Q 90,26 168,38" />
        <path id="${pBot}" d="M 24,55 Q 90,46 156,55" />
        <linearGradient id="${gRim}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="var(--set-c1, #5be2ff)" />
          <stop offset="50%" stop-color="#ffffff" />
          <stop offset="100%" stop-color="var(--set-c2, #ff7cc8)" />
        </linearGradient>
      </defs>
      <path class="arc-plate" d="M 6,59 Q 90,47 174,59 L 169,13 Q 90,0 11,13 Z" />
      <path class="arc-crest-line" d="M 12,13 Q 90,1 168,13" stroke="url(#${gRim})" />
      <text class="arc-dmg-text" font-size="${mainSize}"><textPath href="#${pTop}" startOffset="50%" text-anchor="middle">${mainText}</textPath></text>
      <text class="arc-mult-text" font-size="11.5"><textPath href="#${pBot}" startOffset="50%" text-anchor="middle">${multText}</textPath></text>
    </svg>
  `;
}

export function updateCardPowerArc(cardEl, cardInstance, liveStats) {
  if (!cardEl || !cardInstance) return;
  const def = getCardDef(liveStats?.effectiveCardId || cardInstance.cardId); if (!def) return;
  const arcBox = cardEl.querySelector('.card-power-arc'); if (!arcBox) return;

  const readout = resolvePowerReadout(def, rankIdx(cardInstance.rank), liveStats);
  const nextKey = `${readout.mainText}|${readout.multText}`;
  if (arcBox.dataset.readoutKey === nextKey) return;

  arcBox.dataset.readoutKey = nextKey;
  const dmgPath = arcBox.querySelector('.arc-dmg-text textPath');
  const multPath = arcBox.querySelector('.arc-mult-text textPath');
  const dmgTextEl = arcBox.querySelector('.arc-dmg-text');
  const svgEl = arcBox.querySelector('.power-arc-svg');

  if (dmgPath) dmgPath.textContent = readout.mainText;
  if (multPath) multPath.textContent = readout.multText;
  if (dmgTextEl) dmgTextEl.setAttribute('font-size', String(getArcMainFontSize(readout.mainText)));
  if (svgEl) {
    svgEl.classList.remove('dmg-base', 'dmg-buffed', 'dmg-debuffed', 'dmg-filter', 'mult-base', 'mult-buffed', 'mult-debuffed');
    svgEl.classList.add(`dmg-${readout.dmgState}`, `mult-${readout.multState}`);
  }
  arcBox.classList.remove('arc-stat-flash');
  void arcBox.offsetWidth;
  arcBox.classList.add('arc-stat-flash');
}

export function buildCardElement(cardInstance, { mode = 'shop', showCost = false, liveStats = null } = {}) {
  const def = getCardDef(cardInstance.cardId);
  const r = rankIdx(cardInstance.rank);
  const rarity = cardInstance.rarity || def.rarity || 1;
  const el = document.createElement('div');
  el.className = `tape-card set-${def.set} rarity-${rarity} mode-${mode} rank-${cardInstance.rank}`;
  el.dataset.set = def.set; el.dataset.rarity = rarity; el.dataset.cardId = def.id;

  if (cardInstance.justMerged) { el.classList.add('merged-anim'); cardInstance.justMerged = false; }

  const posBadges = def.tags.filter((t) => t === 'INTRO' || t === 'OUTRO').map((t) => `<span class="tag tag-${t.toLowerCase()}">${t}</span>`).join('');
  const showDesc = mode === 'shop' || mode === 'catalog';
  const rankHtml = `${rankLabel(cardInstance.rank)}${cardInstance.rank >= 4 ? ` ${UI_ICONS.star4}` : ''}`;
  const readout = resolvePowerReadout(def, r, liveStats);
  const arcUid = _arcUid++;

  el.innerHTML = `
    <div class="card-base-png" aria-hidden="true"></div>
    <div class="card-fx-layer" aria-hidden="true"></div>
    <div class="card-content">
      <div class="cassette-strip">
        <div class="rarity-stars-wrap" title="Rareza ${rarity} (${RARITY_META[rarity].label})">${renderRarityStarsSvg(rarity)}</div>
        <div class="strip-right-group">
          ${showCost ? `<span class="card-cost-pill">${def.cost} CR</span>` : ''}
          <span class="card-rank-badge">${rankHtml}</span>
        </div>
      </div>
      <div class="card-icon-stage">${getCardIconSvg(def.id, def.set)}</div>
      <div class="card-header-block">
        <div class="card-name">${def.name}</div>
        <div class="card-meta-row">
          <span class="card-set-badge set-badge-${def.set}">${getSetEmblemSvg(def.set)}<span>${SET_META[def.set].code}</span></span>
          <span class="card-type-pill">${def.type}</span>
          ${posBadges}
        </div>
      </div>
      ${showDesc ? `<div class="card-desc">${formatPrismDescription(def.desc(r))}</div>` : ''}
      <div class="card-power-arc" data-readout-key="${readout.mainText}|${readout.multText}">
        ${buildCurvedPowerArcSvg(arcUid, readout)}
      </div>
    </div>
  `;
  return el;
}

export function buildCardTooltipHtml(cardInstance, liveStats = null) {
  const def = getCardDef(cardInstance.cardId); if (!def) return '';
  const r = rankIdx(cardInstance.rank), rarity = cardInstance.rarity || def.rarity || 1;
  const rMeta = RARITY_META[rarity], sMeta = SET_META[def.set];
  const isAttack = def.type === 'SIGNAL' || def.base[0] > 0;

  const mkStrip = isAttack
    ? [0, 1, 2].map((idx) => {
        const lbl = ['MK.I', 'MK.II', 'MK.III'][idx];
        const active = (cardInstance.rank - 1) === idx || (cardInstance.rank >= 4 && idx === 2);
        return `<span class="tt-mk-pill ${active ? 'active' : ''}">${lbl}: ${def.base[idx]}x${def.hits[idx]}</span>`;
      }).join('')
    : `<span class="tt-mk-pill active">${rankLabel(cardInstance.rank)}${cardInstance.rank >= 4 ? ' (Doble Disparo)' : ''}</span>`;

  const liveBanner = (liveStats && isAttack && !liveStats.isBlocked)
    ? `<div class="tt-live-row"><span>DANO REAL: <strong>${(liveStats.totalDamage ?? liveStats.damage ?? 0).toLocaleString()} LM</strong></span><span>MULT: <strong>x${(liveStats.mult ?? 1).toFixed(2)}</strong></span><span>${liveStats.hits} Hits${liveStats.triggers > 1 ? ` x${liveStats.triggers}` : ''}</span></div>`
    : '';

  const mergeHint = def.tags.includes('PATCH')
    ? `Arrastra sobre una cinta ${def.params.targetRank === 1 ? 'MK.I' : 'MK.II'} para mejorarla.`
    : 'Arrastra sobre una copia identica (misma rareza y MK) para fusionar.';

  return `
    <div class="tt-bar tt-rarity-${rarity}"></div>
    <div class="tt-head">
      <div class="tt-icon">${getCardIconSvg(def.id, def.set)}</div>
      <div class="tt-titles">
        <div class="tt-name-row"><strong class="tt-name">${def.name}</strong><span class="card-rank-badge">${rankLabel(cardInstance.rank)}</span></div>
        <div class="tt-meta-row"><span class="tt-rarity-tag tt-r-${rarity}">${renderRarityStarsSvg(rarity)}<span>${rMeta.label}</span></span><span class="card-set-badge set-badge-${def.set}">${getSetEmblemSvg(def.set)}<span>${sMeta.label}</span></span></div>
      </div>
    </div>
    ${liveBanner}
    <div class="tt-desc">${formatPrismDescription(def.desc(r))}</div>
    <div class="tt-mk-row">${mkStrip}</div>
    <div class="tt-hint">${mergeHint}</div>
  `;
}

export function spawnFloatingPop(slotEl, text, setKey = 'general') {
  if (!slotEl) return;
  const pop = document.createElement('div');
  pop.className = `floating-pop pop-${setKey}`;
  pop.textContent = text;
  slotEl.appendChild(pop);
  setTimeout(() => pop.remove(), 980);
}