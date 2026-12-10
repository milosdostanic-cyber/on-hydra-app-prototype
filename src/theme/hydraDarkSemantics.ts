/**
 * Hydra Ant Design – DS **Customize Theme → Dark** mode, 1:1 with Figma (read 2026-12-09).
 *
 * Figma has no dark primitives. Dark mode re-aliases the same **Colors** ramps as Light:
 * - surfaces sit on the navy end of `Primary/primary-*` (layout `primary-10`, container `primary-8`, elevated `primary-7`);
 * - text, icons, fills and borders are **white with transparency** (`Opacity/white-*` or `Neutral/gray-1` at N %);
 * - status colours use steps 8–10 of the antd ramps (they hold antd dark values on purpose) for Bg / Border,
 *   and steps 3–5 for text;
 * - elevation shadows are invisible (`Color/Effects/shadowLayer*` Dark = 0 % on purpose).
 */
import { calendulaGoldPrimitive, dustRedPrimitive, polarGreenPrimitive } from './hydraSemanticColors';
import { hydraActionOrangePrimitive } from './primaryPrimitiveOrange';
import { bluePrimaryPrimitiveLight, daybreakBluePrimitiveLight } from './primaryPrimitiveBlue';

type Step = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

const primary = (n: Step) => bluePrimaryPrimitiveLight[n - 1];
const daybreak = (n: Step) => daybreakBluePrimitiveLight[n - 1];
const green = (n: Step) => polarGreenPrimitive[n - 1];
const gold = (n: Step) => calendulaGoldPrimitive[n - 1];
const red = (n: Step) => dustRedPrimitive[n - 1];
const orange = (n: Step) => hydraActionOrangePrimitive[n - 1];

