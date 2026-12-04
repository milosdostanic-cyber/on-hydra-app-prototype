/**
 * SeisBrace domain types — Hydra reframe of the Content ZIP `business/projects` (seismic bracing)
 * module. The ZIP "project" is the construction project, owned by the shell/top bar
 * (`useActiveProject()`), so the importable entities are seismic designs, their braces, the parts
 * catalog, and project files — all scoped by construction `projectId`.
 *
 * Engineering values (seismic load, Cp, capacities, weights) are representative static figures for
 * the prototype — no real calculation engine is ported.
 */

/** Code requirement values as in the real app (`NFPA_13_2016` … `NFPA_13_2025`). */
export type SeismicCodeRequirement =
  | 'NFPA_13_2016'
  | 'NFPA_13_2019'
  | 'NFPA_13_2022'
  | 'NFPA_13_2022_TIA_22_8'
  | 'NFPA_13_2025';

export type SeismicDesignUnit = 'IMPERIAL' | 'METRIC';

export type SeismicDesignLoadType = 'UL' | 'FM';

/** Step 2 seismic coefficient method. A–H are US methods, I is the Canadian NBC 2020 method (Vp). */
export type CpMethod = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I';

export type BraceStatus = 'COMPLETE' | 'INCOMPLETE';

export type BraceOrientation =
  | 'LAT_ORIENTATION'
  | 'LONG_ORIENTATION'
  | 'LAT_LONG_ORIENTATION'
  | 'VERTICAL_ORIENTATION';

export type SeismicDesign = {
  id: string;
  /** Construction project (matches `useActiveProject().projectId`). */
  projectId: string;
  name: string;
  displayName: string;
  projectDate: string;
  codeRequirement: SeismicCodeRequirement;
  loadType: SeismicDesignLoadType;
  unit: SeismicDesignUnit;
  notes?: string;
};

/** Zone-of-influence pipe segment row (Brace Configuration step main/branch line). */
export type SegmentRow = {
  id: string;
  pipeSize: string;
  pipeType: string;
  pipeLength: number;
  pipeWeight: number;
};

/** Deeper wizard config that is not a brace-table column (round-tripped when editing a brace). */
export type BraceConfig = {
  cpMethod: CpMethod;
  cpInputs: Record<string, number | string>;
  orientation: BraceOrientation;
  segments: SegmentRow[];
  structure: string;
  isStructureUserDefined: boolean;
  substrate: string;
  fastener: string;
  isFastenerUserDefined: boolean;
  fastenerOrientation: string;
  fastenerSize: string;
  braceAngleMin: number;
  braceAngleMax: number;
  lrMax: number;
  braceMember: string;
  swivelTypeId: string | null;
  pipeAttachmentId: string | null;
  structuralAttachmentId: string | null;
};

export type Brace = {
  id: string;
  seismicDesignId: string;
  name: string;
  displayName: string;
  drawingRef: string | null;
  qty: number | null;
  /** Seismic design force Fpw (lbf), shown in the brace table. */
  seismicLoad: number;
  structure: string;
  braceDescription: BraceOrientation;
  fastener: string;
  attachments: string;
  status: BraceStatus;
  cpValue: number;
  order: number;
  isStructureUserDefined: boolean;
  isFastenerUserDefined: boolean;
  config?: BraceConfig;
  /**
   * Seed brace whose step 5 part picks this brace uses. Set on copies of seed braces, which have
   * no full `config` and keep their picks in `SEED_BRACE_PART_PICKS` under the original id.
   */
  seedPartsFromId?: string;
};

export type SeisBraceFile = {
  id: string;
  projectId: string;
  title: string;
  filename: string;
  /** 'submittal' files render in the Submittals & Reports section; 'user' under Uploaded files. */
  kind: 'submittal' | 'user';
};

export type SwivelType = {
  id: string;
  name: string;
  figureNumber: string;
  /** Part photo URL. */
  image: string;
  listedLoadRating: number;
  adjustedLoadRating: number;
  /** Not available with the current configuration (shown disabled). */
  disabled?: boolean;
};

export type PipeAttachment = {
  id: string;
  name: string;
  figureNumber: string;
  /** Part photo URL. */
  image: string;
  size: string;
  capacity: number;
};

export type StructuralAttachment = {
  id: string;
  name: string;
  fastenerLoadCapacity: number;
  swivelConnectionCapacity: number;
  structuralAttachmentCapacity: number;
  minSlabThickness: string;
  swivelConnectionFigure: string;
  structuralAttachmentFigure: string;
  fastenerFigure: string;
};
