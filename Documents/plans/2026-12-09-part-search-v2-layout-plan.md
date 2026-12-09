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

## Not touched

Part Cross-Reference, BOM, data and filters logic.

## Check

`npx tsc -b`, then compare V2 at 1440 px with the Figma screenshot, and V1 for no change.