/** Figma alias with opacity (`{ color: <primitive>, opacity: N }`) → `rgba()`. */
function alpha(hex: string, percent: number): string {
  const v = hex.replace('#', '');
  const r = parseInt(v.slice(0, 2), 16);
  const g = parseInt(v.slice(2, 4), 16);
  const b = parseInt(v.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${percent / 100})`;
}

const white = (percent: number) => alpha('#FFFFFF', percent);

/** `Color/Primary/*` Dark. Solid steps stay as Light; tints are `primary-6` at 15–50 %. */
export const hydraPrimarySemanticsDark = {
  colorPrimaryBg: alpha(primary(6), 25),
  colorPrimaryBgHover: alpha(primary(6), 35),
  colorPrimaryBgSubtle: alpha(primary(6), 15),
  colorPrimaryBorder: alpha(primary(6), 50),
  colorPrimaryBorderSubtle: primary(8),
  colorPrimaryBorderHover: primary(5),
  colorPrimaryHover: primary(5),
  colorPrimary: primary(6),
  colorPrimaryActive: primary(7),
  colorPrimaryTextHover: primary(3),
  colorPrimaryText: primary(4),
  colorPrimaryTextActive: primary(5),
  colorLink: primary(4),
  colorLinkHover: primary(3),
  colorLinkActive: primary(5),
} as const;

/** `Color/Info/*` Dark → `Daybreak Blue/blue-*`. */
export const hydraInfoSemanticsDark = {
  colorInfoBg: daybreak(10),
  colorInfoBgHover: daybreak(9),
  colorInfoBorder: daybreak(8),
  colorInfoBorderHover: daybreak(7),
  colorInfoHover: daybreak(5),
  colorInfo: daybreak(6),
  colorInfoActive: daybreak(7),
  colorInfoTextHover: daybreak(3),
  colorInfoText: daybreak(4),
  colorInfoTextActive: daybreak(5),
} as const;

/** `Color/Success/*` Dark → `Polar Green/green-*`. */
export const hydraSuccessSemanticsDark = {
  colorSuccessBg: green(10),
  colorSuccessBgHover: green(9),
  colorSuccessBorder: green(9),
  colorSuccessBorderHover: green(7),
  colorSuccessHover: green(6),
  colorSuccess: green(7),
  colorSuccessActive: green(8),
  colorSuccessTextHover: green(3),
  colorSuccessText: green(4),
  colorSuccessTextActive: green(5),
} as const;

/** `Color/Warning/*` Dark → `Calendula Gold/gold-*`; outline → `colorWarningBg`. */
export const hydraWarningSemanticsDark = {
  colorWarningBg: gold(10),
  colorWarningBgHover: gold(9),
  colorWarningBorder: gold(8),
  colorWarningBorderHover: gold(7),
  colorWarningHover: gold(5),
  colorWarning: gold(6),
  colorWarningActive: gold(7),
  colorWarningTextHover: gold(3),
  colorWarningText: gold(4),
  colorWarningTextActive: gold(5),
  colorWarningOutline: gold(10),
} as const;

/** `Color/Error/*` Dark → `Dust Red/red-*`; outline → `colorErrorBg`, highlight → `colorErrorText`. */
export const hydraErrorSemanticsDark = {
  colorErrorBg: red(10),
  colorErrorBgHover: red(9),
  colorErrorBorder: red(8),
  colorErrorBorderHover: red(7),
  colorErrorHover: red(5),
  colorError: red(6),
  colorErrorActive: red(7),
  colorErrorTextHover: red(3),
  colorErrorText: red(4),
  colorErrorTextActive: red(5),
  colorErrorOutline: red(10),
  colorHighlight: red(4),
} as const;

const fill = {
  colorFill: white(18),
  colorFillSecondary: white(12),
  colorFillTertiary: white(8),
  colorFillQuaternary: white(4),
} as const;

/** `Color/Neutral/*` Dark: navy surfaces, white-alpha text, fills and borders. */
export const hydraNeutralSemanticsDark = {
  /** `Color/Neutral/Base/*` — seeds for antd's dark algorithm. */
  colorBgBase: primary(10),
  colorTextBase: '#FFFFFF',
  colorWhite: '#FFFFFF',

  colorBgLayout: primary(10),
  colorBgContainer: primary(8),
  colorBgElevated: primary(7),
  /** `Neutral/gray-9`. */
  colorBgSpotlight: '#434343',
  /** `Opacity/opacity-65` (same as Light). */
  colorBgMask: 'rgba(0, 0, 0, 0.65)',

  ...fill,
  colorFillContent: fill.colorFillSecondary,
  colorFillContentHover: fill.colorFill,
  colorFillAlter: fill.colorFillQuaternary,
  colorBgContainerDisabled: fill.colorFillTertiary,
  controlItemBgHover: fill.colorFillTertiary,
  controlItemBgActive: hydraPrimarySemanticsDark.colorPrimaryBg,
  controlItemBgActiveHover: hydraPrimarySemanticsDark.colorPrimaryBgHover,
  controlItemBgActiveDisabled: fill.colorFill,
  colorBgTextActive: fill.colorFill,
  colorBgTextHover: fill.colorFillSecondary,

  colorText: white(88),
  colorTextHeading: white(88),
  colorTextSecondary: white(65),
  colorTextDescription: white(45),
  colorTextTertiary: white(45),
  colorTextPlaceholder: white(25),
  colorTextDisabled: white(25),
  colorTextQuaternary: white(25),
  colorTextLightSolid: '#FFFFFF',
  colorIcon: white(65),
  colorIconHover: white(88),

  colorBorder: white(20),
  colorBorderDisabled: white(20),
  colorBorderSecondary: white(12),
  colorSplit: white(12),
  colorBorderBg: primary(8),

  /** `Color/Control/controlOutline` → `colorPrimaryBorder`. */
  controlOutline: hydraPrimarySemanticsDark.colorPrimaryBorder,
} as const;

/** `Color/Action/*` Dark → `Hydra Action Orange/hydra-*` (solid primary Button and orange tints). */
export const hydraActionPaletteDark = {
  rest: orange(6),
  hover: orange(5),
  active: orange(8),
  bg: orange(10),
  bgHover: orange(9),
  border: orange(9),
  borderHover: orange(7),
  text: orange(4),
  textHover: orange(3),
  textActive: orange(5),
} as const;

/** `Color/Action/colorActionShadowColor` Dark → `hydra-7` @ 10 %. */
export const hydraActionShadowDark = `0 2px 0 ${alpha(orange(7), 10)}`;

/** `Color/ButtonDanger/dangerShadowColor` → `red-6` @ 6 % (same in both modes). */
export const hydraDangerShadowDark = `0 2px 0 ${alpha(red(6), 6)}`;

/** `Color/Effects/shadowLayer*` Dark = 0 %: elevation shadows stay invisible on navy (DS decision). */
export const hydraNoShadow = '0 0 0 0 rgba(0, 0, 0, 0)';

/** `Color/Sidebar/*` Dark. */
export const hydraSidebarSemanticsDark = {
  colorSidebar: primary(7),
  /** `Neutral/gray-12`. */
  colorSidebarHeader: '#141414',
  colorSidebarItemSelectedBg: primary(8),
  colorSidebarItemSelectedText: '#FFFFFF',
  colorSidebarSubmenuBg: primary(10),
} as const;

/** Every Dark alias token for `ThemeConfig.token`, in one object. */
export const hydraDarkToken = {
  ...hydraNeutralSemanticsDark,
  ...hydraPrimarySemanticsDark,
  ...hydraInfoSemanticsDark,
  ...hydraSuccessSemanticsDark,
  ...hydraWarningSemanticsDark,
  ...hydraErrorSemanticsDark,
  colorActionBg: hydraActionPaletteDark.bg,
  colorActionBorder: hydraActionPaletteDark.border,
  boxShadow: hydraNoShadow,
  boxShadowSecondary: hydraNoShadow,
  boxShadowTertiary: hydraNoShadow,
} as const;

/**
 * `Tag / Colorful` in Dark (Figma `Tag__Colorful` 137:7488): bg / border / text per preset.
 * Same bindings as Light, resolved in Dark: Blue, Green, Gold use the Info / Success / Warning tokens
 * (text = `colorInfoTextActive`, `colorSuccess`, `colorWarningTextActive`); the other colours use
 * `Color/Preset/*` (Bg = step 10, Border = step 8, Text = step 3). Red has no DS variant, so it uses the Error tokens.
 * antd's own Dark preset tags use other steps (e.g. purple text `#854eca`, only 3.4:1 on its background).
 */
export const hydraColorfulTagDark = {
  magenta: { bg: '#291321', border: '#551c3b', text: '#ffadd2' },
  red: { bg: red(10), border: red(8), text: red(4) },
  volcano: { bg: '#2b1611', border: '#592716', text: '#ffbb96' },
  orange: { bg: '#2b1d11', border: '#593815', text: '#ffd591' },
  gold: { bg: gold(10), border: gold(8), text: gold(5) },
  lime: { bg: '#1f2611', border: '#3e4f13', text: '#eaff8f' },
  green: { bg: green(10), border: green(9), text: green(7) },
  cyan: { bg: '#112123', border: '#144848', text: '#87e8de' },
  blue: { bg: daybreak(10), border: daybreak(8), text: daybreak(5) },
  geekblue: { bg: '#131629', border: '#1c2755', text: '#adc6ff' },
  purple: { bg: '#1a1325', border: '#301c4d', text: '#d3adf7' },
} as const;
