/**
 * Prototype data for the Part Search listing (PRD "Part Search E-Commerce Style Filtering").
 *
 * Category names follow ConnectED dev (8 Dec 2026): parent → child group → category → parts.
 * Part names and figure numbers were seen on ConnectED and Connect Portal. Brand, origin, material, product type and
 * the size range stand in for the PIM attributes the developer picks; they are demo values. Origin uses the ConnectED
 * values (Domestic, Global), and a part can have both, as FP7450 does on ConnectED.
 * Every count on the page is worked out from this list.
 */

import { CATALOG_DEMO_PARTS, type CatalogPartRow } from '../catalogDemoData';

export type PartSearchNode = {
  id: string;
  label: string;
  /** Tile image. When missing, the first part photo inside the node is used. */
  image?: string;
  children: PartSearchNode[];
};

export type PartSearchOrigin = 'Domestic' | 'Global';

export type PartSearchSizeRange = { min: number; max: number };

export type PartSearchPart = {
  id: string;
  /** Node ids from the parent down to the category, for example `['pipe-joining', 'grooved', 'couplings']`. */
  path: string[];
  figure: string;
  name: string;
  description: string;
  brand: string;
  productType: string;
  /** ConnectED "Source". A part can be both, for example FP7450 is "Domestic, Global". */
  origin: PartSearchOrigin[];
  material: string;
  /**
   * Nominal size range of this figure, in inches (ConnectED part page: "Nominal Size" and "145 sizes / variants").
   * `min === max` for a part that comes in one size.
   */
  sizes: PartSearchSizeRange;
  /** Real product photo. Every part has one: the listing never shows an empty image box. */
  image: string;
};

export type PartSearchFilterKey = 'brand' | 'productType' | 'origin' | 'material';

export const PART_SEARCH_FILTER_KEYS: readonly PartSearchFilterKey[] = ['brand', 'productType', 'origin', 'material'];

export type PartSearchFilters = Record<PartSearchFilterKey, string[]>;

export const EMPTY_PART_SEARCH_FILTERS: PartSearchFilters = { brand: [], productType: [], origin: [], material: [] };

const XR = '/assets/catalog/cross-reference';
const FT = '/assets/catalog/featured-tiles';
/** Product photos from asc-es.com product pages (8 Dec 2026). 292D has no page of its own and uses the 292 photo. */
const PS = '/assets/catalog/part-search';

function node(id: string, label: string, children: PartSearchNode[] = [], image?: string): PartSearchNode {
  return { id, label, children, image };
}

export const PART_SEARCH_TREE: PartSearchNode[] = [
  node('flow-control', 'Flow Control', [
    node('industrial-valves', 'Industrial Valves, Actuation and Controls', [
      node('check-valves', 'Check Valves'),
      node('instrumentation-valves', 'Instrumentation Valves'),
    ]),
    node('commercial-valves', 'Commercial and Residential Valves', [
      node('gate-valves', 'Gate Valves'),
      node('hose-valves', 'Hose Valves'),
    ]),
  ]),
  node('pipe-joining', 'Pipe Joining Systems', [
    node('grooved', 'Grooved', [node('couplings', 'Couplings'), node('fittings', 'Fittings', [], `${FT}/pipe-fittings-group.png`)]),
  ], `${FT}/pipe-fittings-group.png`),
  node('fire-protection', 'Fire Protection and Fabrication Products', [
    node('fp-grooved', 'Grooved', [node('fp-couplings', 'Fire-Rated Couplings'), node('fp-fittings', 'Fire-Rated Fittings')], `${FT}/groove-group.png`),
    node('flex-hoses', 'Flexible Sprinkler Hoses', [node('flex-drops', 'Flex Drops and Brackets')]),
    node('sprinklers', 'Sprinklers', [node('pendent-sprinklers', 'Pendent Sprinklers')]),
  ], `${FT}/groove-group.png`),
  node('support-systems', 'Support Systems', [
    node('pipe-hangers', 'Pipe Hangers and Supports', [node('structural-attachments', 'Structural Attachments')]),
  ]),
];

