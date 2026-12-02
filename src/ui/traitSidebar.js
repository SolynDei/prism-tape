import { SET_META, getCardDef, getCardSets } from '../data/cards.js';
import { getSetEmblemSvg } from './cardIcons.js';
import { formatPrismDescription } from './boardUI.js';

export const TFT_SET_DOCS = {
  relay: {
    color: '#5be2ff', color2: '#ff7cc8',
    tagline: 'Transferencia -> Siguiente SIGNAL',
    mechanic: 'Pasa dano plano y multiplicadores de izquierda a derecha hacia la siguiente carta SIGNAL. Escala multiplicativamente en cadena.',
    howToPlay: 'Coloca FILTER globales (Lumen Bias, Spectral Wash) al inicio, encadena Lead-In Beam, Overclock Relay y Optical Cascade en el centro y remata en Slot 06 con Prism Finale.',
    synergy: 'Cruza perfecto con GAIN (infla Optical Cascade antes de transferir todo su dano) y con Cabezales Lente Relevo o Dual.',
    tip: 'Cuantas mas cartas se activen antes de Prism Finale, mayor sera su multiplicador final.',
  },
  gain: {
    color: '#45ebd0', color2: '#6eb2ff',
    tagline: '+1 Lumen por cada Pulso (Hit)',
    mechanic: 'Cada punto de GAIN suma +1 de dano plano a CADA golpe individual de cualquier carta SIGNAL. Se reinicia cada ronda salvo fuentes permanentes.',
    howToPlay: 'Genera GAIN al inicio con Analog Amp, Deep Calibration y Pre-Amp Bus; multiplicalo con Harmonic Boost y Feedback Doubler; remata con multi-hit (Five-Track Array, Strobe Splitter).',
    synergy: 'Escala explosivamente con BANDWIDTH (+Pulsos globales) y con Cabezal Divisor Pulsos (+2 Hits).',
    tip: 'Juega Deep Calibration desde pistas tempranas para acumular GAIN permanente toda la partida.',
  },
  loop: {
    color: '#a77dff', color2: '#4ceeff',
    tagline: 'CHARGE (+10%/carga) y Re-disparo',
    mechanic: 'Las cargas CHARGE otorgan +10% (o mas con Voltage Multiplier) a la siguiente SIGNAL y se consumen al atacar. Auto-Rewind repite la carta a su derecha hasta 99 veces.',
    howToPlay: 'Apila FILTER generadores de CHARGE y coloca Auto-Rewind justo a la izquierda de tu mejor generador o de otro Auto-Rewind; remata al final con Supernova Head.',
    synergy: 'Con fusion manual puedes dejar dos Auto-Rewind MK.I seguidos para multiplicar triggers en cascada.',
    tip: 'Flash Discharge conserva parte del CHARGE al atacar, ideal como puente intermedio.',
  },
  sync: {
    color: '#ff9c52', color2: '#ff62b0',
    tagline: 'Cadena contigua -> Remate OUTRO',
    mechanic: 'Sync Clock abre la cadena SYNC. Cada carta SIGNAL adyacente a su derecha mantiene viva la cadena y suma cargas SYNC. Un hueco vacio o un FILTER rompe la cadena.',
    howToPlay: 'Coloca Sync Clock al inicio, pega Link Relay A/B y Bridge Deck sin huecos ni filtros en medio, y pon Master Out en el ultimo slot [OUTRO].',
    synergy: 'Usa Daisy Booster o el Cabezal Ancla SYNC para meter cartas FILTER sin romper la cadena.',
    tip: 'Usa las lineas SVG en hover para comprobar que ningun hueco corte tu cadena SYNC.',
  },
  scrap: {
    color: '#ff8e52', color2: '#4be2f2',
    tagline: 'Vender [SCRAP] -> +Pulsos globales',
    mechanic: 'Al vender cintas [SCRAP] en EJECT obtienes BANDWIDTH permanente. Cada 10 de BANDWIDTH otorga +1 Pulso (Hit) adicional a TODAS tus cartas SIGNAL toda la partida.',
    howToPlay: 'Compra Blank Reel y Chrome Cassette para reciclarlas en EJECT y subir tu contador permanente; combina con Echo Fire, Bitrate Converter e Infinite Tape.',
    synergy: 'Bitrate Converter transforma tu BANDWIDTH en GAIN masivo y multiplica tus golpes por tu propio dano plano.',
    tip: 'Fusionar una cinta [SCRAP] a MK.II antes de venderla otorga mas del doble de BANDWIDTH.',
  },
  dub: {
    color: '#ffd269', color2: '#c484ff',
    tagline: 'Evolucion al fusionar + [ECHO]',
    mechanic: 'Premia fusionar copias y repetir cartas con el mismo nombre. Raw Master evoluciona a Prism Master al fusionarse y cada Prism Master buffea a todas las copias de su mismo nombre.',
    howToPlay: 'Fusiona Raw Master y Duplicate Seed para fabricar varios Prism Master; colocalos en fila (o clona con Mirror Dub) y cierra con Chromatic Burn para absorber el dano [ECHO].',
    synergy: 'Re-Dub Bridge adopta el nombre [ECHO] de la carta a su izquierda y escala por fusiones totales.',
    tip: 'A veces conviene mantener 2 o 3 Prism Master en fila en lugar de fusionarlos todos.',
  },
  general: {
    color: '#93b4ff', color2: '#c5b3ff',
    tagline: 'Economia, Parches y Clonacion',
    mechanic: 'Cartas neutras compatibles con cualquier mazo: generan Creditos (Coin-Op Tape, Royalty Bonus), mejoran rangos (Parches) o clonan tu mejor carta (Mirror Dub).',
    howToPlay: 'Usa Cold Open para sobrevivir Pistas 1-3 y vendela en Acto II. Arrastra Splice Patch sobre MK.I y Gold Master Patch (4*) sobre MK.II.',
    synergy: 'Mirror Dub a la derecha de tu carta mas fuerte clona motores como Auto-Rewind, Optical Cascade o Prism Master.',
    tip: 'Vende tus 1* obsoletas en EJECT para financiar Cabezales Opticos en Tienda.',
  },
};

