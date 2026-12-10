# Part Search V2 layout (Figma "11 Part Search · A hero, tiles above results")

Status: done, 9 Dec 2026 (not committed).

Source: Figma Part Search - RSFC, node 11435:5484. V1 (current page) stays as it is.

## What changes

1. **Topbar:** an Ant Design `Segmented` with V1 and V2 on the Part Search page (`/projects/:id/catalog`). The choice lives in the URL as `?ui=v2`, so reload and a shared link keep it. V1 is the default and adds nothing to the URL.
2. **Hero (V2 only):** dark band with the title "One Part Search. Every ConnectED Workflow.", a large search field with the primary Search button, the three highlights and the Download Fabrication ITM button.
3. **Categories (V2 only):** full width, 80 px tiles with an 80 × 80 photo, name in link colour. Tiles take 220–292 px and wrap.
4. **Filters + results (V2 only):** under a divider. The filter card and the All parts card start on the same line. The results card has no search row, because the search is in the hero.
5. **Same behaviour in both versions:** URL state, counts, sort, Size filter, paging, Back and category levels. Only layout changes.

## Filters stay in view while scrolling (9 Dec 2026)

In V2 the filter card is pinned (`position: sticky`) while the results scroll. The categories are not pinned: they scroll away with the page (Miloš tried pinning them and decided against it). The row under the divider uses `align="stretch"`, so the filters column is as tall as the results and the sticky filters have room to move. V1 is unchanged.

Checked in the browser at 1440 x 900 on `/projects/1/catalog?ui=v2`: after scrolling 700 px the filters are still on screen. `npx tsc -b` passes.

## V3: the current Figma hero (9 Dec 2026)

The Figma frame 11435:5484 changed after V2 was built. Miloš asked for it as a third version, so V2 stays as it was.

- **Switch:** the top bar now has V1 / V2 / V3. V3 lives in the URL as `?ui=v3`.
- **Hero (`PartSearchHero`, `variant="fullWidth"`):** full width of the content area, right under the breadcrumb, no rounded corners, 128 px high. Title at 20/20, search row 942 px (input 853 + 8 + Search 81) at 20/68, no highlight line. "Download Fabrication ITM content" sits 24 px from the top and right edges.
- **Bands:** the blue band at the top right is 400 x 172 and is cut off by the hero. A second band (`hero-band-blue-faint.svg`, the same shape at 40% opacity, from Figma) is turned 180° at -130 / -22, so only its corner shows at the top left.
- **Body:** 24 px padding, then the V2 layout (categories, divider, filters + results). The filters stay in view while scrolling.
- **V2:** unchanged. It keeps the rounded hero inside the page padding and the highlight line.

Checked in the browser at 1750 x 1169: the hero, title, input, Search and Download positions match the Figma numbers (Download is 291 px wide, Figma 292). V2 still has the 16 px radius and the highlight line. `npx tsc -b` passes. Out of scope: the app top bar and breadcrumb are 8 px taller than in the frame, so the hero starts at 138 px, not 130.

## V2 rebuilt from Lucas's review (9 Dec 2026)

Source: Granola "Milos / Lucas", 9 Dec 2026. Lucas keeps V1 as the UX baseline and asked for a revised V2. Miloš: drop the old V2, V3 becomes V2, hero blue stays as it is.

