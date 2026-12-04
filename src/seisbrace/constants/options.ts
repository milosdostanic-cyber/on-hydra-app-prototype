import type {
  BraceOrientation,
  CpMethod,
  SeismicCodeRequirement,
  SeismicDesignLoadType,
  SeismicDesignUnit,
} from '../types';

/** Label maps + select options mirrored from the ZIP enums (values regenerated for the prototype). */

export const CODE_REQUIREMENT_LABELS: Record<SeismicCodeRequirement, string> = {
  NFPA_13_2016: 'NFPA 13 (2016)',
  NFPA_13_2019: 'NFPA 13 (2019)',
  NFPA_13_2022: 'NFPA 13 (2022)',
  NFPA_13_2022_TIA_22_8: 'NFPA 13 (2022) TIA 22-8',
  NFPA_13_2025: 'NFPA 13 (2025)',
};

export const CODE_REQUIREMENT_OPTIONS = (
  Object.keys(CODE_REQUIREMENT_LABELS) as SeismicCodeRequirement[]
).map((value) => ({ value, label: CODE_REQUIREMENT_LABELS[value] }));

export const UNIT_LABELS: Record<SeismicDesignUnit, string> = {
  IMPERIAL: 'Imperial (ft, in, lbs, lbf, psi)',
  METRIC: 'Metric (m, mm, kg, kN, MPa)',
};

/** Short unit name for summaries (real app: "Imperial" / "Metric"). */
export const UNIT_SHORT_LABELS: Record<SeismicDesignUnit, string> = {
  IMPERIAL: 'Imperial',
  METRIC: 'Metric',
};

export const UNIT_OPTIONS = (Object.keys(UNIT_LABELS) as SeismicDesignUnit[]).map((value) => ({
  value,
  label: UNIT_LABELS[value],
}));

export const LOAD_TYPE_LABELS: Record<SeismicDesignLoadType, string> = {
  FM: 'FM Approved',
  UL: 'UL Listed',
};

export const LOAD_TYPE_OPTIONS = (
  Object.keys(LOAD_TYPE_LABELS) as SeismicDesignLoadType[]
).map((value) => ({ value, label: LOAD_TYPE_LABELS[value] }));

/** Wizard summary wording (step 3 "Brace Orientation: ..."). */
export const ORIENTATION_LABELS: Record<BraceOrientation, string> = {
  LAT_ORIENTATION: 'Lateral',
  LONG_ORIENTATION: 'Longitudinal',
  LAT_LONG_ORIENTATION: 'Lateral & Longitudinal',
  VERTICAL_ORIENTATION: 'Vertical',
};

/** Brace table "Brace Description" column wording (real app). */
export const BRACE_DESCRIPTION_LABELS: Record<BraceOrientation, string> = {
  LAT_ORIENTATION: 'Lat. Orientation',
  LONG_ORIENTATION: 'Long. Orientation',
  LAT_LONG_ORIENTATION: 'Lat. & Long. Orientation',
  VERTICAL_ORIENTATION: 'Vertical Orientation',
};

export const ORIENTATION_OPTIONS = (
  Object.keys(ORIENTATION_LABELS) as BraceOrientation[]
).map((value) => ({ value, label: ORIENTATION_LABELS[value] }));

/** Cp methods per code requirement, in the order the real app lists them (US first, then Canadian I). */
export const CODE_REQUIREMENT_TO_METHODS: Record<SeismicCodeRequirement, CpMethod[]> = {
  NFPA_13_2016: ['A', 'D', 'C', 'I'],
  NFPA_13_2019: ['B', 'E', 'C', 'I'],
  NFPA_13_2022: ['F', 'E', 'C', 'I'],
  NFPA_13_2022_TIA_22_8: ['G', 'H', 'C', 'I'],
  NFPA_13_2025: ['G', 'H', 'C', 'I'],
};

/** Canadian methods are listed under their own heading. */
export const CANADIAN_CP_METHODS: CpMethod[] = ['I'];

export const CP_METHOD_LABELS: Record<CpMethod, string> = {
  A: "Enter Your Project's Ss Value",
  B: "Enter Your Project's Ss Value",
  C: "Enter Your Project's Cp",
  D: 'Calculate Cp per ASCE/SEI 7-10',
  E: 'Calculate Cp per ASCE/SEI 7-16',
  F: 'Calculate Cp from Ss, Height of Brace and Site',
  G: "Enter Your Project's SDS Value",
  H: 'Calculate Cp per ASCE/SEI 7-22',
  I: "Calculate Your Project's Vp Per NBC 2020",
};

/** Secondary line under each method (the reference in the code book). */
export const CP_METHOD_EXTRAS: Partial<Record<CpMethod, string>> = {
  A: '(Per NFPA 13-2016 Table 9.3.5.9.3)',
  B: '(Per NFPA 13-2019 Section 18.5.9.3)',
  C: '(Per NFPA 13 Table 18.5.9.5)',
  D: '(Per ASCE/SEI 7-10 Chapter 13)',
  E: '(Per ASCE/SEI 7-16 Chapter 13)',
  F: '(Per NFPA 13-2022 Table 18.5.9.3)',
  G: '(Per NFPA 13 Section 18.5.9.3)',
  H: '(Per ASCE/SEI 7-22 Chapter 13)',
  I: '(Per NBC 2020 Section 4.1.8.18)',
};

