import { store, $ } from '../state/gameStore.js';
import { getHardwareDef } from '../data/hardware.js';

function getCurrentBwDivisor(run) {
  let div = 10;
  for (const hwId of (run?.hardware || [])) {
    const hw = getHardwareDef(hwId);
    if (hw && typeof hw.getBandwidthDivisor === 'function') div = Math.min(div, hw.getBandwidthDivisor());
  }
  return div;
}

export const GLOSSARY_TERMS = [
  {
    key: 'GAIN',
    title: 'GAIN (Dano Plano por Pulso)',
    accent: '#45ebd0',
    desc: 'Cada punto de GAIN suma <strong>+1 Lumen plano a CADA golpe (pulso)</strong> de cualquier cinta SIGNAL. Se reinicia tras el combate salvo fuentes permanentes.',
    live: (run, snap) => {
      const cur = snap?.gain ?? run?.permGain ?? 0;
      const perm = run?.permGain ?? 0;
      return `Actual: <strong>+${cur} LM/pulso</strong> (Permanente: +${perm})`;
    },
  },
  {
    key: 'BW',
    title: 'BANDWIDTH / BW (Pulsos Globales)',
    accent: '#ff8e52',
    desc: 'Acumulado reciclando cintas [SCRAP] en EJECT o con filtros BW. Cada bloque de BW otorga <strong>+1 Pulso (Hit) adicional a TODAS tus cartas SIGNAL</strong>.',
    live: (run, snap) => {
      const div = snap?.bwDivisor || getCurrentBwDivisor(run);
      const cur = snap?.bandwidth ?? run?.permBandwidth ?? 0;
      const hits = Math.floor(cur / div);
      return `Actual: <strong>${cur} BW</strong> (cada ${div} = +1 Hit) -> <strong>+${hits} Pulsos globales</strong>`;
    },
  },
  {
    key: 'CHARGE',
    title: 'CHARGE (Multiplicador Acumulado)',
    accent: '#a77dff',
    desc: 'Cada carga de CHARGE otorga <strong>+10% multiplicador</strong> (mejorable con Voltage Multiplier) a la siguiente cinta SIGNAL, consumiendose al disparar salvo retencion.',
    live: (run, snap) => {
      const cur = snap?.charge ?? 0;
      return `Actual: <strong>${cur} CHARGE</strong> (+${cur * 10}% mult base al proximo SIGNAL)`;
    },
  },
  {
    key: 'SYNC',
    title: 'SYNC (Cadena Contigua)',
    accent: '#ff9c52',
    desc: 'Iniciada por Sync Clock o Ancla SYNC. Cada SIGNAL adyacente sin huecos ni filtros mantiene viva la cadena y escala rematadores [OUTRO] como Master Out.',
    live: (run, snap) => {
      const cur = snap?.sync ?? 0;
      return `Actual: <strong>${cur} cargas SYNC</strong> (+${Math.floor(cur / 3)} hits potenciales en Master Out)`;
    },
  },
  {
    key: 'ECHO',
    title: '[ECHO] (Resonancia de Copias)',
    accent: '#ffd269',
    desc: 'Las cintas [ECHO] potencian a otras cartas con el mismo nombre o set y alimentan el pozo de dano ECHO absorbido por rematadores como Chromatic Burn.',
    live: (run) => `Fusiones en esta run: <strong>${run?.totalMerges || 0}</strong>`,
  },
  {
    key: 'INTRO',
    title: '[INTRO] y [OUTRO]',
    accent: '#5be2ff',
    desc: '<strong>[INTRO]</strong> se activa en el primer slot (Slot 01). <strong>[OUTRO]</strong> se activa en la ultima cinta ocupada del Deck. Pueden forzarse con Cabezales o Etiquetas.',
    live: () => 'Tip: Coloca buffers [INTRO] al inicio y rematadores [OUTRO] al final.',
  },
  {
    key: 'HYBRID',
    title: 'FUSION HIBRIDA (Cruce de Sets)',
    accent: '#ff7cc8',
    desc: 'Arrastra una cinta base de un Set sobre una de otro Set distinto para forjar una <strong>Carta Hibrida MK.I</strong> que pertenece a ambos sets. Solo sube de MK fusionandola con otra copia identica o con Parches.',
    live: (run) => `Sets activos en esta run: <strong>${(run?.enabledSets || []).map((s) => s.toUpperCase()).join(' + ') || '—'}</strong>`,
  },
];

