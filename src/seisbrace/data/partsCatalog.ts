import type { PipeAttachment, StructuralAttachment, SwivelType } from '../types';

/** Static parts catalogs for the Parts Selection step (ZIP swivel / pipe / structural attachment lists). */

const partImage = (figure: string) => `/assets/seisbrace/parts/${figure}.webp`;

/**
 * Swivels, as in the real app's Parts Selection step: the card title is the figure number and the
 * photo comes from the real app's assets. Ids stay stable so seed braces and packages keep working.
 * AF077 is not available with the current configuration, as in the real app.
 */
export const SWIVEL_TYPES: SwivelType[] = [
  { id: 'sw-4r', name: 'Sway Brace Swivel AF700', figureNumber: 'AF700', image: partImage('AF700'), listedLoadRating: 3000, adjustedLoadRating: 2550 },
  { id: 'sw-700ss', name: 'Sway Brace Swivel AF700SS', figureNumber: 'AF700SS', image: partImage('AF700SS'), listedLoadRating: 2800, adjustedLoadRating: 2380 },
  { id: 'sw-4a', name: 'Sway Brace Swivel AF075', figureNumber: 'AF075', image: partImage('AF075'), listedLoadRating: 2000, adjustedLoadRating: 1700 },
  { id: 'sw-4l', name: 'Sway Brace Swivel AF076', figureNumber: 'AF076', image: partImage('AF076'), listedLoadRating: 2500, adjustedLoadRating: 2125 },
  { id: 'sw-077', name: 'Sway Brace Swivel AF077', figureNumber: 'AF077', image: partImage('AF077'), listedLoadRating: 1500, adjustedLoadRating: 1275, disabled: true },
  { id: 'sw-4h', name: 'Sway Brace Swivel AF727', figureNumber: 'AF727', image: partImage('AF727'), listedLoadRating: 4000, adjustedLoadRating: 3400 },
  { id: 'sw-771', name: 'Sway Brace Swivel AF771', figureNumber: 'AF771', image: partImage('AF771'), listedLoadRating: 3500, adjustedLoadRating: 2975 },
];

/** Sway brace fittings (pipe attachments), real app figures and photos. */
export const PIPE_ATTACHMENTS: PipeAttachment[] = [
  { id: 'pa-200', name: 'Sway Brace Fitting AF730', figureNumber: 'AF730', image: partImage('AF730'), size: '1 NPS – 2 NPS', capacity: 1800 },
  { id: 'pa-730ss', name: 'Sway Brace Fitting AF730SS', figureNumber: 'AF730SS', image: partImage('AF730SS'), size: '1 NPS – 2 NPS', capacity: 1650 },
  { id: 'pa-201', name: 'Sway Brace Fitting AF001', figureNumber: 'AF001', image: partImage('AF001'), size: '2-1/2 NPS – 4 NPS', capacity: 2600 },
  { id: 'pa-202', name: 'Sway Brace Fitting AF735', figureNumber: 'AF735', image: partImage('AF735'), size: '1 NPS – 8 NPS', capacity: 3200 },
  { id: 'pa-775', name: 'Sway Brace Fitting AF775', figureNumber: 'AF775', image: partImage('AF775'), size: '4 NPS – 8 NPS', capacity: 3600 },
  { id: 'pa-776', name: 'Sway Brace Fitting AF776', figureNumber: 'AF776', image: partImage('AF776'), size: '1 NPS – 4 NPS', capacity: 2200 },
];

export const STRUCTURAL_ATTACHMENTS: StructuralAttachment[] = [
  {
    id: 'st-1',
    name: 'Concrete wedge anchor assembly',
    fastenerLoadCapacity: 2100,
    swivelConnectionCapacity: 2000,
    structuralAttachmentCapacity: 1900,
    minSlabThickness: '4 in',
    swivelConnectionFigure: 'AF075',
    structuralAttachmentFigure: 'Fig. 510',
    fastenerFigure: 'KB-TZ2 1/2"',
  },
  {
    id: 'st-2',
    name: 'Beam clamp (wide flange)',
    fastenerLoadCapacity: 2800,
    swivelConnectionCapacity: 2500,
    structuralAttachmentCapacity: 2400,
    minSlabThickness: 'n/a',
    swivelConnectionFigure: 'AF076',
    structuralAttachmentFigure: 'Fig. 650',
    fastenerFigure: 'Beam clamp 5/8"',
  },
  {
    id: 'st-3',
    name: 'Bar joist attachment',
    fastenerLoadCapacity: 1600,
    swivelConnectionCapacity: 1500,
    structuralAttachmentCapacity: 1450,
    minSlabThickness: 'n/a',
    swivelConnectionFigure: 'AF075',
    structuralAttachmentFigure: 'Fig. 660',
    fastenerFigure: 'Through bolt 1/2"',
  },
];