export function collectOwnedSets(run) {
  const counts = {};
  if (!run) return [];
  const scan = (arr, isDeck) => {
    (arr || []).forEach((inst) => {
      if (!inst) return;
      const def = getCardDef(inst.cardId);
      if (!def) return;
      for (const setKey of getCardSets(def)) {
        if (!counts[setKey]) counts[setKey] = { set: setKey, deck: 0, bench: 0 };
        if (isDeck) counts[setKey].deck += 1;
        else counts[setKey].bench += 1;
      }
    });
  };
  scan(run.deck, true);
  scan(run.bench, false);
  return Object.values(counts).sort((a, b) => (b.deck - a.deck) || ((b.deck + b.bench) - (a.deck + a.bench)));
}

let _popoverEl = null;
let _hideTimer = null;
function ensurePopover() { if (!_popoverEl) _popoverEl = document.getElementById('trait-popover'); return _popoverEl; }

export function hideTraitPopover() {
  clearTimeout(_hideTimer);
  const pop = ensurePopover();
  if (pop) pop.classList.remove('visible');
}

function showTraitPopover(anchorEl, setKey, counts) {
  const pop = ensurePopover();
  const doc = TFT_SET_DOCS[setKey], meta = SET_META[setKey];
  if (!pop || !doc || !meta) return;
  clearTimeout(_hideTimer);
  pop.style.setProperty('--tr-c1', doc.color);
  pop.style.setProperty('--tr-c2', doc.color2);
  pop.innerHTML = `
    <div class="tp-head">
      <div class="tp-emblem">${getSetEmblemSvg(setKey)}</div>
      <div class="tp-titles"><strong>${meta.label}</strong><span>${doc.tagline}</span></div>
      <span class="tag">${counts.deck} DECK / ${counts.deck + counts.bench} TOT</span>
    </div>
    <div class="tp-block"><div class="tp-label">QUE HACE</div><p>${formatPrismDescription(doc.mechanic)}</p></div>
    <div class="tp-block"><div class="tp-label">COMO JUGARLO</div><p>${formatPrismDescription(doc.howToPlay)}</p></div>
    <div class="tp-block"><div class="tp-label">SINERGIAS</div><p>${formatPrismDescription(doc.synergy)}</p></div>
    <div class="tp-tip"><strong>TIP:</strong> ${formatPrismDescription(doc.tip)}</div>
  `;
  pop.classList.add('visible');
  const rect = anchorEl.getBoundingClientRect();
  const popW = pop.offsetWidth || 340, popH = pop.offsetHeight || 290;
  const onRightSide = rect.left > window.innerWidth * 0.45;
  const targetLeft = onRightSide
    ? Math.max(12, rect.left - popW - 12)
    : Math.min(window.innerWidth - popW - 12, rect.right + 12);
  pop.style.left = `${Math.round(targetLeft)}px`;
  pop.style.top = `${Math.round(Math.max(12, Math.min(window.innerHeight - popH - 12, rect.top - 10)))}px`;
}

export function renderTraitSidebar(containerEl, run) {
  if (!containerEl || !run) return;
  const items = collectOwnedSets(run);
  if (!items.length) { containerEl.innerHTML = `<div class="trait-empty">Sin cintas activas</div>`; return; }

  containerEl.innerHTML = `<div class="trait-sidebar-title">ARQUETIPOS ACTIVOS</div>`;
  for (const item of items) {
    const meta = SET_META[item.set], doc = TFT_SET_DOCS[item.set] || TFT_SET_DOCS.general;
    const pill = document.createElement('div');
    pill.className = `trait-pill ${item.deck > 0 ? 'active-in-deck' : 'bench-only'}`;
    pill.style.setProperty('--tr-c1', doc.color);
    pill.style.setProperty('--tr-c2', doc.color2);
    pill.innerHTML = `
      <div class="trait-hex">${getSetEmblemSvg(item.set)}</div>
      <div class="trait-info">
        <div class="trait-name-row"><span class="trait-name">${meta.label}</span><span class="trait-count">${item.deck}</span></div>
        <div class="trait-sub">${doc.tagline}</div>
      </div>
    `;
    pill.addEventListener('mouseenter', () => showTraitPopover(pill, item.set, item));
    pill.addEventListener('mouseleave', () => { _hideTimer = setTimeout(hideTraitPopover, 80); });
    containerEl.appendChild(pill);
  }
}