const GLOSSARY_MAP = Object.fromEntries(GLOSSARY_TERMS.map((t) => [t.key, t]));

let _liveSnap = null;
export function setGlossaryCombatSnapshot(snap) { _liveSnap = snap; }

export function showGlossaryTooltip(anchorEl, termKey) {
  const term = GLOSSARY_MAP[termKey];
  const tip = $('glossary-tooltip');
  if (!term || !tip || !anchorEl) return;

  const liveText = term.live ? term.live(store.run, store.currentScene === 'combat' ? _liveSnap : null) : '';
  tip.style.setProperty('--gl-c', term.accent);
  tip.innerHTML = `
    <div class="gl-tip-title">${term.title}</div>
    <div class="gl-tip-desc">${term.desc}</div>
    ${liveText ? `<div class="gl-tip-live">${liveText}</div>` : ''}
  `;
  tip.classList.add('visible');
  tip.setAttribute('aria-hidden', 'false');

  const rect = anchorEl.getBoundingClientRect();
  const w = tip.offsetWidth || 300, h = tip.offsetHeight || 110, m = 10;
  let left = rect.left + rect.width * 0.5 - w * 0.5;
  left = Math.max(m, Math.min(window.innerWidth - w - m, left));
  let top = rect.bottom + 8;
  if (top + h > window.innerHeight - m) top = Math.max(m, rect.top - h - 8);
  tip.style.left = `${Math.round(left)}px`;
  tip.style.top = `${Math.round(top)}px`;
}

export function hideGlossaryTooltip() {
  const tip = $('glossary-tooltip');
  if (!tip) return;
  tip.classList.remove('visible');
  tip.setAttribute('aria-hidden', 'true');
}

export function bindGlossaryBadges(rootEl = document) {
  rootEl.querySelectorAll('[data-glossary]').forEach((el) => {
    if (el.dataset.glossaryBound) return;
    el.dataset.glossaryBound = '1';
    el.addEventListener('mouseenter', () => showGlossaryTooltip(el, el.dataset.glossary));
    el.addEventListener('mouseleave', hideGlossaryTooltip);
  });
}

export function renderQuickGlossaryPopover() {
  const pop = $('quick-glossary-popover');
  const body = $('quick-glossary-body');
  if (!pop || !body) return;
  const run = store.run;
  const snap = store.currentScene === 'combat' ? _liveSnap : null;

  body.innerHTML = `
    <div class="qg-formula-box">
      <span class="qg-formula-label">FORMULA UNIVERSAL DE COMBATE</span>
      <code>(Base + Plano + GAIN) × Pulsos × (1 + Mult)</code>
    </div>
    <div class="qg-terms-list">
      ${GLOSSARY_TERMS.map((t) => `
        <div class="qg-term-item" style="--gl-c:${t.accent};">
          <div class="qg-term-head">
            <strong class="qg-term-name">${t.title}</strong>
          </div>
          <div class="qg-term-desc">${t.desc}</div>
          ${t.live ? `<div class="qg-term-live">${t.live(run, snap)}</div>` : ''}
        </div>
      `).join('')}
    </div>
  `;
}

export function toggleQuickGlossary(forceState = null) {
  const pop = $('quick-glossary-popover');
  if (!pop) return;
  const willOpen = forceState !== null ? Boolean(forceState) : !pop.classList.contains('open');
  if (willOpen) {
    renderQuickGlossaryPopover();
    pop.classList.add('open');
    pop.setAttribute('aria-hidden', 'false');
  } else {
    pop.classList.remove('open');
    pop.setAttribute('aria-hidden', 'true');
  }
}

export function initGlossaryBindings() {
  document.querySelectorAll('.btn-quick-glossary').forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      store.audio?.playUI('snap');
      toggleQuickGlossary();
    };
  });
  const closeBtn = $('quick-glossary-close');
  if (closeBtn) closeBtn.onclick = () => toggleQuickGlossary(false);

  document.addEventListener('click', (e) => {
    const pop = $('quick-glossary-popover');
    if (pop?.classList.contains('open') && !pop.contains(e.target) && !e.target.closest('.btn-quick-glossary')) {
      toggleQuickGlossary(false);
    }
  });
  bindGlossaryBadges(document);
}
