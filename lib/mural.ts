import type { Text } from "./i18n";

/**
 * O mural inteiro sai de uma única peça: um quadrado com um quarto de círculo
 * apoiado em um dos cantos. O que muda de uma composição para outra é só a
 * rotação de cada peça.
 *
 * Quartos de volta: 0 = canto superior esquerdo, 1 = superior direito,
 * 2 = inferior direito, 3 = inferior esquerdo.
 */
export type Composition = {
  name: Text;
  turn: (col: number, row: number, seed: number) => number;
};

export function hash(col: number, row: number, seed: number) {
  let h = (col * 374761393 + row * 668265263 + seed * 1442695041) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export const chance: Composition = {
  name: { pt: "Acaso", en: "Chance" },
  turn: (c, r, seed) => Math.floor(hash(c, r, seed + 7) * 4),
};

export const compositions: Composition[] = [
  { name: { pt: "Discos", en: "Discs" }, turn: (c, r) => [2, 3, 1, 0][(c & 1) + (r & 1) * 2] },
  { name: { pt: "Escamas", en: "Scales" }, turn: (c, r) => ((c + r) & 1 ? 3 : 2) },
  { name: { pt: "Folhas", en: "Leaves" }, turn: (c, r) => ((c + r) & 1) + (r & 1 ? 2 : 0) },
  { name: { pt: "Ondas", en: "Waves" }, turn: (c, r) => (c & 1 ? 0 : 2) + (r & 2 ? 1 : 0) },
  { name: { pt: "Cata-ventos", en: "Pinwheels" }, turn: (c, r) => [1, 2, 0, 3][(c & 1) + (r & 1) * 2] },
  chance,
];

export type TileColors = { ground: string; disc: string; core: string | null };

const NIGHT = "#0d1226";
const DUSK = "#182452";
const COBALT = "#2750dc";
const SKY = "#a9c4f5";
const MOON = "#eef1f8";
const IPE = "#ffc02e";

/** As cores são fixas por peça, em blocos de 2×2 com algumas exceções. */
export function tileColors(col: number, row: number, seed: number): TileColors {
  const block = hash(col >> 1, row >> 1, seed);
  const own = hash(col, row, seed + 31);
  const pick = own < 0.24 ? hash(col, row, seed + 53) : block;
  const core = hash(col >> 1, row >> 1, seed + 97) < 0.45;

  if (pick < 0.32) return { ground: NIGHT, disc: COBALT, core: core ? NIGHT : null };
  if (pick < 0.52) return { ground: COBALT, disc: NIGHT, core: core ? SKY : null };
  if (pick < 0.68) return { ground: DUSK, disc: COBALT, core: core ? SKY : null };
  if (pick < 0.79) return { ground: NIGHT, disc: SKY, core: core ? COBALT : null };
  if (pick < 0.87) return { ground: COBALT, disc: MOON, core: core ? COBALT : null };
  if (pick < 0.94) return { ground: NIGHT, disc: DUSK, core: IPE };
  return { ground: COBALT, disc: IPE, core: null };
}