function part(
  path: string,
  figure: string,
  name: string,
  description: string,
  brand: string,
  productType: string,
  origin: 'Domestic' | 'Import' | 'Both',
  material: string,
  image: string,
): PartSearchPart {
  const id = figure.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return {
    id,
    path: path.split('/'),
    figure,
    name,
    description,
    brand,
    productType,
    origin: origin === 'Both' ? ['Domestic', 'Global'] : [origin === 'Import' ? 'Global' : 'Domestic'],
    material,
    sizes: PART_SIZES[figure] ?? demoSizeRange(id),
    image,
  };
}

/** Size ranges seen on ConnectED dev (8 Dec 2026); every other part gets a stable demo range. */
const PART_SIZES: Record<string, PartSearchSizeRange> = {
  '7061': { min: 1.25, max: 24 },
  FP7450: { min: 2, max: 8 },
  '0700000': { min: 2.5, max: 2.5 },
  'BKT-DPS': { min: 1, max: 1 },
  'SF-17': { min: 0.5, max: 0.5 },
};

const DEMO_SIZE_RANGES: PartSearchSizeRange[] = [
  { min: 2, max: 8 },
  { min: 1.25, max: 24 },
  { min: 0.5, max: 2 },
  { min: 2, max: 12 },
  { min: 1, max: 6 },
  { min: 0.25, max: 2 },
  { min: 2, max: 24 },
  { min: 0.5, max: 4 },
];

function demoSizeRange(id: string): PartSearchSizeRange {
  let hash = 0;
  for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) % 997;
  return DEMO_SIZE_RANGES[hash % DEMO_SIZE_RANGES.length];
}

const CHECK = 'flow-control/industrial-valves/check-valves';
const INSTR = 'flow-control/industrial-valves/instrumentation-valves';
const GATE = 'flow-control/commercial-valves/gate-valves';
const HOSE = 'flow-control/commercial-valves/hose-valves';
const COUP = 'pipe-joining/grooved/couplings';
const FIT = 'pipe-joining/grooved/fittings';
const FPC = 'fire-protection/fp-grooved/fp-couplings';
const FPF = 'fire-protection/fp-grooved/fp-fittings';
const FLEX = 'fire-protection/flex-hoses/flex-drops';
const SPR = 'fire-protection/sprinklers/pendent-sprinklers';
const ATT = 'support-systems/pipe-hangers/structural-attachments';

