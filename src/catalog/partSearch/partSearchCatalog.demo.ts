/**
 * Prototype data for the Part Search listing (PRD "Part Search E-Commerce Style Filtering").
 *
 * Category tree: the 6 top categories of ConnectED dev. Under the first 5, every group and category on
 * asc-es.com/products (read 8 Dec 2026); ConnectED builds its tree from the same PIM "Web Classification". FPP is
 * copied from dev (Fire Sprinkler Accessories › Accessories). The 4th level is filled in only under Pipe Joining
 * Systems › Grooved, as on dev. Sprinklers › Standard Response comes from dev (asc-es has no Sprinklers group).
 * Left out: "Coated Products" and "Custom Steel Fabrications" (pages on asc-es, not products) and FPP 03-126 SlicTite
 * Sealant (no photo on dev, Connect Portal or asc-es). Dev spells the Performance group "Engineered Pipe Supports and
 * SWAGE NIPPLEubbers", a data error; it is "Snubbers" here.
 * Every leaf category has at least one real part with its asc-es photo. The first 48 parts were seen on ConnectED and
 * Connect Portal; the rest are the first products asc-es lists in that category. Brand is the asc-es brand. Origin,
 * material, product type and the size range stand in for the PIM attributes the developer picks; they are demo values.
 * Origin uses the ConnectED values (Domestic, Global), and a part can have both, as FP7450 does on ConnectED.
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

export type PartSearchFilterKey = 'size' | 'brand' | 'productType' | 'origin' | 'material';

/** Panel order. Size comes first: contractors usually know the pipe size before anything else. */
export const PART_SEARCH_FILTER_KEYS: readonly PartSearchFilterKey[] = ['size', 'brand', 'productType', 'origin', 'material'];

export type PartSearchFilters = Record<PartSearchFilterKey, string[]>;

export const EMPTY_PART_SEARCH_FILTERS: PartSearchFilters = { size: [], brand: [], productType: [], origin: [], material: [] };

/**
 * Nominal pipe sizes offered in the Size filter, in inches. A part has a size when its range includes it. The
 * values are kept as strings in inches ("1.25"), so the URL reads `?size=1.25`; the label is `1¼"`.
 */
const NOMINAL_SIZES = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 14, 16, 18, 20, 24] as const;

const XR = '/assets/catalog/cross-reference';
const FT = '/assets/catalog/featured-tiles';
/** Product photos from asc-es.com (8 Dec 2026). 292D has no page of its own and uses the 292 photo. 02-615 uses the photo of its 02-600 head guard line. */
const PS = '/assets/catalog/part-search';

function node(id: string, label: string, children: PartSearchNode[] = [], image?: string): PartSearchNode {
  return { id, label, children, image };
}

