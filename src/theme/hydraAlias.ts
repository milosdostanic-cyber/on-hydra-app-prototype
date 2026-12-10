import { theme } from 'antd';

import { bluePrimarySemantics, blueInfoSemantics } from './primaryPrimitiveBlue';
import { hydraDarkToken } from './hydraDarkSemantics';
import { hydraAntdTypographyToken } from './hydraAntdTypography';
import {
  hydraBoxShadow,
  hydraBoxShadowSecondary,
  hydraBoxShadowTertiary,
  hydraColorBgMaskLight,
  hydraErrorSemanticsLight,
  hydraNeutralGray3Light,
  hydraSuccessSemanticsLight,
  hydraWarningSemanticsLight,
} from './hydraSemanticColors';
import {
  hydraSidebarBrandBandHeightPx,
  hydraSidebarHeaderHeightPx,
  hydraSidebarWidthPx,
} from './hydraMenuMetrics';

/** Figma **Customize Theme** `Style/lineWidthFocus` → **Colors** `Scale/value-4`. */
export const hydraLineWidthFocus = 4;

/**
 * Ant Design **alias** tokens (spacing, neutrals, surfaces) merged with Hydra `theme.token` overrides.
 * Use in **theme config** and anywhere you need the same resolved values outside React (`useToken`).
 */
export const hydraLightAlias = theme.getDesignToken({
  token: {
    ...hydraAntdTypographyToken,
    ...bluePrimarySemantics,
    ...blueInfoSemantics,
    ...hydraSuccessSemanticsLight,
    ...hydraWarningSemanticsLight,
    ...hydraErrorSemanticsLight,
    colorBgMask: hydraColorBgMaskLight,
    controlOutline: bluePrimarySemantics.colorPrimaryBorder,
    lineWidthFocus: hydraLineWidthFocus,
    /** Figma `colorBgLayout` → `Neutral/gray-3` (not antd default `#f5f5f5`). */
    colorBgLayout: hydraNeutralGray3Light,
    boxShadow: hydraBoxShadow,
    boxShadowSecondary: hydraBoxShadowSecondary,
    boxShadowTertiary: hydraBoxShadowTertiary,
  },
});

/**
 * Alias tokens for Figma **Customize Theme → Dark**: navy surfaces, white-alpha text/fills/borders
 * (`hydraDarkSemantics.ts`). antd's dark algorithm only fills tokens Figma does not define.
 */
export const hydraDarkAlias = theme.getDesignToken({
  algorithm: theme.darkAlgorithm,
  token: {
    ...hydraAntdTypographyToken,
    ...hydraDarkToken,
    lineWidthFocus: hydraLineWidthFocus,
  },
});

/** Layout shell metrics derived from `sizeUnit` / `sizeStep` (no magic pixel literals in UI). */
export const shellLayout = {
  /** Main shell top bar row (`hydraSidebarBrandBandHeightPx`). */
  headerHeight: hydraSidebarBrandBandHeightPx,
  /** Figma `Sidebar` logo band (84px). */
  siderHeaderHeight: hydraSidebarHeaderHeightPx,
  /** Figma `Sidebar` width 230px. */
  siderWidth: hydraSidebarWidthPx,
  /** Spec side rails keep their earlier 256px base (`sizeUnit` 4 × 64); not tied to the sidebar. */
  specRailBaseWidth: hydraLightAlias.sizeUnit * 64,
  siderCollapsedWidth: hydraLightAlias.sizeUnit * 18,
  contentMinHeight: hydraLightAlias.sizeStep * 80,
  topBarSearchWidth: hydraLightAlias.sizeUnit * 55,
  /** Main column content rail: min reading width on wide viewports, cap on very large screens. */
  contentRailMinWidthPx: 1136,
  contentRailMaxWidthPx: 1440,
  /** Default `pageSize` for list `Table` + standalone `Pagination` (antd default is 10). */
  tablePageSizeDefault: 20,
} as const;