export const PART_SEARCH_PARTS: PartSearchPart[] = [
  part(CHECK, '7811', 'Grooved Check Valve', 'Spring-assisted check valve with grooved ends for fire protection and HVAC.', 'Gruvlok', 'Check Valve', 'Domestic', 'Ductile Iron', `${XR}/gruvlok-7811.jpg`),
  part(CHECK, '67CVE', 'Spring Check Valve, EPDM Seat', 'Spring-assisted grooved check valve with an EPDM seat.', 'SCI', 'Check Valve', 'Import', 'Ductile Iron', `${XR}/sci-67cve.jpg`),
  part(CHECK, '67CVO', 'Check Valve, Outside Spring and Lever', 'Grooved check valve with an outside spring and lever.', 'SCI', 'Check Valve', 'Import', 'Ductile Iron', `${XR}/sci-67cvo.png`),
  part(COUP, '65SR', 'Rigid Coupling', 'Rigid grooved coupling for steel pipe.', 'SCI', 'Rigid Coupling', 'Import', 'Ductile Iron', `${XR}/sci-65sr.jpg`),
  part(COUP, '7000-LR', 'Lightweight Rigid Coupling', 'Lightweight rigid coupling for grooved steel pipe.', 'Gruvlok', 'Rigid Coupling', 'Domestic', 'Ductile Iron', `${FT}/7000-lr.png`),
  part(INSTR, 'S76SBV', 'Ball Valve, Stainless Steel', 'Stainless steel quarter-turn ball valve for high pressure industrial piping.', 'SCI', 'Ball Valve', 'Import', 'Stainless Steel', `${PS}/s76sbv.webp`),
  part(INSTR, 'S76SBVH6', 'Ball Valve, 6000 PSI', 'Stainless steel quarter-turn ball valve for high pressure industrial piping.', 'SCI', 'Ball Valve', 'Import', 'Stainless Steel', `${PS}/s76sbvh6.webp`),
  part(INSTR, 'S76SBVH3', 'Ball Valve, 3000 PSI', 'Stainless steel quarter-turn ball valve for high pressure industrial piping.', 'SCI', 'Ball Valve', 'Import', 'Stainless Steel', `${PS}/s76sbvh3.webp`),
  part(GATE, 'KV7068', 'Resilient Wedge Gate Valve', 'Flanged gate valve for water and fire service lines.', 'Kennedy', 'Gate Valve', 'Domestic', 'Ductile Iron', `${XR}/kennedy-kv7068.png`),
  part(GATE, 'KV5092', 'OS&Y Gate Valve', 'Outside stem and yoke gate valve for fire protection.', 'Kennedy', 'Gate Valve', 'Domestic', 'Ductile Iron', `${XR}/kennedy-kv5092.png`),
  part(GATE, '400G', 'Grooved End Gate Valve', 'Grooved end ductile iron valve for fire protection systems.', 'Gruvlok', 'Gate Valve', 'Domestic', 'Ductile Iron', `${XR}/gruvlok-400g.jpg`),
  part(HOSE, '0700000', 'Angle Hose Valve', 'Brass angle hose valve for standpipe and hose stations.', 'SCI', 'Hose Valve', 'Import', 'Brass', `${FT}/angle-hose-valve.png`),
  part(COUP, '7401', 'RigidLOK Rigid Coupling', 'Ductile iron rigid coupling for grooved steel pipe.', 'Gruvlok', 'Rigid Coupling', 'Both', 'Ductile Iron', `${XR}/gruvlok-7401.jpg`),
  part(COUP, '7401SS', 'RigidLOK Coupling, Stainless Steel', 'Stainless steel rigid coupling for corrosive service.', 'Gruvlok', 'Rigid Coupling', 'Domestic', 'Stainless Steel', `${XR}/gruvlok-7401ss.png`),
  part(COUP, 'C-4', 'Rigid Coupling', 'Rigid grooved coupling for steel pipe.', 'SPF/Anvil', 'Rigid Coupling', 'Import', 'Ductile Iron', `${PS}/c-4.jpg`),
  part(COUP, '7005', 'Roughneck Coupling', 'Heavy-duty grooved coupling for high pressure service.', 'Gruvlok', 'Rigid Coupling', 'Domestic', 'Ductile Iron', `${PS}/7005.jpg`),
  part(COUP, 'C-3', 'Lightweight Flexible Coupling', 'Flexible grooved coupling that allows angular movement and expansion.', 'SPF/Anvil', 'Flexible Coupling', 'Import', 'Ductile Iron', `${PS}/c-3.webp`),
  part(COUP, 'RC-2', 'Reducing Coupling', 'Grooved coupling that joins two pipe sizes.', 'SPF/Anvil', 'Reducing Coupling', 'Import', 'Ductile Iron', `${PS}/rc-2.jpg`),
  part(COUP, '78FP', 'Fire Protection Flexible Coupling', 'Flexible grooved coupling for fire protection piping.', 'Gruvlok', 'Flexible Coupling', 'Domestic', 'Ductile Iron', `${XR}/gruvlok-78fp.png`),
  part(FIT, 'SE-1', 'Short Pattern 90° Elbow', 'Short radius grooved elbow.', 'SPF/Anvil', 'Elbow', 'Import', 'Ductile Iron', `${PS}/se-1.webp`),
  part(FIT, 'E-1', '90° Elbow', 'Standard radius grooved 90 degree elbow.', 'SPF/Anvil', 'Elbow', 'Import', 'Ductile Iron', `${PS}/e-1.webp`),
  part(FIT, 'E-2', '45° Elbow', 'Grooved 45 degree elbow for steel pipe.', 'SPF/Anvil', 'Elbow', 'Import', 'Ductile Iron', `${PS}/e-2.jpg`),
  part(FIT, 'SE-5', '90° Reducing Elbow (Gr x Th)', 'Grooved by threaded reducing elbow.', 'SPF/Anvil', 'Elbow', 'Import', 'Ductile Iron', `${PS}/se-5.webp`),
  part(FIT, '7061', '7061 Reducing Tee | 7061', 'Grooved reducing tee.', 'Gruvlok', 'Tee', 'Domestic', 'Ductile Iron', `${PS}/7061.webp`),
  part(FIT, 'ST-1', 'Short Pattern Tee', 'Short pattern grooved tee.', 'SPF/Anvil', 'Tee', 'Import', 'Ductile Iron', `${PS}/st-1.webp`),
  part(FIT, 'T-1', 'Straight Tee', 'Full flow grooved tee with equal outlets.', 'SPF/Anvil', 'Tee', 'Import', 'Ductile Iron', `${PS}/t-1.webp`),
  part(FIT, '7064', 'Reducing Threaded Tee', 'Grooved run with a threaded branch outlet.', 'Gruvlok', 'Tee', 'Domestic', 'Ductile Iron', `${PS}/7064.webp`),
  part(FIT, '7073', 'Eccentric Reducer', 'Grooved eccentric reducer that keeps the pipe bottom level.', 'Gruvlok', 'Reducer', 'Domestic', 'Steel', `${PS}/7073.webp`),
  part(FIT, 'SK-1', 'Cap', 'Grooved end cap.', 'SPF/Anvil', 'Cap', 'Import', 'Ductile Iron', `${PS}/sk-1.jpg`),
  part(FIT, 'F-3', 'Grooved Flange Adapter', 'Joins grooved pipe to flanged valves and equipment.', 'SPF/Anvil', 'Flange Adapter', 'Import', 'Ductile Iron', `${PS}/f-3.jpg`),
  part(FPC, 'C9-CL', 'CenterLOK Coupling with Sabertooth', 'Ready-for-installation rigid coupling for fire protection systems.', 'SPF/Anvil', 'Rigid Coupling', 'Import', 'Ductile Iron', `${XR}/spf-c9-cl.png`),
  part(FPC, 'C9-SL', 'SlideLOK Coupling', 'Ready-for-installation flexible coupling for fire protection systems.', 'SPF/Anvil', 'Flexible Coupling', 'Import', 'Ductile Iron', `${XR}/spf-c9-sl.png`),
  part(FPC, 'FP7401', 'RigidLOK Coupling, Fire Rated', 'Rigid coupling listed for fire protection service.', 'Gruvlok', 'Rigid Coupling', 'Domestic', 'Ductile Iron', `${PS}/fp7401.webp`),
  part(FPC, 'FP7400', 'Rigidlite Coupling, Fire Rated', 'Lightweight rigid coupling for fire protection service.', 'Gruvlok', 'Rigid Coupling', 'Domestic', 'Ductile Iron', `${PS}/fp7400.jpg`),
  part(FPF, 'FP7450', '90° Short Pattern Elbow, Fire Protection', 'Short radius elbow with grooved ends for fire protection piping.', 'Gruvlok', 'Elbow', 'Both', 'Ductile Iron', `${PS}/fp7450.webp`),
  part(FPF, 'FP MT-2', 'Grooved Mechanical Branch Tee', 'Mechanical tee for a branch outlet on grooved pipe.', 'Gruvlok', 'Tee', 'Domestic', 'Ductile Iron', `${PS}/fp-mt-2.jpg`),
  part(FLEX, '1200-BA', 'Braided Flexible Sprinkler Hose', 'Stainless steel braided hose for sprinkler drops.', 'Flexhead', 'Flexible Hose', 'Domestic', 'Stainless Steel', `${FT}/ffp-flex-drop.png`),
  part(FLEX, 'BKT-DPS', 'Sprinkler Drop Bracket', 'Stainless steel bracket for flexible sprinkler drops.', 'Flexhead', 'Bracket', 'Domestic', 'Stainless Steel', `${PS}/bkt-dps.webp`),
  part(SPR, 'SF-17', 'Standard Response Pendent Sprinkler', 'Standard response pendent head for commercial sprinkler grids.', 'SCI', 'Sprinkler', 'Import', 'Brass', `${FT}/sf-17-thumbnail.png`),
  part(ATT, '292', 'UFS Beam Clamp w/ Weldless Eye Nut, RH', 'Forged steel beam clamp for commercial and industrial piping.', 'Anvil', 'Beam Clamp', 'Domestic', 'Forged Steel', `${PS}/292.webp`),
  part(ATT, '292D', 'UFS Beam Clamp w/ Weldless Eye Nut, RH', 'Forged steel beam clamp, heavy duty version.', 'Anvil', 'Beam Clamp', 'Domestic', 'Forged Steel', `${PS}/292.webp`),
  part(ATT, '112', 'Brace Fitting, Complete', 'Malleable iron fitting for seismic bracing of piping.', 'Anvil', 'Brace Fitting', 'Domestic', 'Malleable Iron', `${PS}/112.jpg`),
  part(ATT, '228', 'Universal Forged Steel Beam Clamp', 'Forged steel beam clamp for long service life.', 'Anvil', 'Beam Clamp', 'Domestic', 'Forged Steel', `${PS}/228.webp`),
  part(ATT, '66', 'Welded Beam Attachment', 'Galvanized steel attachment for industrial piping.', 'Anvil', 'Beam Attachment', 'Domestic', 'Steel', `${PS}/66.jpg`),
  part(ATT, '202', 'Iron Side Beam Bracket', 'Malleable iron bracket for commercial piping.', 'Anvil', 'Beam Bracket', 'Domestic', 'Malleable Iron', `${PS}/202.jpg`),
  part(ATT, '207', 'Threaded Steel Side Beam Bracket', 'Carbon steel bracket with NPT threaded ends.', 'Anvil', 'Beam Bracket', 'Domestic', 'Carbon Steel', `${PS}/207.jpg`),
  part(ATT, '92', 'Universal C-type Clamp, Std. Throat', 'Ductile iron beam clamp for pipe hanging.', 'Anvil', 'Beam Clamp', 'Domestic', 'Ductile Iron', `${PS}/92.jpg`),
  part(ATT, '153', 'Pipe Hanger Flange', 'Malleable iron flange for hanging pipe from a ceiling.', 'Anvil', 'Hanger Flange', 'Domestic', 'Malleable Iron', `${PS}/153.webp`),
];

