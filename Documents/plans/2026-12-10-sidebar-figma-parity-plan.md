# Sidebar: match the Hydra DS Figma master

Date: 10 Dec 2026. Status: built in the prototype on 10 Dec 2026, not committed. See "Result" at the end.

Source of truth: [Hydra Ant Design - DS, page "❖ Sidebar"](https://www.figma.com/design/3ghYBXR6XVUEaeBo3D5E4q/Hydra-Ant-Design---DS?node-id=640-33846), component `Sidebar` (662:10029).

Scope: the prototype repo only (`src/shell/AppShellSidebar.tsx`, `src/shell/ConnectedSidebarBrand.tsx`, `src/theme/hydraAlias.ts`, `src/theme/hydraMenuMetrics.ts`). The team app `ooden-tech/on-hydra-app` is not changed. Its gaps are listed at the end for the team.

## What Figma says

| Part | Figma value |
|---|---|
| Sidebar width | 230 px, full height |
| Right border | 1 px `colorSplit` |
| Header ("Logo Placeholder") | 84 px high, `--hydra-color-sidebar-header` (#141414), 20 px left padding (`paddingMD`), 13 px top |
| Logo | Reliable logo 149 × 36 |
| App name | "ConnectED" **under** the logo, Base/Medium 14/22, white, 37 px from the logo's left edge |
| Menu surface | `--hydra-color-sidebar` (#004173), starts at 84 px, 12 px top padding (`paddingSM`) |
| Menu item | 40 px high (`controlHeightLG`), 230 px wide, 24 px side padding (`paddingLG`), 8 px gap (`paddingXS`) |
| Item text | Base/Normal 14/22, `--hydra-color-sidebar-menu-item-text` (#FFFFFFE0) |
| Items (10) | Home, Part Search, Content, BOM, Spec, SeizBrace, Submittal Manager, Revit Plug-in, Knowledge Center, Feature Access Limit |
| Collapse button | 24 × 24, top 79 px (sits on the header's bottom edge), flush with the right edge, left corners `borderRadiusSM` (4), 3-layer shadow, left chevron |

## Gaps in the prototype

1. Width is 256 px. Figma is 230 px.
2. Header is 62 px. Figma is 84 px.
3. Logo is the 120 × 29 RSFC lockup with "ConnectED" to its right (Heading 5). Figma has a 149 × 36 Reliable logo with "ConnectED" under it in Base/Medium 14.
4. Collapse button is at 51 px from the top and sits 1 px over the border. Figma has it at 79 px, inside the sidebar edge. The prototype uses `boxShadowTertiary`; Figma uses the 3-layer shadow.
5. Menu has 9 items. Figma also has "Feature Access Limit".
6. Menu rows, gap, padding, colours and type already match.

## Changes

1. `hydraAlias.ts`: `siderWidth` 230. Header height 84 in `hydraMenuMetrics.ts` (`hydraSidebarBrandBandHeightPx`). Check that the top bar next to the sidebar keeps the same height as the header (it reads the same value).
2. `hydraMenuMetrics.ts`: `hydraSidebarCollapseTriggerTopPx` 79. Logo size 149 × 36.
3. `ConnectedSidebarBrand.tsx`: stack logo and "ConnectED" vertically, text Base/Medium 14/22 white, offset as in Figma. Use the Reliable logo asset from the DS (export from node `I768:62254;740:78253` if the repo does not have it).
4. `AppShellSidebar.tsx`: collapse button inside the edge (`right: 0`), shadow `boxShadowSecondary` if it matches the 3 layers, otherwise the Figma values as a theme token.
5. Leave "Feature Access Limit" out until confirmed (see questions).

## Open questions for Miloš

- "Feature Access Limit" is an Admin module. Should it be in the user app sidebar?
- Figma says "SeizBrace". The product name in the repo is "SeisBrace". Which is right?
- Figma has no collapsed state and no selected-item state. Keep the current ones (72 px collapsed, logo mark only; selected row `blue-2` bg)?
- The header is #141414 in Figma and `gray-12` in the repo. Same colour, no change expected; check in the browser.

## How to check

- Measure in the browser at 1750 px: sidebar 230, header 84, first item at 96 (84 + 12), items 40 high with 8 gap, button at 79.
- Screenshot next to the Figma frame.
- `npx tsc -b` passes.

## Gaps in on-hydra-app (for the team, not changed here)

- Width 256 (`SIDEBAR_WIDTH`). Figma 230.
- Header 83 px (`_sidebar.scss`). Figma 84.
- App name sits to the right of the logo. Figma has it under the logo.
- Collapse button at 51 px. Figma 79 px.
- Collapsed width is the antd default (80 px).

## Result (10 Dec 2026)

Built in the prototype. Measured in the browser (1024 px viewport, `/dashboard`):

- Sidebar 230 px, header 84 px, logo 149 × 36 at 20 / 13, "ConnectED" under it (14/22, weight 500, centred in a 143 px row).
- First menu item at 96 px, items 40 px high, 48 px apart (8 px gap).
- Collapse button 24 × 24 at x 206, y 79, shadow = Figma `boxShadow` (Hydra `boxShadow` token, not `boxShadowSecondary`, which differs in Hydra).
- Collapsed: 72 px, logo mark only, button still at y 79.
- `npx tsc -b` passes. No new console errors.

Choices made:

- Top bar and sidebar logo band are both 84 px (new `shellLayout.siderHeaderHeight`). Source: Part Search - RSFC, screen "01 Part Search · Landing, all parts" (11520:6444): Top Bar 84 px (12 + 32 title + 4 + 24 tagline + 12), Breadcrumb 46 px at y 84, Content from y 130. The prototype top bar was 92 px (padding 16); now `paddingSM` (12) with min height 84, so the breadcrumb sits at 84 and content at 130. Measured on `/dashboard`. That Figma frame uses a 256 px sidebar; the DS master says 230, and the code follows the DS.
- Spec side rails keep their 256 px base (new `shellLayout.specRailBaseWidth`), so the Spec layout does not change.
- "Feature Access Limit" not added. "SeisBrace" label kept. Both still open.
