import type { HydraColorMode } from './hydraColorMode';
import { hydraDarkAlias, hydraLightAlias } from './hydraAlias';
import {
  brandFontFamily,
  hydraBaseNormal,
  hydraLargeMedium,
  hydraTextStyleToReactCss,
} from './hydraTypography';
import { bluePrimarySemantics, bluePrimaryStep } from './primaryPrimitiveBlue';
import { hydraPrimarySemanticsDark } from './hydraDarkSemantics';

/**
 * Ghost primary CSS vars — same slots as `colorPrimary` / hover / active text+fill semantics.
 */
export const brandColors = {
  primary: bluePrimaryStep(6),
  primaryHover: bluePrimaryStep(5),
  primaryDark: bluePrimaryStep(7),
  /** Same as `Primary/primary-4` / `colorPrimaryBorderHover` (link hover moved to step 7 in the RSFC pass). */
  primaryAccent: bluePrimaryStep(4),
  semantics: bluePrimarySemantics,
} as const;

/** Ghost primary in **dark** mode — Figma Dark `Color/Primary/*` (solid steps same as Light). */
export const brandColorsDark = {
  primary: hydraPrimarySemanticsDark.colorPrimary,
  primaryHover: hydraPrimarySemanticsDark.colorPrimaryHover,
  primaryDark: hydraPrimarySemanticsDark.colorPrimaryActive,
  primaryAccent: hydraPrimarySemanticsDark.colorPrimaryBorderHover,
  semantics: hydraPrimarySemanticsDark,
} as const;

export function applyHydraBrandCssVars(root: HTMLElement, mode: HydraColorMode): void {
  const b = mode === 'light' ? brandColors : brandColorsDark;
  root.style.setProperty('--hydra-brand-primary', b.primary);
  root.style.setProperty('--hydra-brand-primary-hover', b.primaryHover);
  root.style.setProperty('--hydra-brand-primary-active', b.primaryDark);
  root.style.setProperty('--hydra-font-family', brandFontFamily);
}

/**
 * Tag label — Figma `Base/Normal` (14/22). antd `Tag` defaults to `fontSizeSM`; vars consumed in `index.css`.
 */
export function applyHydraTagCssVars(root: HTMLElement): void {
  const tagStyle = hydraTextStyleToReactCss(hydraBaseNormal);
  root.style.setProperty('--hydra-tag-font-size', `${tagStyle.fontSize}px`);
  root.style.setProperty('--hydra-tag-line-height', tagStyle.lineHeight as string);
  root.style.setProperty('--hydra-tag-font-weight', String(tagStyle.fontWeight));
}

/**
 * Alert headline (`title` / legacy `message`) — Figma `Large/Medium` + `Color/Neutral/Text/colorText`.
 * antd `Alert` has no component token for title typography; vars are consumed in `index.css`.
 */
export function applyHydraAlertTitleCssVars(root: HTMLElement, mode: HydraColorMode): void {
  const alias = mode === 'light' ? hydraLightAlias : hydraDarkAlias;
  const titleStyle = hydraTextStyleToReactCss(hydraLargeMedium);
  root.style.setProperty('--hydra-alert-title-font-size', `${titleStyle.fontSize}px`);
  root.style.setProperty('--hydra-alert-title-line-height', titleStyle.lineHeight as string);
  root.style.setProperty('--hydra-alert-title-font-weight', String(titleStyle.fontWeight));
  root.style.setProperty('--hydra-alert-title-color', alias.colorText);
}
