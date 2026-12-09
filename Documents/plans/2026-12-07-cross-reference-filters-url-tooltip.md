# Part Cross-Reference: filters in the URL and label tooltip (7 Dec 2026)

Source: BOM-436 acceptance criteria AC-9 and AC-6. The gaps were found while planning the Figma canvas (`2026-12-07-ivan-static-matches-part-search-plan.html`).

## Scope

1. **AC-9, filters in the URL.** `BomPartCrossReferencePage` keeps only `q` and `category` in the URL today. The applied filters move to search params, with one repeated key per value:
   `matchType`, `brand`, `origin`, `productType`, `size` (for example `?brand=Gruvlok&brand=Anvil&size=2`).
   The URL becomes the only source of the filters, so reload, a shared link and browser back all restore them. The URL is updated with `replace`, like `q` and `category` today.
2. **AC-6, tooltip on long labels.** In `PartCrossReferenceFilters`, the option label uses `Typography.Text` with `ellipsis={{ tooltip }}`. The tooltip shows only when the label is cut, in place of the native `title`.

## Not in scope

- Page number and grid/list view in the URL (AC-9 asks for filters and results only).
- Count rules (AC-5) and paging for every filter: both wait for Ivan's answer.

## Check

- `npx tsc -b` passes.
- In the browser: pick 2 filters, reload, and the same filters, pills and results come back. "Clear all" and removing a pill update the URL. A long Product type label shows a tooltip, a short one does not.
