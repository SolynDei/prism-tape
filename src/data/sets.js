export const RARITY_META = {
  1: { label: 'Comun',      stars: 1, key: 'green',  color: '#4ade80' },
  2: { label: 'Poco Comun', stars: 2, key: 'blue',   color: '#38bdf8' },
  3: { label: 'Epica',      stars: 3, key: 'purple', color: '#c084fc' },
  4: { label: 'Legendaria', stars: 4, key: 'yellow', color: '#facc15' },
};

export const SET_META = {
  general: { label: 'General / Deck', code: 'GEN', desc: 'Economia, parches de rango y clonacion optica' },
  relay:   { label: 'Prism Relay',    code: 'RLY', desc: 'Transferencia de senal y multiplicadores en cadena' },
  gain:    { label: 'Amp Gain',       code: 'AMP', desc: 'Dano plano GAIN por cada pulso y multi-hit' },
  loop:    { label: 'Tape Loop',      code: 'LOP', desc: 'Cargas CHARGE y re-disparos exponenciales' },
  sync:    { label: 'Sync Chain',     code: 'SNC', desc: 'Sincronizacion contigua hacia el rematador OUTRO' },
  scrap:   { label: 'Magnetic Scrap', code: 'SCR', desc: 'Vender cintas para ganar BANDWIDTH (+Pulsos globales)' },
  dub:     { label: 'Master Dub',     code: 'DUB', desc: 'Sinergia al fusionar copias y eco por mismo nombre' },
};

export const SET_GUIDES = {
  relay: { how: 'Transfiere dano plano y multiplicadores a la siguiente SIGNAL. Coloca Lumen Bias o Spectral Wash al inicio, encadena Lead-In Beam / Overclock Relay / Optical Cascade y remata con Prism Finale.', tip: 'Combina muy bien con Amp Gain y el Cabezal Lente Relevo.' },
  gain:  { how: 'Acumula GAIN (+1 Lumen plano por cada pulso). Usa Analog Amp, Deep Calibration (permanente) y Feedback Doubler para disparar ataques multi-hit como Five-Track Array y Strobe Splitter.', tip: 'Busca Deep Calibration en pistas tempranas para construir un piso permanente.' },
  loop:  { how: 'Acumula CHARGE (+10% mult c/u al proximo SIGNAL) con cartas FILTER y multiplica sus activaciones en cascada usando Auto-Rewind (tope 99).', tip: 'Con fusion manual puedes dejar dos Auto-Rewind MK.I separados para multiplicar disparos.' },
  sync:  { how: 'Sync Clock inicia la cadena SYNC; las SIGNAL adyacentes a su derecha suman cargas sin romperse para detonar en Master Out en el slot OUTRO.', tip: 'El Cabezal Ancla SYNC mantiene viva tu cadena incluso si colocas un FILTER en medio.' },
  scrap: { how: 'Vende cintas [SCRAP] en EJECT para ganar BANDWIDTH permanente (+1 golpe global a todos tus ataques cada 10 BW).', tip: 'Bitrate Converter transforma tu BANDWIDTH acumulado en GAIN durante la ronda.' },
  dub:   { how: 'Arrastra copias iguales para fusionar y evolucionar Raw Master en Prism Master, o manten copias separadas para escalar [ECHO].', tip: 'Mirror Dub clona a su izquierda y tambien dispara sinergia [ECHO].' },
};

export const ALL_PLAYABLE_SETS = ['relay', 'gain', 'loop', 'sync', 'scrap', 'dub'];