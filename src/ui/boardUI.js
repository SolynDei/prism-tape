import { getCardDef, getCardSets, isHybridCard, getCardFilterBadge, SET_META, RARITY_META, rankIdx, rankLabel } from '../data/cards.js';
import { getCardModDef, renderModIconSvg } from '../data/cardMods.js';
import { renderHardwareIconSvg } from '../data/hardware.js';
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

export function renderCardTitleHtml(def) {
  if (!def) return '';
  if (isHybridCard(def) && def.colorA && def.colorB) {
    return `<span class="hyb-title-split"><span class="hyb-title-a" style="color:${def.colorA};">Hibri</span><span class="hyb-title-b" style="color:${def.colorB};">da</span></span>`;
  }
  return def.name;
}

export function renderCardDescriptionHtml(def, r = 0) {
  if (!def) return '';
  if (typeof def.splitParts === 'function') {
    const [pA, pB] = def.splitParts(r);
    return `
      <div class="hyb-split-desc">
        <div class="hyb-desc-half" style="--hyb-c:${pA.color}; color:${pA.color};">
          <span class="hyb-half-head">[${pA.setCode} · ${pA.cardName}]</span>
          <span class="hyb-half-body">${formatRarityTokens(pA.rawHtml)}</span>
        </div>
        <div class="hyb-desc-half" style="--hyb-c:${pB.color}; color:${pB.color};">
          <span class="hyb-half-head">[${pB.setCode} · ${pB.cardName}]</span>
          <span class="hyb-half-body">${formatRarityTokens(pB.rawHtml)}</span>
        </div>
      </div>
    `;
  }
  const raw = typeof def.desc === 'function' ? def.desc(r) : String(def.desc || '');
  return formatPrismDescription(raw);
}