/** Nodes along `path`, stopping at the first id that does not exist. */
export function resolvePartSearchPath(path: readonly string[]): PartSearchNode[] {
  const nodes: PartSearchNode[] = [];
  let level = PART_SEARCH_TREE;
  for (const id of path) {
    const next = level.find((n) => n.id === id);
    if (!next) break;
    nodes.push(next);
    level = next.children;
  }
  return nodes;
}

export function isPartInPath(item: PartSearchPart, path: readonly string[]): boolean {
  return path.every((id, index) => item.path[index] === id);
}

/** First part photo inside a node, for tiles with no image of their own. */
export function partSearchNodeImage(path: readonly string[], node: PartSearchNode): string {
  if (node.image) return node.image;
  const full = [...path, node.id];
  const first = PART_SEARCH_PARTS.find((p) => isPartInPath(p, full));
  if (!first) throw new Error(`Part Search category ${full.join('/')} has no parts, so it has no photo.`);
  return first.image;
}

/** Values of one filter group on a part. Origin can hold more than one value. */
export function partSearchValues(item: PartSearchPart, key: PartSearchFilterKey): string[] {
  const value = item[key];
  return Array.isArray(value) ? value : [value];
}

/**
 * Name for the card and table. PIM names often repeat the figure ("7061 Reducing Tee | 7061"); the figure is shown
 * next to the name already, so it is taken out here.
 */