- **Switch:** V1 / V2 only. Old `?ui=v3` links open V2.
- **Hero:** the V3 hero (full width, navy, two bands). "Download Fabrication ITM content" is a default (outlined, white) button on the "Browse by Categories" row, right aligned. It is more visible than a link but not primary, so Search stays the main action (Miloš, 9 Dec: it was cut off beside the search on a narrow screen). Lucas had asked for a link at search-bar height; the link is now on the categories row instead.
- **Category tiles:** a grid of equal columns, so no tile is wider than the others. Rows are always full: 6 in one row, 3 + 3 at about 1170 px, 2 + 2 + 2 below that.
- **Categories open in place, in two columns:** a tile opens a panel under the grid and pushes the filters and results down. Left: the subcategories (level 2) with counts, first row "All <category>" is bold with a line under it, so it reads as the main category and not as one of the rows below. Right: only the items (level 3) of the subcategory being viewed, in columns, under its name and an "All <subcategory>" chip. First version listed every level at once and read as crowded (Miloš, 9 Dec), so only one list shows at a time. Picking a row, the chip or an item filters the results. Left row background = what filters the results; bold blue text = the list shown on the right. The 4th level (only Pipe Joining) shows under its item once picked. The panel header on the right has "Download Revit content" and a close button. Closing keeps the filter; the tile opens the panel again.
- **Open tile joins its panel (Lucas, Discord 9 Dec: "uniting the categories with the card that opens below"; Miloš's reading):** only the open tile and its panel become one shape, like a tab. The categories do not get a shared background. The open tile loses its bottom line and shadow, reaches down over the 8 px gap and covers the panel's top line, and has a 2 px blue line on top. The panel's corner under it is square at the start or end edge. Tiles and panel use the part card line (colorBorderSecondary) and boxShadowTertiary. When the tiles wrap to 2 rows (1170 px) and the open tile is in the first row, it keeps the 2 px blue outline instead, because it cannot touch the panel.
- **Panel is a dropdown (Ivan, Discord 9 Dec):** the panel lies over the filters and results (dropdown shadow), so nothing below moves. Opening a tile does not filter. A left row only shows its items on the right. "All ..." or an item filters and closes the panel; an item with a 4th level keeps it open. Click outside or Escape closes it. The tile of the filtering category keeps a 2 px blue line, and opening it again shows the picked subcategory and item, so the user can check where they are without a reset.
- **No layout jumps:** the open tile draws its tab lines in a layer on top, and panel rows change colour and background only (never weight), so no name breaks into other lines when clicked. Right side: the title lines up with the row names, then "All <subcategory>", a line, and the items in fixed 240 px columns with the count next to the name.
- **Removed:** the old V2 rounded hero, its highlight line, and the V2 drill-down with Back.

Checked in the browser at 1750 and 1170 px: tiles 6 / 3 + 3, panel groups stay in one column, picking "Grooved" filters to 38 parts, close and reopen work, V1 unchanged. `npx tsc -b` passes.

## Not touched

Part Cross-Reference, BOM, data and filters logic.

## Check

`npx tsc -b`, then compare V2 at 1440 px with the Figma screenshot, and V1 for no change.

## V1 gets the same category dropdown (Miloš, 9 Dec 2026, after Ivan's Discord feedback)

V1 keeps its look (page title, left filters, compact 60 px tiles, results card) but its categories now work like V2: the six top tiles stay in place, and a tile opens the same dropdown panel over the results. The drill-down with the Back button, the "Filter categories" field and "Show all N categories" are gone, because the panel shows every level at once. The open tile and the tile of the filtering category get a blue line (1 px border plus 1 px inside). Lucas had asked to keep V1 as the baseline; this changes its category behaviour on Miloš's call.

**Equal tile width on V1 too (Miloš, 9 Dec 2026):** V1 tiles now sit in the same equal-column grid as V2: 6 in one row when each column fits the longest word of any category name, else 3 + 3, else 2 + 2 + 2. The old V1 rule (each tile as wide as its own name needs, shrinking in proportion) is removed. At 1170 px V1 shows 3 + 3, so the 6th tile is no longer cut off.

**A 3-line name widens its tile (Miloš, 9 Dec 2026):** tiles stay equal, except a name that would take 3 lines at the equal width. That tile gets exactly the width it needs for 2 lines, and the other tiles of its row shrink by the same total, equally, never below the longest word of any name. If the others cannot shrink enough, the growth is cut back evenly. It works per row (6, or 3 + 3, or 2 + 2 + 2) and on V1 and V2. Measured on V1: at 1750 px "Fire Protection and Fabrication Products" is 208 px on 2 lines and the other five are 188 px (before: 191 px each, 3 lines); at 1170 px the first row is 194 / 194 / 208 and the second row 199 each. The rows always add up to the full width.