function resolvePowerReadout(def, cardInstance, r, liveStats) {
  const bs = cardInstance?.bonusStats || { base: 0, hits: 0, mult: 0 };
  const effBase = def.base[r] + (bs.base || 0);
  const effHits = Math.max(0, def.hits[r] + (bs.hits || 0));
  const isAttack = def.type === 'SIGNAL' || effBase > 0;
  if (liveStats?.isBlocked) return { mainText: 'BLOQ', multText: 'x0.0', dmgState: 'debuffed', multState: 'debuffed' };

  if (!isAttack) {
    const label = liveStats?.filterBadge || getCardFilterBadge(def, r, false);
    const trig = liveStats?.triggers || 1;
    return { mainText: label, multText: trig > 1 ? `x${trig} ACT` : def.type, dmgState: 'filter', multState: trig > 1 ? 'buffed' : 'base' };
  }

  const baseDmg = Math.round(effBase * Math.max(1, effHits) * (1 + (bs.mult || 0)));
  const rawBaseDmg = def.base[r] * def.hits[r];
  const dmg = liveStats ? (liveStats.damage ?? liveStats.totalDamage ?? baseDmg) : baseDmg;
  const mult = liveStats ? (liveStats.mult ?? (1 + (bs.mult || 0))) : (1 + (bs.mult || 0));
  const multStr = `x${mult >= 10 ? mult.toFixed(1) : mult.toFixed(2).replace(/\.00$/, '.0')}`;

  return {
    mainText: formatCompactNum(dmg), multText: multStr,
    dmgState: dmg > rawBaseDmg ? 'buffed' : dmg < rawBaseDmg ? 'debuffed' : 'base',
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

  const readout = resolvePowerReadout(def, cardInstance, rankIdx(cardInstance.rank), liveStats);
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
  const hybrid = isHybridCard(def);
  const rarity = hybrid ? 0 : (cardInstance.rarity || def.rarity || 1);
  const cardSets = getCardSets(def);
  const mods = (cardInstance.mods || []).map((id) => getCardModDef(id)).filter(Boolean);
  const el = document.createElement('div');
  el.className = `tape-card set-${def.set} ${hybrid ? 'rarity-hybrid' : `rarity-${rarity}`} mode-${mode} rank-${cardInstance.rank}${hybrid ? ' is-hybrid' : ''}${mods.length ? ' has-mods' : ''}`;
  el.dataset.set = def.set; el.dataset.rarity = hybrid ? 'hybrid' : rarity; el.dataset.cardId = def.id;
  if (hybrid && def.colorA && def.colorB) {
    el.style.setProperty('--set-c1', def.colorA);
    el.style.setProperty('--set-c2', def.colorB);
  }

  if (cardInstance.justMerged) { el.classList.add('merged-anim'); cardInstance.justMerged = false; }

  const posBadges = def.tags.filter((t) => t === 'INTRO' || t === 'OUTRO').map((t) => `<span class="tag tag-${t.toLowerCase()}">${t}</span>`).join('');
  const setBadgesHtml = cardSets.map((s) => `<span class="card-set-badge set-badge-${s}">${getSetEmblemSvg(s)}<span>${SET_META[s]?.code || s}</span></span>`).join('');
  const modSealsHtml = mods.length
    ? `<div class="card-mod-seals">${mods.map((m) => `<span class="card-mod-seal" style="--mod-c:${m.accent};" title="${m.name}">${renderModIconSvg(m.id, 'card-seal-svg')}</span>`).join('')}</div>`
    : '';
  const tierLeftHtml = hybrid
    ? `<div class="hybrid-tier-badge" title="Categoria Especial: Fusion Hibrida (sin estrellas)">${UI_ICONS.hybrid}<span>HIBRIDA</span></div>`
    : `<div class="rarity-stars-wrap" title="Rareza ${rarity} (${RARITY_META[rarity].label})">${renderRarityStarsSvg(rarity)}</div>`;
  const showDesc = mode === 'shop' || mode === 'catalog';
  const rankHtml = `${rankLabel(cardInstance.rank)}${cardInstance.rank >= 4 ? ` ${UI_ICONS.star4}` : ''}`;
  const readout = resolvePowerReadout(def, cardInstance, r, liveStats);
  const arcUid = _arcUid++;

  el.innerHTML = `
    <div class="card-base-png" aria-hidden="true"></div>
    <div class="card-fx-layer" aria-hidden="true"></div>
    <div class="card-content">
      <div class="cassette-strip">
        ${tierLeftHtml}
        <div class="strip-right-group">
          ${showCost ? `<span class="card-cost-pill">${def.cost} CR</span>` : ''}
          <span class="card-rank-badge">${rankHtml}</span>
        </div>
      </div>
      ${modSealsHtml}
      <div class="card-icon-stage">${getCardIconSvg(def.id, def.set)}</div>
      <div class="card-header-block">
        <div class="card-name">${renderCardTitleHtml(def)}</div>
        <div class="card-meta-row">
          ${setBadgesHtml}
          <span class="card-type-pill">${def.type}</span>
          ${posBadges}
        </div>
      </div>
      ${showDesc ? `<div class="card-desc">${renderCardDescriptionHtml(def, r)}</div>` : ''}
      <div class="card-power-arc" data-readout-key="${readout.mainText}|${readout.multText}">
        ${buildCurvedPowerArcSvg(arcUid, readout)}
      </div>
    </div>
  `;
  return el;
}

export function buildCardTooltipHtml(cardInstance, liveStats = null, { slotHardware = [] } = {}) {
  const def = getCardDef(cardInstance.cardId); if (!def) return '';
  const r = rankIdx(cardInstance.rank);
  const hybrid = isHybridCard(def);
  const rarity = hybrid ? 0 : (cardInstance.rarity || def.rarity || 1);
  const rMeta = RARITY_META[rarity] || RARITY_META[1];
  const cardSets = getCardSets(def);
  const bs = cardInstance.bonusStats || { base: 0, hits: 0, mult: 0 };
  const mods = (cardInstance.mods || []).map((id) => getCardModDef(id)).filter(Boolean);
  const isAttack = def.type === 'SIGNAL' || (def.base[0] + (bs.base || 0)) > 0;

  const mkStrip = isAttack
    ? [0, 1, 2].map((idx) => {
        const lbl = ['MK.I', 'MK.II', 'MK.III'][idx];
        const active = (cardInstance.rank - 1) === idx || (cardInstance.rank >= 4 && idx === 2);
        return `<span class="tt-mk-pill ${active ? 'active' : ''}">${lbl}: ${def.base[idx] + (bs.base || 0)}x${def.hits[idx] + (bs.hits || 0)}</span>`;
      }).join('')
    : `<span class="tt-mk-pill active">${rankLabel(cardInstance.rank)}${cardInstance.rank >= 4 ? ' (Doble Disparo)' : ''}</span>`;

  const liveBanner = (liveStats && isAttack && !liveStats.isBlocked)
    ? `<div class="tt-live-row"><span>DANO REAL: <strong>${formatCompactNum(liveStats.totalDamage ?? liveStats.damage ?? 0)} LM</strong></span><span>MULT: <strong>x${(liveStats.mult ?? 1).toFixed(2)}</strong></span><span>${liveStats.hits} Hits${liveStats.triggers > 1 ? ` x${liveStats.triggers}` : ''}</span></div>`
    : '';

  const bonusParts = [];
  if (bs.base) bonusParts.push(`${bs.base > 0 ? '+' : ''}${bs.base} Base`);
  if (bs.hits) bonusParts.push(`${bs.hits > 0 ? '+' : ''}${bs.hits} Hits`);
  if (bs.mult) bonusParts.push(`${bs.mult > 0 ? '+' : ''}${Math.round(bs.mult * 100)}% Mult`);
  const bonusRow = bonusParts.length ? `<div class="tt-live-row"><span>BONOS CARTA: <strong>${bonusParts.join(' · ')}</strong></span></div>` : '';

  const modsHtml = mods.length
    ? `<div class="tt-mods-box"><div class="tt-section-kicker">GRABADOS EN ESTA CARTA</div>${mods.map((m) => `<div class="tt-mod-line"><span class="tt-mod-seal-badge" style="--mod-c:${m.accent};">${renderModIconSvg(m.id, 'tt-mod-svg')}</span><div class="tt-mod-text"><strong style="color:${m.accent};">${m.name}</strong><span>${formatPrismDescription(m.desc)}</span></div></div>`).join('')}</div>`
    : '';

  const hwHtml = Array.isArray(slotHardware) && slotHardware.length
    ? `<div class="tt-mods-box tt-hw-box"><div class="tt-section-kicker">MEJORAS DE HARDWARE EN ESTE SLOT</div>${slotHardware.map((h) => `<div class="tt-mod-line"><span class="tt-mod-seal-badge" style="--mod-c:${h.accent};">${renderHardwareIconSvg(h.id, 'tt-mod-svg')}</span><div class="tt-mod-text"><strong style="color:${h.accent};">${h.name} (${h.code})</strong><span>${formatPrismDescription(h.desc)}</span></div></div>`).join('')}</div>`
    : '';

  const setBadgesHtml = cardSets.map((s) => `<span class="card-set-badge set-badge-${s}">${getSetEmblemSvg(s)}<span>${SET_META[s]?.label || s}</span></span>`).join('');
  const tierTagHtml = hybrid
    ? `<span class="tt-rarity-tag tt-r-hybrid">${UI_ICONS.hybrid}<span>FUSION HIBRIDA</span></span>`
    : `<span class="tt-rarity-tag tt-r-${rarity}">${renderRarityStarsSvg(rarity)}<span>${rMeta.label}</span></span>`;

  const mergeHint = def.tags.includes('PATCH')
    ? `Arrastra sobre una cinta ${def.params.targetRank === 1 ? 'MK.I' : 'MK.II'} (normal o Hibrida) para mejorarla.`
    : def.id === 'mirror_dub'
      ? 'Al iniciar combate se transforma en la cinta a su izquierda usando el rango MK de Mirror Dub.'
      : hybrid
        ? 'Carta Hibrida (max 2 efectos): sube a MK.II+ solo con otra Hibrida identica al mismo MK o con Parches.'
        : (cardInstance.rank || 1) === 1
          ? 'En MK.I: arrastra sobre copia identica para MK.II, o sobre otra MK.I de set distinto para crear una Hibrida.'
          : 'En MK.II+: solo se fusiona con otra copia exacta al mismo MK (o mejora con Gold Master Patch).';

  const iconStyle = hybrid && def.colorA && def.colorB ? ` style="--set-c1:${def.colorA};--set-c2:${def.colorB};"` : '';
  const barStyle = hybrid && def.colorA && def.colorB
    ? ` style="background:linear-gradient(90deg, ${def.colorA} 0%, ${def.colorA} 50%, ${def.colorB} 50%, ${def.colorB} 100%);"`
    : '';

  return `
    <div class="tt-bar ${hybrid ? 'tt-rarity-hybrid' : `tt-rarity-${rarity}`}"${barStyle}></div>
    <div class="tt-head">
      <div class="tt-icon"${iconStyle}>${getCardIconSvg(def.id, def.set)}</div>
      <div class="tt-titles">
        <div class="tt-name-row"><strong class="tt-name">${renderCardTitleHtml(def)}</strong><span class="card-rank-badge">${rankLabel(cardInstance.rank)}</span></div>
        <div class="tt-meta-row">${tierTagHtml}${setBadgesHtml}</div>
      </div>
    </div>
    ${liveBanner}
    ${bonusRow}
    <div class="tt-desc">${renderCardDescriptionHtml(def, r)}</div>
    ${modsHtml}
    ${hwHtml}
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