export function partSearchDisplayName(item: PartSearchPart): string {
  const figure = item.figure.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const cleaned = item.name
    .replace(new RegExp(`\\s*\\|\\s*${figure}\\s*$`, 'i'), '')
    .replace(new RegExp(`^${figure}\\s+`, 'i'), '')
    .trim();
  return cleaned || item.name;
}

const FRACTIONS: Record<number, string> = { 0.25: '¼', 0.5: '½', 0.75: '¾' };

/** One nominal size in inches, written as on ConnectED: 1.25 → 1¼", 0.5 → ½". */
export function formatPartSearchSize(inches: number): string {
  const whole = Math.floor(inches);
  const fraction = FRACTIONS[Math.round((inches - whole) * 100) / 100] ?? '';
  return `${whole > 0 || !fraction ? whole : ''}${fraction}"`;
}

/** Size range of a part: `2"–8"`, or one size (`2½"`). */
export function formatPartSearchSizeRange({ min, max }: PartSearchSizeRange): string {
  return min === max ? formatPartSearchSize(min) : `${formatPartSearchSize(min)}–${formatPartSearchSize(max)}`;
}

/** Inch marks and words become one form, so `4"`, `4”`, `4 in`, `4-inch` and `4 inch` all read as `4in`. */
function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .replace(/(\d+(?:\.\d+)?)\s*-?\s*(?:"|”|″|''|inch(?:es)?\b|in\b)/g, '$1in')
    .replace(/[|,]/g, ' ');
}

const SIZE_TOKEN = /^(\d+(?:\.\d+)?)in$/;
const searchTextCache = new WeakMap<PartSearchPart, string>();

/** Everything a user may type to find a part: figure, name, description, brand, product type and its categories. */
function partSearchText(item: PartSearchPart): string {
  let text = searchTextCache.get(item);
  if (text === undefined) {
    const categories = resolvePartSearchPath(item.path).map((node) => node.label);
    text = normalizeSearchText([item.figure, item.name, item.description, item.brand, item.productType, ...categories].join(' '));
    searchTextCache.set(item, text);
  }
  return text;
}

function searchTokens(query: string): string[] {
  return normalizeSearchText(query).split(/\s+/).filter(Boolean);
}

/**
 * Every word must match, in any order and in any field ("4" grooved elbow" finds a grooved elbow that comes in 4").
 * A size word matches when the part's size range includes it. A plural also matches the singular ("elbows").
 */
export function matchesPartSearchQuery(item: PartSearchPart, query: string): boolean {
  const tokens = searchTokens(query);
  if (tokens.length === 0) return true;
  const text = partSearchText(item);
  return tokens.every((token) => {
    const size = SIZE_TOKEN.exec(token);
    if (size) {
      const inches = Number(size[1]);
      return inches >= item.sizes.min && inches <= item.sizes.max;
    }
    if (text.includes(token)) return true;
    return token.length > 3 && token.endsWith('s') && text.includes(token.slice(0, -1));
  });
}

/** Relevance order: the exact figure first, then figures that start with the search, then names that hold it. */
export function partSearchRelevance(item: PartSearchPart, query: string): number {
  const needle = query.trim().toLowerCase();
  if (!needle) return 0;
  const figure = item.figure.toLowerCase();
  if (figure === needle) return 3;
  if (figure.startsWith(needle)) return 2;
  return partSearchDisplayName(item).toLowerCase().includes(needle) ? 1 : 0;
}

/** Every filter group except `skip` (so a group's own counts ignore what is picked in it). */
export function matchesPartSearchFilters(item: PartSearchPart, filters: PartSearchFilters, skip?: PartSearchFilterKey): boolean {
  return PART_SEARCH_FILTER_KEYS.every((key) => key === skip || filters[key].length === 0 || partSearchValues(item, key).some((v) => filters[key].includes(v)));
}

export function countActivePartSearchFilters(filters: PartSearchFilters): number {
  return PART_SEARCH_FILTER_KEYS.reduce((sum, key) => sum + filters[key].length, 0);
}

/**
 * Part page link. A part that is already in the demo catalog (same figure) opens that row; every other part opens a
 * row built from its Part Search data, so the part page always has a name, figure and photo.
 */
export function partSearchPartKey(item: PartSearchPart): string {
  return CATALOG_DEMO_PARTS.find((row) => row.sku.toLowerCase() === item.figure.toLowerCase())?.key ?? `ps-${item.id}`;
}

export function partSearchCatalogRowByKey(key: string): CatalogPartRow | undefined {
  if (!key.startsWith('ps-')) return undefined;
  const item = PART_SEARCH_PARTS.find((p) => `ps-${p.id}` === key);
  return item ? { key, sku: item.figure, description: partSearchDisplayName(item), featuredImageUrl: item.image } : undefined;
}