export const SITE_CLASS_OPTIONS = [
  { value: 'A', label: 'A - Hard Rock' },
  { value: 'B', label: 'B - Rock' },
  { value: 'C', label: 'C - Very Dense Soil & Rock' },
  { value: 'D', label: 'D - Stiff Soil' },
  { value: 'E', label: 'E - Soft Clay Soil' },
  { value: 'F', label: 'F - Other Site Specific Evaluation Required' },
];

/** Method F adds a "Default" site. */
export const SITE_WITH_DEFAULT_OPTIONS = [{ value: 'DEFAULT', label: 'Default' }, ...SITE_CLASS_OPTIONS];

export const HEIGHT_OF_BRACE_OPTIONS = [
  { value: 'LT_50', label: '< 50% of building height (18-5935)' },
  { value: '51_75', label: '51%-75% of building height (18-5934)' },
  { value: 'GT_75', label: '> 75% building height' },
];

export const RISK_CATEGORY_OPTIONS = ['I', 'II', 'III', 'IV'].map((v) => ({ value: v, label: v }));

export const IMPORTANCE_CATEGORY_OPTIONS = ['Low', 'Normal', 'High', 'Post-disaster'].map((v) => ({
  value: v,
  label: v,
}));

export const SEISMIC_CATEGORY_OPTIONS = [
  { value: 'SC1', label: 'SC1', description: 'IES(0.2) < 0.2' },
  { value: 'SC2', label: 'SC2', description: '0.2 ≤ IES(0.2) < 0.35' },
  { value: 'SC3', label: 'SC3', description: '0.35 ≤ IES(0.2) < 0.75' },
  { value: 'SC4', label: 'SC4', description: 'IES(0.2) ≥ 0.75' },
];

export const STRUCTURE_OPTIONS = [
  'Cracked Concrete',
  'I-Beam/Joist',
  'Wood (Lag Bolt)',
  'Lumber/Timbers (Thru Bolt)',
  'Composite Wood Joist',
  'Steel',
  'Z-Purlin',
  'USER_DEFINED',
].map((v) => ({ value: v, label: v === 'USER_DEFINED' ? 'USER DEFINED' : v }));

export const SUBSTRATE_OPTIONS = [
  'Normal weight concrete',
  'Lightweight concrete over metal deck',
  'Normal weight concrete over metal deck',
  'Hollow core',
].map((v) => ({ value: v, label: v }));

export const FASTENER_OPTIONS = [
  'Wedge Anchor',
  'Screw Anchor',
  'Undercut Anchor',
  'Lag Bolt',
  'Thru Bolt',
  'USER_DEFINED',
].map((v) => ({ value: v, label: v === 'USER_DEFINED' ? 'USER DEFINED' : v }));

export const FASTENER_ORIENTATION_OPTIONS = [
  { value: 'ABC', label: 'ABC' },
  { value: 'DEF', label: 'DEF' },
  { value: 'GHI', label: 'GHI' },
  { value: 'AE_BD', label: 'AE & BD' },
];

export const FASTENER_SIZE_OPTIONS = ['1/2"', '5/8"', '3/4"'].map((v) => ({ value: v, label: v }));

export const BRACE_ANGLE_MIN_OPTIONS = [30, 45, 60].map((v) => ({ value: v, label: `${v}°` }));

export const BRACE_ANGLE_MAX_OPTIONS = [44, 59, 90].map((v) => ({ value: v, label: `${v}°` }));

export const LR_MAX_OPTIONS = [100, 200, 300].map((v) => ({ value: v, label: String(v) }));

export const BRACE_MEMBER_OPTIONS = [
  '1 NPS Sch 40',
  '1 1/4 NPS Sch 40',
  '1 1/2 NPS Sch 40',
  '2 NPS Sch 40',
  '1 NPS Sch 40 SS',
  '1 1/4 NPS Sch 40 SS',
].map((v) => ({ value: v, label: v }));

export const PIPE_SIZE_OPTIONS = [
  '3/4 NPS',
  '1 NPS',
  '1 1/4 NPS',
  '1 1/2 NPS',
  '2 NPS',
  '2 1/2 NPS',
  '3 NPS',
  '4 NPS',
  '6 NPS',
  '8 NPS',
  '10 NPS',
  '12 NPS',
].map((v) => ({ value: v, label: v }));

export const PIPE_TYPE_OPTIONS = [
  'Steel Sch 10',
  'Steel Sch 30',
  'Steel Sch 40',
  'CPVC Sch 40',
  'Mega Flow',
  'MLT',
  'GL',
  'Mega Thread',
  'Eddy Flow',
  'Eddy Thread',
  'Fire-Flo',
  'EZ Thread',
  'Hydroflow',
  'Stainless Steel Sch 10',
  'Stainless Steel Sch 40',
].map((v) => ({ value: v, label: v }));
