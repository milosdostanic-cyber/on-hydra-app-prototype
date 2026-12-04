import type { Brace, SeisBraceFile, SeismicDesign } from '../types';

/**
 * Seed seismic designs + braces, scoped by construction `projectId` so the top-bar project
 * switcher shows distinct fixtures per job site.
 *
 * Values follow the real Seis Brace app (NFPA 13 code values, "FM Approved" / "UL Listed",
 * structure and fastener wording from the wizard).
 *
 * States covered:
 * - Project '1': three designs; one with several braces (complete, incomplete, user-defined
 *   values), one riser design, one design with zero braces.
 * - Project '2': single design with two braces, already sent to Submittal Manager (pkg-sb-2001).
 * - Project '3': single design, no braces (empty brace table).
 * - Projects '4'/'5': no designs (zero-state landing).
 */
export const SEISMIC_DESIGNS_SEED: SeismicDesign[] = [
  {
    id: 'sd-1001',
    projectId: '1',
    name: 'Level 2 Mechanical - Fire Protection',
    displayName: 'Level 2 Mechanical - Fire Protection',
    projectDate: '2026-05-12T00:00:00.000Z',
    codeRequirement: 'NFPA_13_2022',
    loadType: 'UL',
    unit: 'IMPERIAL',
    notes: 'Sprinkler mains and branch lines, levels 2 and 3.',
  },
  {
    id: 'sd-1002',
    projectId: '1',
    name: 'Roof Riser Bracing',
    displayName: 'Roof Riser Bracing',
    projectDate: '2026-05-20T00:00:00.000Z',
    codeRequirement: 'NFPA_13_2025',
    loadType: 'FM',
    unit: 'IMPERIAL',
    notes: 'Four-way riser braces at the roof level.',
  },
  {
    id: 'sd-1003',
    projectId: '1',
    name: 'Parking Garage - Dry System',
    displayName: 'Parking Garage - Dry System',
    projectDate: '2026-06-03T00:00:00.000Z',
    codeRequirement: 'NFPA_13_2019',
    loadType: 'UL',
    unit: 'IMPERIAL',
  },
  {
    id: 'sd-2001',
    projectId: '2',
    name: 'Office Park - Standpipe Bracing',
    displayName: 'Office Park - Standpipe Bracing',
    projectDate: '2026-04-30T00:00:00.000Z',
    codeRequirement: 'NFPA_13_2016',
    loadType: 'UL',
    unit: 'IMPERIAL',
  },
  {
    id: 'sd-3001',
    projectId: '3',
    name: 'Retail Plaza - Draft Design',
    displayName: 'Retail Plaza - Draft Design',
    projectDate: '2026-05-02T00:00:00.000Z',
    codeRequirement: 'NFPA_13_2022_TIA_22_8',
    loadType: 'FM',
    unit: 'METRIC',
  },
];

