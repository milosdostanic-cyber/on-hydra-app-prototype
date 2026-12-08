# Part Search V1: e-commerce style filtering (8 Dec 2026)

Source: Confluence "Part Search E-Commerce Style Filtering" (2448916482), Loza & Milos (7 Dec), design canvas board 1 "Part Search V1" (https://claude.ai/artifact/TxFpGCbJgaVQQUCbaCTdyr). Milos approved building it ("Yes, build it", 8 Dec).

## Scope

The project Part Search landing (`/projects/:projectId/catalog`) gets a new page, `PartSearchPage`:

1. Title (module entry, UX-003) and short description.
2. Category tiles: image, name and part count on a light primary surface, so they never look like part cards. Click goes one level down: parent → child group → category → parts. Above the tiles, a category path (All categories / Parent / Child) with links and "Clear category". On the last level the tiles go away.
3. Left filter panel, same look as Part Cross-Reference (238 px card, "Filters (n)", "Clear all", label + multi-select with search, checkbox and count, values with 0 results disabled). Filters: Brand, Product type, Origin, Material. Groups with no values in the current category are hidden.
4. Results card, same structure as Part Cross-Reference: toolbar with search input + Search button (UX-005), Sort select, Cards/Table segmented; applied filter tags with "Clear all"; card grid or table; footer "Showing 1–24 of N parts" with Pagination (12 / 24 / 48 per page).
5. Everything lives in the URL: `path`, `q`, `brand`, `productType`, `origin`, `material` (one key per value), `sort`, `view`, `page`, `pageSize`. Category clicks push (browser Back goes up a level); filters, search, sort and paging replace.
6. Empty state with "Clear filters" (EmptyStateBlock).

Data: new demo file `src/catalog/partSearch/partSearchCatalog.demo.ts` with the real ConnectED category names and about 45 real part names and figures seen on ConnectED and Connect Portal, with local photos from `public/assets/catalog`. Brand, origin, material and product type are demo values. Counts are worked out from this data.

## Not in scope

- Browse by system, downloads on the listing (open question), part detail page changes. A part card shows a "Part page opens here" stub message.
- Part Cross-Reference alignment (board 2) and its uncommitted URL/tooltip work: not touched.
- Old landing (`ProductCatalogContent`, hero and featured parts) is no longer routed; the file stays. Deeper catalog routes are unchanged.

## Check

- `npx tsc -b` passes.
- Browser at 1440×970: drill down and back up (path links, Clear category, browser Back), pick 2 filters (counts, tags, Clear all), search, sort, table view, page 2, reload keeps the state, empty state.
