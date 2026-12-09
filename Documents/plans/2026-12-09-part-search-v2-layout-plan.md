# Part Search V2 layout (Figma "11 Part Search · A hero, tiles above results")

Status: done, 9 Dec 2026 (not committed).

Source: Figma Part Search - RSFC, node 11435:5484. V1 (current page) stays as it is.

## What changes

1. **Topbar:** an Ant Design `Segmented` with V1 and V2 on the Part Search page (`/projects/:id/catalog`). The choice lives in the URL as `?ui=v2`, so reload and a shared link keep it. V1 is the default and adds nothing to the URL.
2. **Hero (V2 only):** dark band with the title "One Part Search. Every ConnectED Workflow.", a large search field with the primary Search button, the three highlights and the Download Fabrication ITM button.
3. **Categories (V2 only):** full width, 80 px tiles with an 80 × 80 photo, name in link colour. Tiles take 220–292 px and wrap.
4. **Filters + results (V2 only):** under a divider. The filter card and the All parts card start on the same line. The results card has no search row, because the search is in the hero.
5. **Same behaviour in both versions:** URL state, counts, sort, Size filter, paging, Back and category levels. Only layout changes.

## Not touched

Part Cross-Reference, BOM, data and filters logic.

## Check

`npx tsc -b`, then compare V2 at 1440 px with the Figma screenshot, and V1 for no change.
