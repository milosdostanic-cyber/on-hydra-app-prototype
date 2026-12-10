/**
 * Menu / submenu layout aligned with design kit menu metrics and Hydra tokens.
 * Horizontal inset for labels uses antd `token.padding` (wired in `antdTheme` from `hydraLightAlias.padding`).
 * Sidebar frame metrics ↔ Figma `Sidebar` (`662:10029`) / nested `Logo Placeholder`, `Menu`, `BT Collapse/Expand`.
 */

/** Main shell top bar height (the header row beside the sidebar). Not the sidebar logo band. */
export const hydraSidebarBrandBandHeightPx = 62;

/** Figma `Sidebar` (662:10029) width. */
export const hydraSidebarWidthPx = 230;

/** Figma `Logo Placeholder` instance in `Sidebar` (768:62254): height of the dark logo band. */
export const hydraSidebarHeaderHeightPx = 84;

/** Figma `Logo` (740:78253) outer box on `Logo Placeholder`. */
export const hydraSidebarRsfcLogoWidthPx = 149;
export const hydraSidebarRsfcLogoHeightPx = 36;

/** Cube mark leaf inside `Logo` (`Group 1`). */
export const hydraSidebarRsfcLogoMark = {
  width: 34.56855392456055,
  height: 34.714298248291016,
  left: 0,
  top: 0,
} as const;

/** Wordmark leaf inside `Logo` (`Layer 1-2`). */
export const hydraSidebarRsfcLogoWordmark = {
  width: 110.81609344482422,
  height: 28.166833877563477,
  left: 37.49409103393555,
  top: 3.396226406097412,
} as const;

/** Figma `Frame 1` under the logo: "ConnectED" is centred in this row. */
export const hydraSidebarBrandNameRowWidthPx = 143;

/** Figma `BT Collapse/Expand` — offset from top of sidebar (`Sidebar` root). */
export const hydraSidebarCollapseTriggerTopPx = 79;

/** Square menu / submenu rows (no rounded item plates). */
export const hydraMenuItemBorderRadius = 0;

/** No outer gutter between stacked items — flush to sider edge. */
export const hydraMenuItemMarginInline = 0;

/** `itemMarginBlock` × 2 = Figma `Menu` column `gap` (8px). */
export const hydraMenuItemMarginBlock = 4;