export const PART_SEARCH_TREE: PartSearchNode[] = [
  node('flow-control', 'Flow Control', [
    node('commercial-valves', 'Commercial and Residential Valves', [
      node('balancing-valves', 'Balancing Valves'),
      node('ball-valves', 'Ball Valves'),
      node('butterfly-valves', 'Butterfly Valves'),
      node('butterfly-valves-high-performance-double-offset', 'Butterfly Valves, High Performance, Double Offset'),
      node('butterfly-valves-high-performance-triple-offset', 'Butterfly Valves, High Performance, Triple Offset'),
      node('check-valves', 'Check Valves'),
      node('gate-valves', 'Gate Valves'),
      node('gate-valves-resilient-seated-wedge', 'Gate Valves, Resilient Seated Wedge'),
      node('globe-valves', 'Globe Valves'),
      node('indicator-posts', 'Indicator Posts'),
      node('kennedy-valve-ul-ulc-fm-products', 'Kennedy Valve UL/ULC - FM Products'),
      node('p-and-h-valves', 'P&H Valves'),
      node('pipe-specialties-accessories-and-coil-kits', 'Pipe Specialties, Accessories and Coil Kits'),
      node('straight-stops', 'Straight Stops'),
      node('strainers', 'Strainers'),
      node('tri-service-valves-check-control-shutoff-fire', 'Tri-Service Valves (check, control, shutoff) - Fire'),
      node('valve-actuators-and-controllers', 'Valve Actuators and Controllers'),
    ]),
    node('industrial-valves', 'Industrial Valves, Actuation and Controls', [
      node('api-607-fire-safe-valves', 'API 607 Fire-Safe Valves'),
      node('api-608-ball-valves', 'API 608 Ball Valves'),
      node('asme-valves', 'ASME Valves'),
      node('actuators-and-controls', 'Actuators and Controls'),
      node('ball-valves-3-piece-asme-class', 'Ball Valves, 3-Piece, ASME Class'),
      node('ball-valves-3-piece-cwp-rated', 'Ball Valves, 3-Piece, CWP Rated'),
      node('ball-valves-flanged-asme-class', 'Ball Valves, Flanged, ASME Class'),
      node('ball-valves-multi-port', 'Ball Valves, Multi-Port'),
      node('ball-valves-options-industrial', 'Ball Valves, Options - Industrial'),
      node('ball-valves-unibody-and-2-piece-brass-and-bronze-cwp-rated', 'Ball Valves, Unibody and 2-Piece, Brass and Bronze, CWP Rated'),
      node('ball-valves-unibody-and-2-piece-iron-steel-and-alloys-asme-rated', 'Ball Valves, Unibody and 2-Piece, Iron, Steel and Alloys, ASME Rated'),
      node('ball-valves-unibody-and-2-piece-iron-steel-and-alloys-cwp-rated', 'Ball Valves, Unibody and 2-Piece, Iron, Steel and Alloys, CWP Rated'),
      node('butterfly-valves-high-performance-double-offset', 'Butterfly Valves, High Performance, Double Offset'),
      node('butterfly-valves-high-performance-triple-offset', 'Butterfly Valves, High Performance, Triple Offset'),
      node('butterfly-valves-rubber-lined-cwp-rated', 'Butterfly Valves, Rubber-Lined, CWP Rated'),
      node('cwp-rated-valves', 'CWP Rated Valves'),
      node('control-ball-valves-v-port', 'Control Ball Valves, V Port'),
      node('cryogenic-ball-valves', 'Cryogenic Ball Valves'),
      node('gate-globe-and-check-valves-flanged-and-wafer', 'Gate, Globe and Check Valves, Flanged and Wafer'),
      node('gate-globe-and-check-valves-forged-steel-asme-class', 'Gate, Globe and Check Valves, Forged Steel, ASME Class'),
      node('gate-globe-and-check-valves-iron-and-steel-cwp-rated', 'Gate, Globe and Check Valves, Iron and Steel, CWP Rated'),
      node('high-purity-ball-valves', 'High Purity Ball Valves'),
      node('instrumentation-valves-cwp-rated', 'Instrumentation Valves, CWP Rated'),
      node('metal-seated-ball-valves', 'Metal Seated Ball Valves'),
      node('oil-patch-valves', 'Oil Patch Valves'),
      node('seal-welded-2-piece-ball-valves', 'Seal Welded 2-Piece Ball Valves'),
      node('valves-economy-and-contractor', 'Valves - Economy and Contractor'),
    ]),
  ]),
  node('pipe-joining', 'Pipe Joining Systems', [
    node('gas-flexible-systems', 'Gas Flexible Systems', [
      node('csst-fittings-and-valves', 'CSST Fittings and Valves'),
      node('corrugated-stainless-tubing-csst', 'Corrugated Stainless Tubing (CSST)'),
      node('cutters', 'Cutters'),
      node('manifolds-stub-outs-protection-other-accessories', 'Manifolds, Stub Outs, Protection, Other Accessories'),
      node('regulators', 'Regulators'),
    ]),
    node('grooved', 'Grooved', [
      node('fittings', 'Fittings', [
        node('di-electric-fittings', 'Di-Electric Fittings'),
        node('expansion-joint', 'Expansion Joint'),
        node('grooved-copper-fittings', 'Grooved Copper Fittings'),
        node('grooved-fittings', 'Grooved Fittings'),
        node('grooved-stainless-steel-fittings', 'Grooved Stainless Steel Fittings'),
        node('high-pressure-fittings', 'High Pressure Fittings'),
        node('plain-end-fittings', 'Plain End Fittings'),
      ], `${FT}/pipe-fittings-group.png`),
      node('flow-controls', 'Flow Controls', [
        node('ball-valves', 'Ball Valves'),
        node('butterfly-valves', 'Butterfly Valves'),
        node('check-valves', 'Check Valves'),
        node('hydronic-balancing', 'Hydronic Balancing'),
        node('tri-service-valves', 'Tri Service Valves'),
        node('valve-accessories', 'Valve Accessories'),
      ]),
      node('lubricants', 'Lubricants'),
      node('pipe-connections', 'Pipe Connections', [
        node('branch-outlets', 'Branch Outlets'),
        node('flange-couplings', 'Flange Couplings'),
        node('flexible-couplings', 'Flexible Couplings'),
        node('hdpe-couplings', 'HDPE Couplings'),
        node('high-pressure-couplings', 'High Pressure Couplings'),
        node('plain-end-couplings', 'Plain End Couplings'),
        node('rigid-couplings', 'Rigid Couplings'),
        node('sock-it-fittings', 'Sock-it Fittings'),
      ]),
      node('tools', 'Tools', [
        node('roll-groovers', 'Roll Groovers'),
      ]),
    ]),
    node('high-pressure-fittings', 'High Pressure Fittings', [
      node('fittings-swages-and-bull-plugs', 'Fittings, Swages and Bull Plugs'),
      node('forged-steel-fittings', 'Forged Steel Fittings'),
      node('hammer-unions', 'Hammer Unions'),
      node('sci-forged-steel', 'SCI Forged Steel'),
    ]),
    node('pipe-fittings', 'Pipe Fittings', [
      node('brass-and-bronze-fittings', 'Brass and Bronze Fittings'),
      node('cast-iron-fittings', 'Cast Iron Fittings'),
      node('ductile-iron-fittings', 'Ductile Iron Fittings'),
      node('flange-fittings', 'Flange Fittings'),
      node('malleable-iron-fittings', 'Malleable Iron Fittings'),
      node('merchant-steel-fittings', 'Merchant Steel Fittings'),
      node('pumping-tees-and-pup-joints', 'Pumping Tees and Pup Joints'),
      node('stainless-steel-fittings', 'Stainless Steel Fittings'),
    ]),
    node('pipe-nipples-and-couplings', 'Pipe Nipples and Couplings', [
      node('domestic-pipe-nipples-and-couplings', 'Domestic Pipe Nipples and Couplings'),
      node('import-pipe-nipples-and-couplings', 'Import Pipe Nipples and Couplings'),
    ]),
    node('plumbing-specialties', 'Plumbing Specialties', [
      node('pvc', 'PVC'),
      node('sink-and-shower-drains', 'Sink and Shower Drains'),
    ]),
    node('press-products', 'Press Products', [
      node('carbon-steel', 'Carbon Steel'),
      node('copper-press', 'Copper Press'),
      node('stainless-steel-press', 'Stainless Steel Press'),
    ]),
  ], `${FT}/pipe-fittings-group.png`),
  node('fire-protection', 'Fire Protection and Fabrication Products', [
    node('fabrication-equipment', 'Fabrication Equipment', [
      node('cutting', 'Cutting'),
      node('grooving', 'Grooving'),
      node('thread-line', 'Thread Line'),
      node('welders', 'Welders'),
    ]),
    node('fire-sprinkler-accessories', 'Fire Sprinkler Accessories', [
      node('accessories', 'Accessories'),
      node('brass-trim', 'Brass Trim'),
      node('sealants-and-lubricants', 'Sealants and Lubricants'),
      node('standpipe-equipment', 'Standpipe Equipment'),
    ]),
    node('flexible-pipe-and-loops', 'Flexible Pipe and Loops'),
    node('flex-hoses', 'Flexible Sprinkler Hoses', [
      node('flexhead', 'FlexHead'),
      node('sprinkflex', 'SprinkFlex'),
    ]),
    node('fp-grooved', 'Grooved', [
      node('fittings', 'Fittings'),
      node('pipe-connections', 'Pipe Connections'),
    ], `${FT}/groove-group.png`),
    node('o-lets', 'O-Lets'),
    node('seismic-bracing', 'Seismic Bracing', [
      node('seismic-braces', 'Seismic Braces'),
      node('seismic-restraints', 'Seismic Restraints'),
      node('system-pipe-attachments', 'System (Pipe) Attachments'),
    ]),
    node('sprinklers', 'Sprinklers', [
      node('standard-response', 'Standard Response'),
    ]),
    node('valves-and-valve-accessories-flow-controls', 'Valves and Valve Accessories (Flow Controls)', [
      node('butterfly-valves', 'Butterfly Valves'),
      node('check-valves', 'Check Valves'),
      node('kennedy-valve-ul-ulc-fm-products', 'Kennedy Valve UL/ULC - FM Products'),
    ]),
  ], `${FT}/groove-group.png`),
  node('support-systems', 'Support Systems', [
    node('bolted-framing', 'Bolted Framing', [
      node('anvil-shields', 'Anvil Shields'),
      node('anvil-strut-channel-and-accessories', 'Anvil-Strut Channel and Accessories'),
    ]),
    node('pipe-hangers', 'Pipe Hangers and Supports', [
      node('anvil-shields', 'Anvil Shields'),
      node('cable-hangers', 'Cable Hangers'),
      node('guides-and-slides', 'Guides and Slides'),
      node('h-block-rooftop-supports', 'H-Block Rooftop Supports'),
      node('hanger-rods-and-accessories', 'Hanger Rods and Accessories'),
      node('insulation-shields', 'Insulation Shields'),
      node('pipe-attachments', 'Pipe Attachments'),
      node('pipe-rolls-and-saddles', 'Pipe Rolls and Saddles'),
      node('pre-insulated-inserts', 'Pre-Insulated Inserts'),
      node('pre-insulated-supports', 'Pre-Insulated Supports'),
      node('stanchions-and-supports', 'Stanchions and Supports'),
      node('structural-attachments', 'Structural Attachments'),
      node('trapeze', 'Trapeze'),
    ]),
    node('seismic-bracing', 'Seismic Bracing', [
      node('seismic-braces', 'Seismic Braces'),
      node('seismic-restraints', 'Seismic Restraints'),
      node('system-pipe-attachments', 'System (Pipe) Attachments'),
    ]),
  ]),
  node('performance-products', 'Performance Products', [
    node('engineered-pipe-supports-and-snubbers', 'Engineered Pipe Supports and Snubbers', [
      node('constant-supports', 'Constant Supports'),
      node('engineered-clamps-and-rollers', 'Engineered Clamps and Rollers'),
      node('hydraulic-snubbers', 'Hydraulic Snubbers'),
      node('mechanical-snubbers', 'Mechanical Snubbers'),
      node('pipe-shoes-and-rollers', 'Pipe Shoes and Rollers'),
      node('sway-braces', 'Sway Braces'),
      node('sway-struts', 'Sway Struts'),
      node('variable-springs', 'Variable Springs'),
    ]),
    node('nuclear-dod-doe-products', 'Nuclear, DOD, DOE Products', [
      node('constant-supports', 'Constant Supports'),
      node('hanger-rods-and-accessories', 'Hanger Rods and Accessories'),
      node('hydraulic-snubbers', 'Hydraulic Snubbers'),
      node('mechanical-snubbers', 'Mechanical Snubbers'),
      node('pipe-and-structural-attachments', 'Pipe and Structural Attachments'),
      node('sway-struts', 'Sway Struts'),
      node('u-bolts-pipe-straps-and-anchors', 'U-Bolts, Pipe Straps and Anchors'),
      node('variable-springs', 'Variable Springs'),
    ]),
  ]),
  node('fpp', 'FPP', [
    node('fire-sprinkler-accessories', 'Fire Sprinkler Accessories', [
      node('accessories', 'Accessories'),
    ]),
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

const CHECK = 'flow-control/commercial-valves/check-valves';
const INSTR = 'flow-control/industrial-valves/instrumentation-valves-cwp-rated';
const GATE = 'flow-control/commercial-valves/gate-valves';
const KENNEDY = 'flow-control/commercial-valves/kennedy-valve-ul-ulc-fm-products';
const STANDPIPE = 'fire-protection/fire-sprinkler-accessories/standpipe-equipment';
const RIGID = 'pipe-joining/grooved/pipe-connections/rigid-couplings';
const FLEXC = 'pipe-joining/grooved/pipe-connections/flexible-couplings';
const PLAIN = 'pipe-joining/grooved/pipe-connections/plain-end-couplings';
const FLANGE = 'pipe-joining/grooved/pipe-connections/flange-couplings';
const FIT = 'pipe-joining/grooved/fittings/grooved-fittings';
const FPC = 'fire-protection/fp-grooved/pipe-connections';
const FPF = 'fire-protection/fp-grooved/fittings';
const FLEX = 'fire-protection/flex-hoses/flexhead';
const SPR = 'fire-protection/sprinklers/standard-response';
const ATT = 'support-systems/pipe-hangers/structural-attachments';

export const PART_SEARCH_PARTS: PartSearchPart[] = [
  part(CHECK, '7811', 'Grooved Check Valve', 'Spring-assisted check valve with grooved ends for fire protection and HVAC.', 'Gruvlok', 'Check Valve', 'Domestic', 'Ductile Iron', `${XR}/gruvlok-7811.jpg`),
  part(CHECK, '67CVE', 'Spring Check Valve, EPDM Seat', 'Spring-assisted grooved check valve with an EPDM seat.', 'SCI', 'Check Valve', 'Import', 'Ductile Iron', `${XR}/sci-67cve.jpg`),
  part(CHECK, '67CVO', 'Check Valve, Outside Spring and Lever', 'Grooved check valve with an outside spring and lever.', 'SCI', 'Check Valve', 'Import', 'Ductile Iron', `${XR}/sci-67cvo.png`),
  part(RIGID, '65SR', 'Rigid Coupling', 'Rigid grooved coupling for steel pipe.', 'SCI', 'Rigid Coupling', 'Import', 'Ductile Iron', `${XR}/sci-65sr.jpg`),
  part(RIGID, '7000-LR', 'Lightweight Rigid Coupling', 'Lightweight rigid coupling for grooved steel pipe.', 'Gruvlok', 'Rigid Coupling', 'Domestic', 'Ductile Iron', `${FT}/7000-lr.png`),
  part(INSTR, 'S76SBV', 'Ball Valve, Stainless Steel', 'Stainless steel quarter-turn ball valve for high pressure industrial piping.', 'SCI', 'Ball Valve', 'Import', 'Stainless Steel', `${PS}/s76sbv.webp`),
  part(INSTR, 'S76SBVH6', 'Ball Valve, 6000 PSI', 'Stainless steel quarter-turn ball valve for high pressure industrial piping.', 'SCI', 'Ball Valve', 'Import', 'Stainless Steel', `${PS}/s76sbvh6.webp`),
  part(INSTR, 'S76SBVH3', 'Ball Valve, 3000 PSI', 'Stainless steel quarter-turn ball valve for high pressure industrial piping.', 'SCI', 'Ball Valve', 'Import', 'Stainless Steel', `${PS}/s76sbvh3.webp`),
  part(KENNEDY, 'KV7068', 'Resilient Wedge Gate Valve', 'Flanged gate valve for water and fire service lines.', 'Kennedy', 'Gate Valve', 'Domestic', 'Ductile Iron', `${XR}/kennedy-kv7068.png`),
  part(KENNEDY, 'KV5092', 'OS&Y Gate Valve', 'Outside stem and yoke gate valve for fire protection.', 'Kennedy', 'Gate Valve', 'Domestic', 'Ductile Iron', `${XR}/kennedy-kv5092.png`),
  part(GATE, '400G', 'Grooved End Gate Valve', 'Grooved end ductile iron valve for fire protection systems.', 'Gruvlok', 'Gate Valve', 'Domestic', 'Ductile Iron', `${XR}/gruvlok-400g.jpg`),
  part(STANDPIPE, '0700000', 'Angle Hose Valve', 'Brass angle hose valve for standpipe and hose stations.', 'SCI', 'Hose Valve', 'Import', 'Brass', `${FT}/angle-hose-valve.png`),
  part(RIGID, '7401', 'RigidLOK Rigid Coupling', 'Ductile iron rigid coupling for grooved steel pipe.', 'Gruvlok', 'Rigid Coupling', 'Both', 'Ductile Iron', `${XR}/gruvlok-7401.jpg`),
  part(RIGID, '7401SS', 'RigidLOK Coupling, Stainless Steel', 'Stainless steel rigid coupling for corrosive service.', 'Gruvlok', 'Rigid Coupling', 'Domestic', 'Stainless Steel', `${XR}/gruvlok-7401ss.png`),
  part(RIGID, 'C-4', 'Rigid Coupling', 'Rigid grooved coupling for steel pipe.', 'SPF/Anvil', 'Rigid Coupling', 'Import', 'Ductile Iron', `${PS}/c-4.jpg`),
  part(PLAIN, '7005', 'Roughneck Coupling', 'Heavy-duty grooved coupling for high pressure service.', 'Gruvlok', 'Rigid Coupling', 'Domestic', 'Ductile Iron', `${PS}/7005.jpg`),
  part(FLEXC, 'C-3', 'Lightweight Flexible Coupling', 'Flexible grooved coupling that allows angular movement and expansion.', 'SPF/Anvil', 'Flexible Coupling', 'Import', 'Ductile Iron', `${PS}/c-3.webp`),
  part(FLEXC, 'RC-2', 'Reducing Coupling', 'Grooved coupling that joins two pipe sizes.', 'SPF/Anvil', 'Reducing Coupling', 'Import', 'Ductile Iron', `${PS}/rc-2.jpg`),
  part(FLEXC, '78FP', 'Fire Protection Flexible Coupling', 'Flexible grooved coupling for fire protection piping.', 'Gruvlok', 'Flexible Coupling', 'Domestic', 'Ductile Iron', `${XR}/gruvlok-78fp.png`),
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
  part(FLANGE, 'F-3', 'Grooved Flange Adapter', 'Joins grooved pipe to flanged valves and equipment.', 'SPF/Anvil', 'Flange Adapter', 'Import', 'Ductile Iron', `${PS}/f-3.jpg`),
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
  part('flow-control/commercial-valves/balancing-valves', 'GMCB800', 'CB800 Circuit Balancing Valve Flanged Ends, PN16/PN10', 'The Model CB800 Balancing Valve provides features for achieving accurate and efficient balancing of hydronic…', 'Gruvlok', 'Balancing Valve', 'Domestic', 'Ductile Iron', `${PS}/gmcb800.webp`),
  part('flow-control/commercial-valves/ball-valves', 'SERIES 8155', '600 CWP Full Port Series 8155, Threaded Ends', 'Forged Brass 600 WOG / 150 WSP Full Port Threaded Ball Valve - Series 8155', 'SCI', 'Ball Valve', 'Import', 'Brass', `${PS}/series-8155.webp`),
  part('flow-control/commercial-valves/butterfly-valves', 'ABZ 396', '396 & 397 - ABZ Rubber Seated Butterfly Valves (2"-72")', 'Our ABZ™ 396/397 product series features general purpose resilient-seated butterfly valves that are…', 'ABZ Valve', 'Butterfly Valve', 'Domestic', 'Ductile Iron', `${PS}/abz-396.webp`),
  part('flow-control/commercial-valves/butterfly-valves-high-performance-double-offset', 'ABZ 401', '401, 421, 451 - ABZ ABZolute Seal, ASME Double Offset, High Performance Butterfly Valves - Wafer Style', 'Also known as high-performance butterfly valves, double-offset valves feature two offset stems that offer…', 'ABZ Valve', 'Butterfly Valve', 'Domestic', 'Ductile Iron', `${PS}/abz-401.webp`),
  part('flow-control/commercial-valves/butterfly-valves-high-performance-triple-offset', 'ABZ 6002', 'ABZ Series 6000 - Extreme Series Bidirectional Zero-Leakage Triple Offset Valves', 'For the most demanding applications in your drilling activities, triple-offset butterfly valves are essential', 'ABZ Valve', 'Valve', 'Domestic', 'Ductile Iron', `${PS}/abz-6002.webp`),
  part('flow-control/commercial-valves/gate-valves-resilient-seated-wedge', 'SERIES 35FW', 'UL/FM AWWA Resilient Wedge OS&Y Gate Valve, Flanged', 'UL/FM AWWA Resilient Wedge OS&Y Gate Valve, Flanged from SCI.', 'SCI', 'Gate Valve', 'Import', 'Ductile Iron', `${PS}/series-35fw.webp`),
  part('flow-control/commercial-valves/globe-valves', 'SERIES 4101', '200 WOG Bronze Body Globe Valve, Series 4101', 'Bronze 200 WOG / 125 WSP Threaded Globe Valve - Series 4101', 'SCI', 'Globe Valve', 'Import', 'Bronze', `${PS}/series-4101.webp`),
  part('flow-control/commercial-valves/indicator-posts', 'KV2945A', 'Kennedy Valve UL / FM Indicator Posts', 'Kennedy Valve’s Indicator Posts are used to operate inaccessible resilient wedge gate valves and visually…', 'Kennedy', 'Indicator Post', 'Domestic', 'Ductile Iron', `${PS}/kv2945a.webp`),
  part('flow-control/commercial-valves/p-and-h-valves', 'SERIES 200', 'IPS Two Piece Series 200', 'Forged Brass FIP X FIP Straight 2-Piece Gas Valve Series 200', 'SCI', 'Valve', 'Import', 'Brass', `${PS}/series-200.webp`),
  part('flow-control/commercial-valves/pipe-specialties-accessories-and-coil-kits', 'SERIES 209FXL', 'FIP x Brass Sweat', 'Zinc Platted Forged Steel Series 209FXL FIP x Brass Sweat.', 'SCI', 'Accessory', 'Import', 'Brass', `${PS}/series-209fxl.webp`),
  part('flow-control/commercial-valves/straight-stops', 'SERIES 146', 'Brass Straight Stop With Drain On Body, Series 146', 'Cast Brass 125 CWP Sweat Straight Stop with Drain - Series 146', 'SCI', 'Stop Valve', 'Import', 'Brass', `${PS}/series-146.webp`),
  part('flow-control/commercial-valves/strainers', '768', '768G Grooved-End Wye Strainer', '768G Grooved-End Wye Strainer from Gruvlok.', 'Gruvlok', 'Strainer', 'Domestic', 'Ductile Iron', `${PS}/768.webp`),
  part('flow-control/commercial-valves/tri-service-valves-check-control-shutoff-fire', 'FTV', 'FTV-A Tri-Service Valve, Angle', 'The Model FTV-S & FTV-A Tri-Service Valve is primarily designed for installation in…', 'Gruvlok', 'Valve', 'Domestic', 'Ductile Iron', `${PS}/ftv.webp`),
  part('flow-control/commercial-valves/valve-actuators-and-controllers', 'ABZ 227', '227 - ABZ Pneumatic Rack & Pinion Actuator', 'Double-opposed piston, rack and pinion, pneumatic actuators for fast, efficient, and economical operation of…', 'ABZ Valve', 'Actuator', 'Domestic', 'Ductile Iron', `${PS}/abz-227.webp`),
  part('flow-control/industrial-valves/api-607-fire-safe-valves', 'S3 QVA', 'S3 - Quadrant Seal-Welded Ball Valves, ASME Class 1500', 'Quadrant® polymer-seated, seal-welded, 2-piece ball valves provide superior performance and reliability in a…', 'Quadrant', 'Ball Valve', 'Import', 'Carbon Steel', `${PS}/s3-qva.webp`),
  part('flow-control/industrial-valves/api-608-ball-valves', 'M2 QVA', 'M2 - Quadrant 3-Piece Ball Valves - ASME Class 800', 'Quadrant® polymer-seated, 3-piece ball valves provide superior performance and reliability in a wide range of', 'Quadrant', 'Ball Valve', 'Import', 'Carbon Steel', `${PS}/m2-qva.webp`),
  part('flow-control/industrial-valves/asme-valves', 'SERIES 50', 'Full Port, Flanged Ball Valves - Class 150', 'Sharpe® polymer-seated, flanged ball valves provide superior performance and reliability in a wide range of…', 'Sharpe', 'Ball Valve', 'Domestic', 'Carbon Steel', `${PS}/series-50.webp`),
  part('flow-control/industrial-valves/actuators-and-controls', 'SERIES SPNII', 'SPNII - Rack and Pinion Pneumatic Actuators', 'Double-opposed piston, rack and pinion, pneumatic actuators for fast, efficient, and economical operation of…', 'Sharpe', 'Actuator', 'Domestic', 'Carbon Steel', `${PS}/series-spnii.webp`),
  part('flow-control/industrial-valves/ball-valves-3-piece-asme-class', 'SERIES 84', 'Standard Port, Fire-Tested, 3-Piece Ball Valves - Class 600 & 300', 'Sharpe® polymer-seated, 3-piece ball valves provide superior performance and reliability in a wide range of…', 'Sharpe', 'Ball Valve', 'Domestic', 'Carbon Steel', `${PS}/series-84.webp`),
  part('flow-control/industrial-valves/ball-valves-3-piece-cwp-rated', 'SERIES 5303', 'Economy, Full Port, 3-Piece Ball Valves - 1000 CWP & 600 CWP', 'Sharpe® economy, polymer-seated, 3-piece ball valves provide a lower cost solution in many applications.', 'Sharpe', 'Ball Valve', 'Domestic', 'Carbon Steel', `${PS}/series-5303.webp`),
  part('flow-control/industrial-valves/ball-valves-flanged-asme-class', 'SERIES FS50', 'Full Port, Fire-Tested, Flanged Ball Valves - Class 150, 300, & 600', 'Sharpe® polymer-seated, fire-tested, flanged ball valves provide superior performance and reliability in a…', 'Sharpe', 'Ball Valve', 'Domestic', 'Carbon Steel', `${PS}/series-fs50.webp`),
  part('flow-control/industrial-valves/ball-valves-multi-port', 'SERIES 76', '3-Way Multiport Ball Valves - 1000 CWP', 'Sharpe® polymer-seated, 3 way multiport ball valves provide superior performance and reliability in a wide…', 'Sharpe', 'Ball Valve', 'Domestic', 'Carbon Steel', `${PS}/series-76.webp`),
  part('flow-control/industrial-valves/ball-valves-options-industrial', 'ECU', 'Emission Control Units (ECU)', 'Optional Emission Control Unit for Sharpe® Ball Valves.', 'Sharpe', 'Ball Valve', 'Domestic', 'Carbon Steel', `${PS}/ecu.webp`),
  part('flow-control/industrial-valves/ball-valves-unibody-and-2-piece-brass-and-bronze-cwp-rated', 'SERIES 10A', '10A: Brass Ball Valves, Full Port, Threaded-End, Locking Handle. 600 & 400 PSI CWP', 'Sharpe® economy, polymer-seated, 2-piece, CWP, brass ball valves provide a lower cost solution in many…', 'Sharpe', 'Ball Valve', 'Domestic', 'Brass', `${PS}/series-10a.webp`),
  part('flow-control/industrial-valves/ball-valves-unibody-and-2-piece-iron-steel-and-alloys-asme-rated', 'S6 QVA', 'S6 - Quadrant Seal-Welded Ball Valves, ASME Class 2500', 'Quadrant® polymer-seated, seal-welded, 2-piece ball valves provide superior performance and reliability in a…', 'Quadrant', 'Ball Valve', 'Import', 'Carbon Steel', `${PS}/s6-qva.webp`),
  part('flow-control/industrial-valves/ball-valves-unibody-and-2-piece-iron-steel-and-alloys-cwp-rated', 'SERIES 50M', 'Economy, Full Port, 2-Piece Ball Valves - 1000 CWP', 'Sharpe® economy, polymer-seated, 2-piece CWP ball valves provide a lower cost solution in many applications.', 'Sharpe', 'Ball Valve', 'Domestic', 'Carbon Steel', `${PS}/series-50m.webp`),
  part('flow-control/industrial-valves/butterfly-valves-high-performance-double-offset', 'ABZ 421', '401, 421, 451 - ABZ ABZolute Seal, ASME Double Offset, High Performance Butterfly Valves - Wafer Style', 'Also known as high-performance butterfly valves, double-offset valves feature two offset stems that offer…', 'ABZ Valve', 'Butterfly Valve', 'Domestic', 'Carbon Steel', `${PS}/abz-421.webp`),
  part('flow-control/industrial-valves/butterfly-valves-high-performance-triple-offset', 'ABZ 6022', 'ABZ Series 6000 - Extreme Series Bidirectional Zero-Leakage Triple Offset Valves', 'For the most demanding applications in your drilling activities, triple-offset butterfly valves are essential', 'ABZ Valve', 'Valve', 'Domestic', 'Carbon Steel', `${PS}/abz-6022.webp`),
  part('flow-control/industrial-valves/butterfly-valves-rubber-lined-cwp-rated', 'ABZ 397', '396 & 397 - ABZ Rubber Seated Butterfly Valves (2"-72")', 'Our ABZ™ 396/397 product series features general purpose resilient-seated butterfly valves that are…', 'ABZ Valve', 'Butterfly Valve', 'Domestic', 'Carbon Steel', `${PS}/abz-397.webp`),
  part('flow-control/industrial-valves/cwp-rated-valves', 'SERIES 50C', 'Seal Welded, 2-Piece Ball Valves - 3000 CWP', 'Sharpe® polymer-seated, seal-welded, 2-piece ball valves provide superior performance and reliability in a…', 'Sharpe', 'Ball Valve', 'Domestic', 'Carbon Steel', `${PS}/series-50c.webp`),
  part('flow-control/industrial-valves/control-ball-valves-v-port', 'SERIES V84', 'V-Ball, 3-Piece Control Ball Valves', 'Sharpe® V-ball, 3-piece, control ball valves provide superior performance and reliability in a wide range of…', 'Sharpe', 'Ball Valve', 'Domestic', 'Carbon Steel', `${PS}/series-v84.webp`),
  part('flow-control/industrial-valves/cryogenic-ball-valves', 'SERIES C70', 'Full Port, Flanged Ball Valves - Class 150 & 300', 'Sharpe® cryogenic, flanged ball valves provide superior performance and reliability in a wide range of…', 'Sharpe', 'Ball Valve', 'Domestic', 'Carbon Steel', `${PS}/series-c70.webp`),
  part('flow-control/industrial-valves/gate-globe-and-check-valves-flanged-and-wafer', 'SERIES 35', 'Cast, Flanged Gate Valves - Class 150, 300, & 600', 'Sharpe® metal-seated, cast, flanged gate valves provide superior performance and reliability in a wide range…', 'Sharpe', 'Gate Valve', 'Domestic', 'Carbon Steel', `${PS}/series-35.webp`),
  part('flow-control/industrial-valves/gate-globe-and-check-valves-forged-steel-asme-class', 'SERIES 3483', 'Forged Steel, Gate Valves - Class 800', 'Sharpe® metal-seated, forged steel, gate valves provide superior performance and reliability in a wide range…', 'Sharpe', 'Gate Valve', 'Domestic', 'Forged Steel', `${PS}/series-3483.webp`),
  part('flow-control/industrial-valves/gate-globe-and-check-valves-iron-and-steel-cwp-rated', 'SERIES 2027', 'Stainless Steel, Swing Check Valves - 200 CWP', 'Sharpe® metal-seated, stainless steel, swing check valves provide superior performance and reliability in a…', 'Sharpe', 'Check Valve', 'Domestic', 'Stainless Steel', `${PS}/series-2027.webp`),
  part('flow-control/industrial-valves/high-purity-ball-valves', 'SERIES N66', 'Tube Full Port, 3-Piece Ball Valves 1000 CWP & 600 CWP', 'Sharpe® polymer-seated, high-purity 3-piece ball valves provide superior performance and reliability in a…', 'Sharpe', 'Ball Valve', 'Domestic', 'Carbon Steel', `${PS}/series-n66.webp`),
  part('flow-control/industrial-valves/metal-seated-ball-valves', 'SERIES M70', 'Full Port, Metal-Seated, Flanged Ball Valves - Class 150 & 300, API 608', 'Sharpe® metal-seated, flanged ball valves provide superior performance and reliability in a wide range of…', 'Sharpe', 'Ball Valve', 'Domestic', 'Carbon Steel', `${PS}/series-m70.webp`),
  part('flow-control/industrial-valves/oil-patch-valves', 'SERIES OP50', 'Full Port 2-Piece Ball Valves', 'Sharpe® polymer-seated, ductile iron, 2-piece ball valves provide superior performance and reliability in the', 'Sharpe', 'Ball Valve', 'Domestic', 'Ductile Iron', `${PS}/series-op50.webp`),
  part('flow-control/industrial-valves/seal-welded-2-piece-ball-valves', 'SERIES 50B', 'Full Port, Seal Welded, 2-Piece Ball Valves - 2000 CWP & 1500 CWP', 'Sharpe® polymer-seated, seal-welded, 2-piece ball valves provide superior performance and reliability in a…', 'Sharpe', 'Ball Valve', 'Domestic', 'Carbon Steel', `${PS}/series-50b.webp`),
  part('flow-control/industrial-valves/valves-economy-and-contractor', 'SERIES 5457', 'Economy, Standard Port, 2-Piece Ball Valves - 1500 CWP', 'Sharpe® economy, polymer-seated, 2-piece CWP ball valves provide a lower cost solution in many applications.', 'Sharpe', 'Ball Valve', 'Domestic', 'Carbon Steel', `${PS}/series-5457.webp`),
  part('pipe-joining/gas-flexible-systems/csst-fittings-and-valves', 'WF01M', 'CSST Fittings & Valves', 'WardFlex® CSST fittings and valves for installation of a complete WardFlex system.', 'WardFlex', 'Tubing', 'Domestic', 'Stainless Steel', `${PS}/wf01m.webp`),
  part('pipe-joining/gas-flexible-systems/corrugated-stainless-tubing-csst', 'WT03', 'Corrugated Stainless Tubing (CSST)', 'WARDFlex® is a corrugated stainless steel tubing (CSST) system designed to distribute fuel gas.', 'WardFlex', 'Tubing', 'Domestic', 'Stainless Steel', `${PS}/wt03.webp`),
  part('pipe-joining/gas-flexible-systems/cutters', 'WC02R', 'Tubing Cutter', 'Provides clean cut when cutting WARDFlex® or WARDFlexMAX® tubing to the desired length.', 'WardFlex', 'Cutter', 'Domestic', 'Steel', `${PS}/wc02r.webp`),
  part('pipe-joining/gas-flexible-systems/manifolds-stub-outs-protection-other-accessories', 'WA04', 'Manifolds, Stub Outs, Protection, Other Accessories', 'WardFlex® accessories and components are necessary for complete install of a gas flexible system.Includes…', 'WardFlex', 'Accessory', 'Domestic', 'Stainless Steel', `${PS}/wa04.webp`),
  part('pipe-joining/gas-flexible-systems/regulators', 'WR02R', 'Regulators', 'Maxitrol Regulators are line regulators used to control and adjust pressures for 2.0 PSI and 5.0 PSI systems.', 'WardFlex', 'Regulator', 'Domestic', 'Stainless Steel', `${PS}/wr02r.webp`),
  part('pipe-joining/grooved/fittings/di-electric-fittings', '7091', 'DI-LOK® CTS Groove x IPS Groove Dielectric Fitting', 'DI-LOK® CTS Groove x IPS Groove Dielectric Fitting from Gruvlok.', 'Gruvlok', 'Dielectric Fitting', 'Domestic', 'Ductile Iron', `${PS}/7091.webp`),
  part('pipe-joining/grooved/fittings/expansion-joint', '7240', 'Expansion Joint', 'The Gruvlok® Figure 7240 Expansion Joint takes advantage of the axial expansion capabilities of the Gruvlok…', 'Gruvlok', 'Expansion Joint', 'Domestic', 'Ductile Iron', `${PS}/7240.webp`),
  part('pipe-joining/grooved/fittings/grooved-copper-fittings', 'GM610', '610 90˚ CTS Elbow', 'Figure 610 90° CTS Copper Elbow is standard radius, full flow, designed for installation with Gruvlok Copper…', 'Gruvlok', 'Elbow', 'Domestic', 'Copper', `${PS}/gm610.webp`),
  part('pipe-joining/grooved/fittings/grooved-stainless-steel-fittings', '7050SS', '90 Deg. Stainless Steel Elbow', 'Gruvlok Stainless Steel, Full-Flow Grooved fittings are made of lightweight, corrosion-resistant Type 304 and', 'Gruvlok', 'Elbow', 'Domestic', 'Stainless Steel', `${PS}/7050ss.webp`),
  part('pipe-joining/grooved/fittings/high-pressure-fittings', '65HPT', 'COOPLOK Tee, Standard Radius', 'COOPLOK Tee, Standard Radius from SCI.', 'SCI', 'Tee', 'Import', 'Ductile Iron', `${PS}/65hpt.webp`),
  part('pipe-joining/grooved/fittings/plain-end-fittings', '7050LRP', '90° LR Elbow', 'Gruvlok plain-end fittings are manufactured to provide minimum pressure drop and uniform flow.', 'Gruvlok', 'Elbow', 'Domestic', 'Ductile Iron', `${PS}/7050lrp.webp`),
  part('pipe-joining/grooved/flow-controls/ball-valves', 'GMBV835', 'BV835 Grooved End Ball Valve with Lever Handle and Gear Operator', 'The Model BV835 is a ductile iron, grooved end, regular port, two-piece ball valve that provides for…', 'Gruvlok', 'Ball Valve', 'Domestic', 'Ductile Iron', `${PS}/gmbv835.webp`),
  part('pipe-joining/grooved/flow-controls/butterfly-valves', '8000GR', 'Butterfly Valve', 'The Series 8000GR Butterfly Valve is for use in grooved-end piping systems 14" to 24".', 'Gruvlok', 'Butterfly Valve', 'Domestic', 'Ductile Iron', `${PS}/8000gr.webp`),
  part('pipe-joining/grooved/flow-controls/check-valves', '90G', 'Check Valve', 'Check Valve from Gruvlok.', 'Gruvlok', 'Check Valve', 'Domestic', 'Ductile Iron', `${PS}/90g.webp`),
  part('pipe-joining/grooved/flow-controls/hydronic-balancing', 'GBV-G', 'Grooved End Balancing Valve, Straight', 'The Series GBV is a multi-turn, Y-style globe valve designed for accurate determination and control of fluid…', 'Gruvlok', 'Balancing Valve', 'Domestic', 'Ductile Iron', `${PS}/gbv-g.webp`),
  { ...part('pipe-joining/grooved/flow-controls/tri-service-valves', 'FTV', 'FTV-A Tri-Service Valve, Angle', 'The Model FTV-S & FTV-A Tri-Service Valve is primarily designed for installation in…', 'Gruvlok', 'Valve', 'Domestic', 'Ductile Iron', `${PS}/ftv-grooved.webp`), id: 'ftv-grooved' },
  part('pipe-joining/grooved/flow-controls/valve-accessories', '758', '758G Grooved End Wye Strainer', 'For use in water, oil and gas piping to provide economical protection for pumps…', 'Gruvlok', 'Strainer', 'Domestic', 'Ductile Iron', `${PS}/758.webp`),
  part('pipe-joining/grooved/lubricants', 'LUBE', 'Gruvlok Lubricants - Standard, Xtreme, Quick Dry', 'Gruvlok® Lubricant is the standard lubricant that has been provided for use with Gruvlok products for years.', 'Gruvlok', 'Lubricant', 'Domestic', 'Other', `${PS}/lube.webp`),
  part('pipe-joining/grooved/pipe-connections/branch-outlets', 'MT1', 'MT-1 & MT-1A Threaded Mechanical Branch Tee', 'Mechanical branch connections are used for reducing branch outlets without welding.', 'SPF/Anvil', 'Tee', 'Domestic', 'Ductile Iron', `${PS}/mt1.webp`),
  part('pipe-joining/grooved/pipe-connections/hdpe-couplings', '7305', 'HDPE Coupling', 'The Gruvlok Figure 7305 HDPE Coupling is a cost effective, easy to assemble, mechanical joint for HDPE pipe…', 'Gruvlok', 'Coupling', 'Domestic', 'HDPE', `${PS}/7305.webp`),
  part('pipe-joining/grooved/pipe-connections/high-pressure-couplings', '65HPES', 'COOPLOK High Pressure Coupling with End Shield Gasket', 'COOPLOK High Pressure Coupling with End Shield Gasket from SCI.', 'SCI', 'Coupling', 'Import', 'Ductile Iron', `${PS}/65hpes.webp`),
  part('pipe-joining/grooved/pipe-connections/sock-it-fittings', '7107', 'Coupling', 'The Gruvlok® Sock-It® Piping Method provides a quick, secure and reliable method of joining plain-end steel…', 'Gruvlok', 'Coupling', 'Domestic', 'Carbon Steel', `${PS}/7107.webp`),
  part('pipe-joining/grooved/tools/roll-groovers', '1007', 'Roll Groover', 'Roll Groover from NAP.', 'NAP', 'Roll Groover', 'Domestic', 'Carbon Steel', `${PS}/1007.webp`),
  part('pipe-joining/high-pressure-fittings/fittings-swages-and-bull-plugs', 'JAN', 'Adapter Nipples', 'Adapter Nipples from Anvil.', 'Anvil', 'Nipple', 'Domestic', 'Forged Steel', `${PS}/jan.webp`),
  part('pipe-joining/high-pressure-fittings/forged-steel-fittings', '2103', 'Tees', 'ASC Engineered Solutions produces high quality forged steel threaded fittings in Class 2,000, 3,000 and…', 'Anvil', 'Tee', 'Domestic', 'Forged Steel', `${PS}/2103.webp`),
  part('pipe-joining/high-pressure-fittings/hammer-unions', '200', 'Hammer Union, 2,000 PSI', 'Anvil International manufactures a full line of hammer unions with threaded or butt-weld connections.', 'Catawissa', 'Union', 'Domestic', 'Forged Steel', `${PS}/200.webp`),
  part('pipe-joining/high-pressure-fittings/sci-forged-steel', '42CP3', '3000# Forged Carbon Steel Threaded Coupling', '3000# Forged Carbon Steel Threaded Coupling ASTM SA105N, NORMALIZED (Material), ASME B16.11 (Dimensions are…', 'SCI', 'Coupling', 'Import', 'Forged Steel', `${PS}/42cp3.webp`),
  part('pipe-joining/pipe-fittings/brass-and-bronze-fittings', '36HB1L', 'Lead-Free Brass 125# Threaded Hex Bushing', 'Lead-Free Brass 125# Threaded Hex Bushing, UL, Thread Protectors on all Male Threads.', 'SCI', 'Bushing', 'Import', 'Brass', `${PS}/36hb1l.webp`),
  part('pipe-joining/pipe-fittings/cast-iron-fittings', '351', '90° Elbow Straight', 'Anvil standard and extra heavy cast iron threaded fittings are manufactured in accordance with ASME-B16.4…', 'Anvil', 'Elbow', 'Domestic', 'Cast Iron', `${PS}/351.webp`),
  part('pipe-joining/pipe-fittings/ductile-iron-fittings', '3201', '90° Elbow', 'SCI Ductile Iron Pipe Fittings conform to ASME B16.3 dimensions.', 'SCI', 'Elbow', 'Import', 'Ductile Iron', `${PS}/3201.webp`),
  part('pipe-joining/pipe-fittings/flange-fittings', '38CR1', '150 lb. Ductile Iron Flanged Concentric Reducer', '150 lb. Ductile Iron Flanged Concentric Reducer from SCI.', 'SCI', 'Reducer', 'Import', 'Ductile Iron', `${PS}/38cr1.webp`),
  part('pipe-joining/pipe-fittings/malleable-iron-fittings', '1101', '90° Elbow', 'ASC offers the broadest line of malleable iron fitting sizes in both black and galvanized finishes.', 'Anvil', 'Elbow', 'Domestic', 'Malleable Iron', `${PS}/1101.webp`),
  part('pipe-joining/pipe-fittings/merchant-steel-fittings', '23MC', 'Merchant Steel Threaded Black Merchant Coupling', 'Merchant Steel Threaded Black Merchant Coupling', 'SCI', 'Coupling', 'Import', 'Carbon Steel', `${PS}/23mc.webp`),
  part('pipe-joining/pipe-fittings/pumping-tees-and-pup-joints', 'Pumping Tee', 'Pump Flow Tee', 'The Anvil Pumping Tee is specifically designed to withstand the rugged demands of the oilfield industry.', 'Anvil', 'Tee', 'Domestic', 'Malleable Iron', `${PS}/pumping-tee.webp`),
  part('pipe-joining/pipe-fittings/stainless-steel-fittings', '61CG1', 'COOPLET® 300# Grooved Weld Outlet', 'COOPLET® 300# Grooved Weld Outlet, UL', 'SCI', 'Outlet', 'Import', 'Stainless Steel', `${PS}/61cg1.webp`),
  part('pipe-joining/pipe-nipples-and-couplings/domestic-pipe-nipples-and-couplings', '339', 'Welded Std. Black Sch. 40', 'Anvil\'s Beck Brand is the nation\'s top manufacturer of high quality steel pipe nipples and steel couplings.', 'Beck', 'Nipple', 'Domestic', 'Carbon Steel', `${PS}/339.webp`),
  part('pipe-joining/pipe-nipples-and-couplings/import-pipe-nipples-and-couplings', '86NI4', 'Schedule 40 Seamless Red Brass Nipple', 'Schedule 40 Seamless Red Brass Nipple.', 'SCI', 'Nipple', 'Import', 'Brass', `${PS}/86ni4.webp`),
  part('pipe-joining/plumbing-specialties/pvc', 'SERIES 3200', 'CPVC Compression Coupling', 'CPVC Compression Coupling, Copper tube sizes, Certified to NSF/ANSI 14', 'SCI', 'Coupling', 'Import', 'PVC', `${PS}/series-3200.webp`),
  part('pipe-joining/plumbing-specialties/sink-and-shower-drains', '6', 'Lift Lock Tub Drain', 'Lift Lock Tub Drain from SCI.', 'SCI', 'Drain', 'Import', 'Carbon Steel', `${PS}/6.webp`),
  part('pipe-joining/press-products/carbon-steel', 'SP707', 'SCI Press - Carbon Adapters & Reducers', 'SCI Press - Carbon Adapters & Reducers from SCI.', 'SCI', 'Adapter', 'Import', 'Carbon Steel', `${PS}/sp707.webp`),
  part('pipe-joining/press-products/copper-press', 'SP605', 'SCI Press - Copper Couplings & Coupling Reducer', 'SCI Press - Copper Couplings & Coupling Reducer from SCI.', 'SCI', 'Coupling', 'Import', 'Copper', `${PS}/sp605.webp`),
  part('pipe-joining/press-products/stainless-steel-press', 'SP807', 'SCI Press - Stainless Steel Adapters', 'SCI Press - Stainless Steel Adapters from SCI.', 'SCI', 'Adapter', 'Import', 'Stainless Steel', `${PS}/sp807.webp`),
  part('fire-protection/fabrication-equipment/cutting', 'NAP BCM', 'Big Cut Machine', 'Complete air plasma system* for fast and clean cutting of pipe ranging from 2" - 18."', 'NAP', 'Cutter', 'Domestic', 'Steel', `${PS}/nap-bcm.webp`),
  part('fire-protection/fabrication-equipment/grooving', '3007', 'Roll Groover', 'Roll Groover from NAP.', 'NAP', 'Roll Groover', 'Domestic', 'Carbon Steel', `${PS}/3007.webp`),
  part('fire-protection/fabrication-equipment/thread-line', 'NAP ASM', 'Auto Saw Machine', 'Complete cutting equipment system for small sizes 1/2" - 2-1/2" pipe, fabrication machine utilizes a cold saw.', 'NAP', 'Cutter', 'Domestic', 'Steel', `${PS}/nap-asm.webp`),
  part('fire-protection/fabrication-equipment/welders', 'NAP LW', 'Line Welder', 'Welding system designed for welding 1/2", 3/4" and 1" outlets on 1 1/4" - 3" pipe.', 'NAP', 'Welder', 'Domestic', 'Steel', `${PS}/nap-lw.webp`),
  part('fire-protection/fire-sprinkler-accessories/accessories', '11-565', 'Pressure Gauge Kits', 'Each FPPI Pressure Gauge Kit contains a pressure gauge, 1/4" 3-way valve*, 1/4" x 4" galvanized pipe nipple…', 'FPPI', 'Gauge Kit', 'Domestic', 'Brass', `${PS}/11-565.webp`),
  part('fire-protection/fire-sprinkler-accessories/brass-trim', '06-804', 'Globe Valves', 'FPPI® Globe Valves are specifically designed for use in fire sprinkler systems.', 'FPPI', 'Globe Valve', 'Domestic', 'Brass', `${PS}/06-804.webp`),
  part('fire-protection/fire-sprinkler-accessories/sealants-and-lubricants', '03-161', 'ThreadFit CLEAR Cutting Oil', 'ThreadFit® CLEAR Cutting Oil expands on ThreadFit\'s proven lubricating properties in a new, light colored…', 'FPPI', 'Lubricant', 'Domestic', 'Other', `${PS}/03-161.webp`),
  part('fire-protection/flexible-pipe-and-loops', 'FFP', 'FlexHead® Flexible Pipe', 'Flexhead® Flexible Pipe (FFP) products are stainless steel hoses and available with SLT in piping design…', 'FlexHead', 'Flexible Hose', 'Domestic', 'Stainless Steel', `${PS}/ffp.webp`),
  part('fire-protection/flex-hoses/sprinkflex', 'HB-7', 'SprinkFLEX® Braided Hose & Components', 'SprinkFLEX® Braided Hoses offer installers an economic solution for connecting sprinklers to branch lines.', 'SprinkFlex', 'Flexible Hose', 'Domestic', 'Stainless Steel', `${PS}/hb-7.webp`),
  part('fire-protection/o-lets', 'MTM40', 'MTM-40 & GR-40 SPF Welded Outlet Fittings', 'SPF Welded Outlet Fittings offer the user a high strength, low cost forged threaded and grooved line of…', 'SPF/Anvil', 'Outlet', 'Domestic', 'Forged Steel', `${PS}/mtm40.webp`),
  part('fire-protection/seismic-bracing/seismic-braces', 'AF035', 'Model K Brace Clamp', 'Model K Brace Clamp from AFCON.', 'AFCON', 'Seismic Brace', 'Domestic', 'Carbon Steel', `${PS}/af035.webp`),
  part('fire-protection/seismic-bracing/seismic-restraints', 'AF090R', 'Retrofit Restraining Strap', 'Retrofit Restraining Strap from AFCON.', 'AFCON', 'Seismic Brace', 'Domestic', 'Carbon Steel', `${PS}/af090r.webp`),
  part('fire-protection/seismic-bracing/system-pipe-attachments', 'AF775', 'Longitudinal & Lateral Seismic Clamp', 'Longitudinal & Lateral Seismic Clamp from AFCON.', 'AFCON', 'Clamp', 'Domestic', 'Carbon Steel', `${PS}/af775.webp`),
  part('fire-protection/valves-and-valve-accessories-flow-controls/butterfly-valves', 'BFV1', 'SPF BFV-1 Grooved End Butterfly Valve', 'SPF Anvil Figure SPF BFV-1 Grooved End Butterfly Valve is UL Listed and FM Approved as a system control valve.', 'SPF/Anvil', 'Butterfly Valve', 'Domestic', 'Carbon Steel', `${PS}/bfv1.webp`),
  { ...part('fire-protection/valves-and-valve-accessories-flow-controls/check-valves', '78FP', 'Check Valve', 'The Gruvlok® 78FP UL/ULC Listed and FM Approved Check Valve is a compact, cost effective valve, designed for…', 'Gruvlok', 'Check Valve', 'Domestic', 'Carbon Steel', `${PS}/78fp-valves-and-valve-accessories-flow-controls.webp`), id: '78fp-valves-and-valve-accessories-flow-controls' },
  part('fire-protection/valves-and-valve-accessories-flow-controls/kennedy-valve-ul-ulc-fm-products', 'KV2945W', 'Kennedy Valve UL / FM Indicator Posts', 'Kennedy Valve’s Indicator Posts are used to operate inaccessible resilient wedge gate valves and visually…', 'Kennedy', 'Indicator Post', 'Domestic', 'Carbon Steel', `${PS}/kv2945w.webp`),
  part('support-systems/bolted-framing/anvil-shields', '20', 'Anvil Shields - Strut Shield', 'Strut Shield - Anvil Shields Fig 20', 'Anvil', 'Insulation Shield', 'Domestic', 'Carbon Steel', `${PS}/20.webp`),
  part('support-systems/bolted-framing/anvil-strut-channel-and-accessories', 'AS200EH', 'AS 200EH Channel with Elongated Holes', 'Anvil-Strut channels are manufactured by a series of forming dies, or rolls, which progressively cold work…', 'Anvil-Strut', 'Channel', 'Domestic', 'Carbon Steel', `${PS}/as200eh.webp`),
  part('support-systems/pipe-hangers/anvil-shields', '30', 'Anvil Shields - Universal Shield', 'Universal Shield - Anvil Shields Fig 30', 'Anvil', 'Insulation Shield', 'Domestic', 'Carbon Steel', `${PS}/30.webp`),
  part('support-systems/pipe-hangers/cable-hangers', 'C151', 'Cable 90 Eyelet', 'Cable 90 Eyelet from Anvil.', 'Anvil', 'Hanger', 'Domestic', 'Carbon Steel', `${PS}/c151.webp`),
  part('support-systems/pipe-hangers/guides-and-slides', '257', 'Structural Tee Slide Assembly', 'Structural Tee Slide Assembly from Anvil.', 'Anvil', 'Pipe Guide', 'Domestic', 'Carbon Steel', `${PS}/257.webp`),
  part('support-systems/pipe-hangers/h-block-rooftop-supports', 'HBS', 'HBS-H-Block Supports with Steel Channel', 'Like all of the H-Block supports, the HBS Series is perfect for supporting natural gas and refrigeration…', 'Anvil-Strut', 'Channel', 'Domestic', 'Carbon Steel', `${PS}/hbs.webp`),
  part('support-systems/pipe-hangers/hanger-rods-and-accessories', '146', 'Cont. Threaded Rod', 'Cont. Threaded Rod from Anvil.', 'Anvil', 'Hanger', 'Domestic', 'Carbon Steel', `${PS}/146.webp`),
  part('support-systems/pipe-hangers/insulation-shields', 'SEISMICSHIELD', 'Seismic Shield Insulation Protection Shield', 'Seismic Shield ® is an innovative insulation protection shield offered by Value Engineered Products (VEP).', 'VEP', 'Insulation Shield', 'Domestic', 'Carbon Steel', `${PS}/seismicshield.webp`),
  part('support-systems/pipe-hangers/pipe-attachments', '260', 'Adjustable Clevis Hanger', 'Adjustable Clevis Hanger from Anvil.', 'Anvil', 'Hanger', 'Domestic', 'Carbon Steel', `${PS}/260.webp`),
  part('support-systems/pipe-hangers/pipe-rolls-and-saddles', '181', 'Adjustable Steel Yoke Pipe Roll', 'Adjustable Steel Yoke Pipe Roll from Anvil.', 'Anvil', 'Pipe Roll', 'Domestic', 'Carbon Steel', `${PS}/181.webp`),
  part('support-systems/pipe-hangers/pre-insulated-inserts', 'CHILLSHIELD', 'Chill-Shield', 'Chill-Shields are 360o shields designed to meet a broad range of pipe support applications on low temperature', 'VEP', 'Insulation Shield', 'Domestic', 'Carbon Steel', `${PS}/chillshield.webp`),
  part('support-systems/pipe-hangers/pre-insulated-supports', 'CUSPREINSUP', 'Custom Pre-Insulated Supports - Pipe Shoes', 'Value Engineered Products offers a large variety of stock products.', 'VEP', 'Support', 'Domestic', 'Carbon Steel', `${PS}/cuspreinsup.webp`),
  part('support-systems/pipe-hangers/stanchions-and-supports', '264', 'Adjustable Pipe Saddle Support', 'Adjustable Pipe Saddle Support from Anvil.', 'Anvil', 'Pipe Roll', 'Domestic', 'Carbon Steel', `${PS}/264.webp`),
  part('support-systems/pipe-hangers/trapeze', '45', 'Channel Assembly', 'Channel Assembly from Anvil.', 'Anvil', 'Channel', 'Domestic', 'Carbon Steel', `${PS}/45.webp`),
  part('support-systems/seismic-bracing/seismic-braces', 'AF771', 'Sway Brace Swivel Attachment', 'Sway Brace Swivel Attachment from AFCON.', 'AFCON', 'Seismic Brace', 'Domestic', 'Carbon Steel', `${PS}/af771.webp`),
  part('support-systems/seismic-bracing/seismic-restraints', 'AF777', 'Swivel Attachment', 'Swivel Attachment from AFCON.', 'AFCON', 'Seismic Brace', 'Domestic', 'Carbon Steel', `${PS}/af777.webp`),
  part('support-systems/seismic-bracing/system-pipe-attachments', 'AF001', 'Q Brace Clamp', 'Q Brace Clamp from AFCON.', 'AFCON', 'Seismic Brace', 'Domestic', 'Carbon Steel', `${PS}/af001.webp`),
  part('performance-products/engineered-pipe-supports-and-snubbers/constant-supports', '80-V', 'Constant Supports, Model R, Standard and Corrosion Resistant', 'Our constant supports are the industry standard, providing reliable service for both big and small projects.', 'Anvil EPS', 'Support', 'Domestic', 'Carbon Steel', `${PS}/80-v.webp`),
  part('performance-products/engineered-pipe-supports-and-snubbers/engineered-clamps-and-rollers', '170', 'Horizontal Traveler', 'Horizontal Traveler from Anvil EPS.', 'Anvil EPS', 'Clamp', 'Domestic', 'Carbon Steel', `${PS}/170.webp`),
  part('performance-products/engineered-pipe-supports-and-snubbers/hydraulic-snubbers', 'C-200', 'Hydraulic Snubber with Extension, Standard and Corrosion Resistant', 'Hydraulic Snubbers allow free thermal movement of piping and equipment during normal operation.', 'Anvil EPS', 'Snubber', 'Domestic', 'Carbon Steel', `${PS}/c-200.webp`),
  part('performance-products/engineered-pipe-supports-and-snubbers/mechanical-snubbers', 'PSA 1', 'Mechanical Snubber PSA 1, 3, 10', 'The Basic-PSA Mechanical Snubber is used to prevent shock forces from causing damaging motions in piping…', 'Basic PSA', 'Snubber', 'Domestic', 'Carbon Steel', `${PS}/psa-1.webp`),
  part('performance-products/engineered-pipe-supports-and-snubbers/pipe-shoes-and-rollers', '76SD', 'Fabricated Roller for Large Diameter Pipe', 'Fabricated Roller for Large Diameter Pipe from Anvil EPS.', 'Anvil EPS', 'Support', 'Domestic', 'Carbon Steel', `${PS}/76sd.webp`),
  part('performance-products/engineered-pipe-supports-and-snubbers/sway-braces', '296', '296 Sway Brace - Standard & Corrosion Resistant', 'Our vibration controls and sway braces provide restoring force to dampen transient loads.', 'Anvil EPS', 'Seismic Brace', 'Domestic', 'Carbon Steel', `${PS}/296.webp`),
  part('performance-products/engineered-pipe-supports-and-snubbers/sway-struts', '222', 'Mini-Sway Strut 222 & C222 - Standard & Corrosion Resistant', 'Sway struts provide double acting restraining forces along the axis of the strut.', 'Anvil EPS', 'Seismic Brace', 'Domestic', 'Carbon Steel', `${PS}/222.webp`),
  part('performance-products/engineered-pipe-supports-and-snubbers/variable-springs', '82', '82 Short Spring Hangers - Standard & Corrosion Resistant', 'Variable spring hangers provide economical support for piping systems with vertical thermal expansion.', 'Anvil EPS', 'Hanger', 'Domestic', 'Carbon Steel', `${PS}/82.webp`),
  part('performance-products/nuclear-dod-doe-products/constant-supports', '80-VN', 'Constant Supports - Nuclear', 'Our constant supports are the industry standard, providing reliable service for both big and small projects.', 'Anvil EPS', 'Support', 'Domestic', 'Carbon Steel', `${PS}/80-vn.webp`),
  part('performance-products/nuclear-dod-doe-products/hanger-rods-and-accessories', '290', 'Weldless Eye Nut - RH', 'Weldless Eye Nut - RH from Anvil.', 'Anvil', 'Hanger', 'Domestic', 'Carbon Steel', `${PS}/290.webp`),
  part('performance-products/nuclear-dod-doe-products/hydraulic-snubbers', '200N', 'Hydraulic Snubber with Extension - Nuclear', 'Hydraulic Snubbers allow free thermal movement of piping and equipment during normal operation.', 'Anvil EPS', 'Snubber', 'Domestic', 'Carbon Steel', `${PS}/200n.webp`),
  part('performance-products/nuclear-dod-doe-products/mechanical-snubbers', 'PSA 3', 'Mechanical Snubber PSA 1, 3, 10', 'The Basic-PSA Mechanical Snubber is used to prevent shock forces from causing damaging motions in piping…', 'Basic PSA', 'Snubber', 'Domestic', 'Carbon Steel', `${PS}/psa-3.webp`),
  part('performance-products/nuclear-dod-doe-products/pipe-and-structural-attachments', '212', 'Medium Pipe Clamp', 'Medium Pipe Clamp from Anvil.', 'Anvil', 'Clamp', 'Domestic', 'Carbon Steel', `${PS}/212.webp`),
  part('performance-products/nuclear-dod-doe-products/sway-struts', '211N', 'Sway Strut 211N & 640N - Nuclear', 'Sway struts provide double acting restraining forces along the axis of the strut.', 'Anvil EPS', 'Seismic Brace', 'Domestic', 'Carbon Steel', `${PS}/211n.webp`),
  part('performance-products/nuclear-dod-doe-products/u-bolts-pipe-straps-and-anchors', '137S', 'Special U-Bolt', 'Special U-Bolt from Anvil.', 'Anvil', 'Accessory', 'Domestic', 'Carbon Steel', `${PS}/137s.webp`),
  part('performance-products/nuclear-dod-doe-products/variable-springs', '82N', 'Short Spring Hangers - Nuclear', 'Variable spring hangers provide economical support for piping systems with vertical thermal expansion.', 'Anvil EPS', 'Hanger', 'Domestic', 'Carbon Steel', `${PS}/82n.webp`),
  part('fpp/fire-sprinkler-accessories/accessories', '02-615', 'One-Piece Sprinkler Head Guard', 'FPPI sprinkler head guards protect sprinkler heads from light contact in warehouses and similar spaces.', 'FPPI', 'Accessory', 'Domestic', 'Brass', `${PS}/02-615.webp`),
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

/** Values of one filter group on a part. Origin can hold more than one value; size gives every nominal size in its range. */
export function partSearchValues(item: PartSearchPart, key: PartSearchFilterKey): string[] {
  if (key === 'size') {
    return NOMINAL_SIZES.filter((inches) => inches >= item.sizes.min && inches <= item.sizes.max).map(String);
  }
  const value = item[key];
  return Array.isArray(value) ? value : [value];
}

/** What the user sees for a filter value: sizes as `1¼"`, everything else as it is. */
export function partSearchFilterValueLabel(key: PartSearchFilterKey, value: string): string {
  return key === 'size' ? formatPartSearchSize(Number(value)) : value;
}

/** Order of the values in a filter list: sizes from small to large, everything else A–Z. */
export function comparePartSearchFilterValues(key: PartSearchFilterKey, a: string, b: string): number {
  if (key === 'size') return Number(a) - Number(b);
  return a.localeCompare(b, 'en', { numeric: true, sensitivity: 'base' });
}

/**
 * Typed text in the Size list: `4`, `4"`, `4 in` and `4 inch` all find 4". A start match, so `1` also finds 1¼" and
 * 1½", and `1.5` finds 1½".
 */
export function matchesPartSearchSizeInput(value: string, input: string): boolean {
  const term = input
    .toLowerCase()
    .replace(/\s*(?:"|”|″|inch(?:es)?|in)\s*$/, '')
    .trim();
  if (!term) return true;
  return value.startsWith(term) || formatPartSearchSize(Number(value)).replace(/"$/, '').startsWith(term);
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