export const BRACES_SEED: Brace[] = [
  {
    id: 'br-1',
    seismicDesignId: 'sd-1001',
    name: 'B-101',
    displayName: 'B-101',
    drawingRef: 'FP-201',
    qty: 4,
    seismicLoad: 1820,
    structure: 'Cracked Concrete',
    braceDescription: 'LAT_ORIENTATION',
    fastener: 'Wedge Anchor: ABC, 1/2"',
    attachments: 'AF075 / AF730',
    status: 'COMPLETE',
    cpValue: 0.42,
    order: 0,
    isStructureUserDefined: false,
    isFastenerUserDefined: false,
  },
  {
    id: 'br-2',
    seismicDesignId: 'sd-1001',
    name: 'B-102',
    displayName: 'B-102',
    drawingRef: 'FP-201',
    qty: 2,
    seismicLoad: 2440,
    structure: 'I-Beam/Joist',
    braceDescription: 'LAT_LONG_ORIENTATION',
    fastener: 'Seismic Beam Attachment',
    attachments: 'AF076 / AF730',
    status: 'COMPLETE',
    cpValue: 0.5,
    order: 1,
    isStructureUserDefined: false,
    isFastenerUserDefined: false,
  },
  {
    id: 'br-6',
    seismicDesignId: 'sd-1001',
    name: 'B-104',
    displayName: 'B-104',
    drawingRef: 'FP-202',
    qty: 6,
    seismicLoad: 1310,
    structure: 'Cracked Concrete',
    braceDescription: 'LONG_ORIENTATION',
    fastener: 'Wedge Anchor: DEF, 1/2"',
    attachments: 'AF075 / AF001',
    status: 'COMPLETE',
    cpValue: 0.42,
    order: 2,
    isStructureUserDefined: false,
    isFastenerUserDefined: false,
  },
  {
    id: 'br-3',
    seismicDesignId: 'sd-1001',
    name: 'B-103',
    displayName: 'B-103',
    drawingRef: null,
    qty: null,
    seismicLoad: 0,
    structure: 'Precast tee',
    braceDescription: 'LONG_ORIENTATION',
    fastener: 'Screw Anchor: ABC, 1/2"',
    attachments: '-',
    status: 'INCOMPLETE',
    cpValue: 0.42,
    order: 3,
    isStructureUserDefined: true,
    isFastenerUserDefined: false,
  },
  {
    id: 'br-7',
    seismicDesignId: 'sd-1001',
    name: 'B-105',
    displayName: 'B-105',
    drawingRef: 'FP-203',
    qty: 3,
    seismicLoad: 980,
    structure: 'Steel',
    braceDescription: 'LAT_ORIENTATION',
    fastener: 'Beam clamp 5/8"',
    attachments: 'AF727 / AF735',
    status: 'COMPLETE',
    cpValue: 0.42,
    order: 4,
    isStructureUserDefined: false,
    isFastenerUserDefined: true,
  },
  {
    id: 'br-8',
    seismicDesignId: 'sd-1002',
    name: 'R-1',
    displayName: 'R-1',
    drawingRef: 'FP-401',
    qty: 2,
    seismicLoad: 3640,
    structure: 'Cracked Concrete',
    braceDescription: 'VERTICAL_ORIENTATION',
    fastener: 'Wedge Anchor: AE & BD, 5/8"',
    attachments: 'AF700 / AF735',
    status: 'COMPLETE',
    cpValue: 0.68,
    order: 0,
    isStructureUserDefined: false,
    isFastenerUserDefined: false,
  },
  {
    id: 'br-9',
    seismicDesignId: 'sd-1002',
    name: 'R-2',
    displayName: 'R-2',
    drawingRef: 'FP-401',
    qty: 2,
    seismicLoad: 3410,
    structure: 'Cracked Concrete',
    braceDescription: 'VERTICAL_ORIENTATION',
    fastener: 'Wedge Anchor: AE & BD, 5/8"',
    attachments: 'AF700 / AF735',
    status: 'COMPLETE',
    cpValue: 0.68,
    order: 1,
    isStructureUserDefined: false,
    isFastenerUserDefined: false,
  },
  {
    id: 'br-4',
    seismicDesignId: 'sd-2001',
    name: 'SP-1',
    displayName: 'SP-1',
    drawingRef: 'SP-100',
    qty: 6,
    seismicLoad: 3120,
    structure: 'Cracked Concrete',
    braceDescription: 'VERTICAL_ORIENTATION',
    fastener: 'Wedge Anchor: GHI, 5/8"',
    attachments: 'AF700 / AF735',
    status: 'COMPLETE',
    cpValue: 0.55,
    order: 0,
    isStructureUserDefined: false,
    isFastenerUserDefined: false,
  },
  {
    id: 'br-5',
    seismicDesignId: 'sd-2001',
    name: 'SP-2',
    displayName: 'SP-2',
    drawingRef: 'SP-100',
    qty: 3,
    seismicLoad: 1560,
    structure: 'I-Beam/Joist',
    braceDescription: 'LAT_ORIENTATION',
    fastener: 'Seismic Beam Attachment',
    attachments: 'AF075 / AF730',
    status: 'COMPLETE',
    cpValue: 0.42,
    order: 1,
    isStructureUserDefined: false,
    isFastenerUserDefined: false,
  },
];

export const SEISBRACE_FILES_SEED: SeisBraceFile[] = [
  {
    id: 'file-1',
    projectId: '1',
    title: 'Seismic calculations report',
    filename: 'L2-mechanical-seismic-report.pdf',
    kind: 'submittal',
  },
  {
    id: 'file-2',
    projectId: '1',
    title: 'Fastener calculations (uploaded)',
    filename: 'hilti-kwik-bolt-tz2-calcs.pdf',
    kind: 'user',
  },
  {
    id: 'file-3',
    projectId: '2',
    title: 'Standpipe seismic report',
    filename: 'office-park-standpipe-report.pdf',
    kind: 'submittal',
  },
];

/**
 * Step 5 part picks for the seed braces (the seed rows have no full `config`). Used to send a
 * design to Submittal Manager (SUBMGR-26). Incomplete braces have no picks.
 */
export const SEED_BRACE_PART_PICKS: Record<
  string,
  { swivelTypeId: string; pipeAttachmentId: string; structuralAttachmentId: string }
> = {
  'br-1': { swivelTypeId: 'sw-4a', pipeAttachmentId: 'pa-200', structuralAttachmentId: 'st-1' },
  'br-2': { swivelTypeId: 'sw-4l', pipeAttachmentId: 'pa-200', structuralAttachmentId: 'st-2' },
  'br-4': { swivelTypeId: 'sw-4r', pipeAttachmentId: 'pa-202', structuralAttachmentId: 'st-1' },
  'br-5': { swivelTypeId: 'sw-4a', pipeAttachmentId: 'pa-200', structuralAttachmentId: 'st-3' },
  'br-6': { swivelTypeId: 'sw-4a', pipeAttachmentId: 'pa-201', structuralAttachmentId: 'st-1' },
  'br-7': { swivelTypeId: 'sw-4h', pipeAttachmentId: 'pa-202', structuralAttachmentId: 'st-2' },
  'br-8': { swivelTypeId: 'sw-4r', pipeAttachmentId: 'pa-202', structuralAttachmentId: 'st-1' },
  'br-9': { swivelTypeId: 'sw-4r', pipeAttachmentId: 'pa-202', structuralAttachmentId: 'st-1' },
};

/** Seed part picks of a brace, also for a copy of a seed brace (`seedPartsFromId`). */
export function seedPartPicksFor(brace: Pick<Brace, 'id' | 'seedPartsFromId'>) {
  return (
    SEED_BRACE_PART_PICKS[brace.id] ??
    (brace.seedPartsFromId ? SEED_BRACE_PART_PICKS[brace.seedPartsFromId] : undefined)
  );
}
