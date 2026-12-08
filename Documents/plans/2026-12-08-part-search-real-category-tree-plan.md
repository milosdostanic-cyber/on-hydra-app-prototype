# Part Search: real category tree in the demo data (8 Dec 2026)

## Goal

Miloš asked to fill in the subcategories of the prototype's Part Search categories, with fitting parts and real photos.

Today the demo tree is small and partly made up: 4 top categories, 7 groups, 11 leaf categories, 3 levels at most. ConnectED dev has up to 4 levels and many more groups and categories.

## Scope

- Only `src/catalog/partSearch/partSearchCatalog.demo.ts` and new photos in `public/assets/catalog/part-search/`.
- No change to the page, the tiles, the filters or the part page.
- First pass: the same 4 top categories (Flow Control, Pipe Joining Systems, Fire Protection and Fabrication Products, Support Systems).
- Second pass (Miloš: "add them"): Performance Products (asc-es tree) and FPP (copied from dev: Fire Sprinkler Accessories › Accessories, part 02-615).

## Source of names

- Level 2 and level 3 names come from asc-es.com/products (the public ASC tree, read in the browser on 8 Dec). ConnectED dev builds its tree from the same PIM "Web Classification", and the names checked on dev match.
- Names use "and" instead of "&", the way ConnectED writes them ("Industrial Valves, Actuation and Controls").
- Level 4 is added where asc-es shows it on a branch we use (at least Pipe Joining Systems › Grooved › Fittings, which dev also has).
- Not read from dev: the full level 3 lists. Dev was walked only to the first rows of each table.

## Parts and photos

- Every leaf category gets at least 1 real part with its real photo, taken from the first products asc-es lists in that category (figure, name, S3 photo).
- The 48 parts already in the demo stay. Each moves to the real category it belongs to (for example 7811 → Commercial and Residential Valves › Check Valves).
- Brand, product type, origin and material stay demo values, as the file header already says.
- No placeholders. `partSearchNodeImage` must find a part in every leaf, or it throws.

## Check

- `npx tsc -b` passes.
- Browser at 1440×970: every top category, a group with more than 8 categories ("Show all N categories"), the 4th level under Grooved › Fittings, Back at each level, no broken images.
- Dated note in the handoff file (15.67).
