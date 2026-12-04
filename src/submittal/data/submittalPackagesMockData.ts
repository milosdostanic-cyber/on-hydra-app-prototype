import type { SubmittalPackage } from '../types';

/**
 * Seed submittal packages, scoped by construction `projectId` so the top-bar project switcher
 * shows distinct fixtures per job site. Catalog part keys and figure numbers reference the shared
 * catalog demo data (`src/catalog/catalogDemoData.ts`), so part images and links work.
 *
 * States covered:
 * - Project '1': three packages. One with several parts, one with one part, one empty.
 *   Design "Level 2 Mechanical - Fire Protection" has not been sent yet, so the SeisBrace send flow
 *   (SUBMGR-26) can be tried from the start.
 * - Project '2': a package linked to the SeisBrace design "Office Park - Standpipe Bracing"
 *   (parts and quantities match the seed braces, so it shows "Up to date"), plus a manual package.
 * - Project '3': one empty package.
 * - Projects '4'/'5': no packages (empty state).
 */
export const SUBMITTAL_PACKAGES_SEED: SubmittalPackage[] = [
  {
    id: 'pkg-1001',
    projectId: '1',
    name: 'Level 2 Mechanical Room - Submittal Rev 2',
    updatedAt: '2026-05-28T15:12:00.000Z',
    parts: [
      { id: 'pp-1', partKey: 'p-100', displayName: 'C9-CL CenterLOK™ Coupling with Sabertooth', figureNumber: 'C9-CL' },
      { id: 'pp-2', partKey: 'p-300', displayName: 'Grooved coupling 4 inch FireLock style 005', figureNumber: '005' },
      { id: 'pp-3', partKey: 'p-400', displayName: 'Standard response sprinkler head 155F pendent', figureNumber: 'TY323' },
      { id: 'pp-4', partKey: 'p-700', displayName: 'Check valve grooved 300 PSI 4 inch', figureNumber: '717' },
      { id: 'pp-5', partKey: 'p-1000', displayName: 'Waterflow switch vane type for alarm riser', figureNumber: 'VSR' },
    ],
  },
  {
    id: 'pkg-1002',
    projectId: '1',
    name: 'Riser Detail Package',
    updatedAt: '2026-05-30T09:45:00.000Z',
    parts: [
      { id: 'pp-6', partKey: 'p-500', displayName: 'Gate valve flanged class 150 6 inch', figureNumber: 'GV150' },
      { id: 'pp-7', partKey: 'p-900', displayName: 'Flexible sprinkler drop assembly 1 inch adjustable', figureNumber: 'FD-1' },
    ],
  },
  {
    id: 'pkg-1003',
    projectId: '1',
    name: 'Electrical',
    updatedAt: '2026-05-31T11:20:00.000Z',
    parts: [],
  },
  {
    id: 'pkg-sb-2001',
    projectId: '2',
    name: 'SeisBrace – Office Park - Standpipe Bracing',
    updatedAt: '2026-05-02T10:30:00.000Z',
    source: {
      kind: 'seisbrace',
      seismicDesignId: 'sd-2001',
      designName: 'Office Park - Standpipe Bracing',
      syncedAt: '2026-05-02T10:30:00.000Z',
      // Must match `designSubmittalParts` for the seed braces br-4 (qty 6) and br-5 (qty 3).
      signature: 'sb-pa-200:3|sb-pa-202:6|sb-st-1:6|sb-st-3:3|sb-sw-4a:3|sb-sw-4r:6',
    },
    parts: [
      { id: 'pp-pkg-sb-2001-sb-sw-4r', partKey: 'sb-sw-4r', displayName: 'Sway Brace Swivel AF700', figureNumber: 'AF700', qty: 6, fromSeisBrace: true },
      { id: 'pp-pkg-sb-2001-sb-pa-202', partKey: 'sb-pa-202', displayName: 'Sway Brace Fitting AF735 (1 NPS – 8 NPS)', figureNumber: 'AF735', qty: 6, fromSeisBrace: true },
      { id: 'pp-pkg-sb-2001-sb-st-1', partKey: 'sb-st-1', displayName: 'Concrete wedge anchor assembly', figureNumber: 'Fig. 510', qty: 6, fromSeisBrace: true },
      { id: 'pp-pkg-sb-2001-sb-sw-4a', partKey: 'sb-sw-4a', displayName: 'Sway Brace Swivel AF075', figureNumber: 'AF075', qty: 3, fromSeisBrace: true },
      { id: 'pp-pkg-sb-2001-sb-pa-200', partKey: 'sb-pa-200', displayName: 'Sway Brace Fitting AF730 (1 NPS – 2 NPS)', figureNumber: 'AF730', qty: 3, fromSeisBrace: true },
      { id: 'pp-pkg-sb-2001-sb-st-3', partKey: 'sb-st-3', displayName: 'Bar joist attachment', figureNumber: 'Fig. 660', qty: 3, fromSeisBrace: true },
      { id: 'pp-8', partKey: 'p-600', displayName: 'Threaded rod seismic brace hardware kit', figureNumber: 'SB100' },
    ],
  },
  {
    id: 'pkg-2001',
    projectId: '2',
    name: 'Fire Protection - Phase 1 Submittal',
    updatedAt: '2026-04-25T14:05:00.000Z',
    parts: [
      { id: 'pp-9', partKey: 'p-300', displayName: 'Grooved coupling 4 inch FireLock style 005', figureNumber: '005' },
      { id: 'pp-10', partKey: 'p-800', displayName: 'Pipe clamp adjustable for CPVC', figureNumber: 'PC-CPVC' },
    ],
  },
  {
    id: 'pkg-3001',
    projectId: '3',
    name: 'Retail Plaza - Draft Package',
    updatedAt: '2026-05-20T08:30:00.000Z',
    parts: [],
  },
];
