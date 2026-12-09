# Plan: Part Search review fixes (sort, Size filter, shared category tiles)

## Meta
- **Date:** 9 Dec 2026
- **Request type:** `prd-feature` (Confluence PRD "Part Search E-Commerce Style Filtering", page 2448916482, v2). Phase 3 touches a BOM route, so the BOM rules in `AGENTS.md` apply there too.
- **User request summary:** Implement the 3 fixes Miloš approved after the 9 Dec PRD review: (1) a Sort control, (2) a Size filter, with all filters marked as placeholders, (3) the same category tiles and live counts on Part Search and Part Cross-Reference.
- **Not in this plan (Miloš's decisions):** "Browse by system" waits for its own PRD. Store signals (price, stock, Add to BOM) wait for Matt's answer.
- **Status:** Phase 1 done on 9 Dec (not committed). **Phase 3 removed on 9 Dec: Miloš said not to touch Part Cross-Reference, only Part Search.** Its section stays below for the record only. Do not implement it.
- **Plan file:** `Documents/plans/2026-12-09-part-search-review-fixes-plan.md`

## Orchestration for planning (this run)

### Explicit skills and rules used
| Name | Type | Path | Why selected |
|------|------|------|--------------|
| `@plan-orchestrator` | rule | `.cursor/rules/plan-orchestrator.mdc` | `AGENTS.md` asks for a scoped plan before code |
| `@prd-ux-implementation-planner` | skill | per `Documentation/agent-rules-and-skills.md` | PRD feature, used for the gap table and phases |
| `@product-ux-rules` | rule | `.cursor/rules/product-ux-rules.mdc` | Filters, sort and navigation are core UX |
| `hydra-ux-pattern` | skill | repo skill | UX-001 spacing, UX-005 search row, applied filter tags |

### Implicit rules (always active)
| Invoke | Path | Why relevant to this task |
|--------|------|---------------------------|
| `@token-discipline` | `.cursor/rules/token-discipline.mdc` | New Select, caption and tiles use tokens only |
| `@scope-guardrails` | `.cursor/rules/scope-guardrails.mdc` | Two pages, small changes, no refactor |
| `@product-ux-rules` | `.cursor/rules/product-ux-rules.mdc` | Non-technical users, low cognitive load |
| `@ux-guardrails` | `.cursor/rules/ux-guardrails.mdc` | Empty and disabled states |
| `@hydra-ui-tokens` | `.cursor/rules/hydra-ui-tokens.mdc` | Hydra tokens and typography |
| `@hydra-ux-composition` | `.cursor/rules/hydra-ux-composition.mdc` | Results header layout |
| `@figma-repo-parity` | `.cursor/rules/figma-repo-parity.mdc` | Listed for completeness. No theme change, so it doesn't apply. |

### Not used (and why)
| Name | Why skipped |
|------|-------------|
| `@figma-use`, `@figma-generate-design` | No Figma input. The Figma screens get updated after the code is approved. |
| `@ds-parity-auditor` | No design-system change |

## Implementation invocation (use in a new chat after approval)

### Baseline: attach to every UI implementation phase
```
@scope-guardrails
@token-discipline
@ux-guardrails
@hydra-ui-tokens-and-components
```

### Default attach set for this request type
```
@hydra-ui-tokens-and-components
@product-ux-rules
@scope-guardrails
@token-discipline
```

### Implicit rules during implementation
| Invoke | Path | Applies when |
|--------|------|--------------|
| `@hydra-ux-composition` | `.cursor/rules/hydra-ux-composition.mdc` | Every phase |
| `@hydra-ux-audit` | per `AGENTS.md` | Before closing each phase |

### Optional add-ons
| Invoke | Path | When to add |
|--------|------|-------------|
| `AGENTS.md` (BOM rules) | `AGENTS.md` | Phase 3 only. Cross-Reference lives under `/bom`. |

## Scope summary
- **Part Search:** `/projects/:projectId/catalog` → `src/shell/content/PartSearchPage.tsx`, `src/catalog/partSearch/*`.
- **Part Cross-Reference:** `/bom/cross-reference` → `src/bom/pages/BomPartCrossReferencePage.tsx`, `src/bom/data/partCrossReferenceData.ts`.
- Demo data only. No API, no new data source.

## Current flow audit (read on 9 Dec, commit `ceee4db`)
- **Sort:** `PartSearchPage.tsx` has `SORT_OPTIONS` (Relevance, Figure number A–Z, Name A–Z) and reads `?sort=` from the URL. It sorts the list. **Nothing on the page sets it.**
- **Filters:** `PART_SEARCH_FILTER_KEYS` = brand, productType, origin, material, all demo values. Each part has `sizes: { min, max }`, and search already matches size words against that range (`matchesPartSearchQuery`). **No Size filter.** Nothing on the panel says the values are samples.
- **Counts:** Part Search `countFor` applies all other filters (live counts). **The Cross-Reference prototype already does the same**: `countForFilterValue` re-runs `filterCrossReferenceResults` with the other filters. The difference is only in the spec: the Static Part Matches Filtering delivery doc (AC-5) says counts don't change. **No code change is needed for counts. Ivan needs to update AC-5.**
- **Categories:** Part Search uses photo tiles (`PartSearchCategoryCards`), a Back button and a removable "Category" tag. Cross-Reference uses a grouped `Select` next to the search (`CATEGORY_OPTIONS` from `CROSS_REFERENCE_CATEGORY_GROUPS`: 4 groups → flat categories, 2 levels). The category applies when the user presses Search.

## Requirements / gap table
| Requirement | Current | Gap | UX risk | Area |
|---|---|---|---|---|
| Sort options picked by Miloš: Relevance, Figure, Name | Logic exists, URL only | Control on the page | Users can't reorder results | Part Search |
| Size filter | Size only through search words | Filter group | Contractors pick parts by size first | Part Search |
| Filters marked as placeholders | Not marked | Caption | James may read demo values as real | Part Search |
| Same category pattern on both pages | Tiles vs dropdown | Tiles on Cross-Reference | Users learn 2 ways to filter | Cross-Reference |
| Live counts on both pages | Both live in the prototype | Spec AC-5 says fixed | Dev builds fixed counts | Spec (Ivan) |

## Proposed UX flow
- **Part Search results header:** title + count on the first row. On the second row: search + Search button, then **"Sort by" Select**, then the cards/table switch. Sorting keeps the page at 1, the filters and the category. Default: Relevance. Without a search, Relevance keeps today's catalog order.
- **Filters panel:** a caption under "Filters": "Sample values. The final filters will come from PIM." Groups: Size first, then Brand, Product type, Origin, Material. Size is a searchable multi-select with counts. Typing `4`, `4"` or `4 in` finds 4". Values are sorted by size (½", ¾", 1", 1¼" …), not alphabetically. A part shows when its size range includes any picked size. The tag reads "Size: 4"".
- **Cross-Reference:** above the results, the same tiles as Part Search: "Browse by Categories" with the 4 groups, then the categories of the open group. Back button and level title as on Part Search. A removable "Category: X" tag. A tile click applies the category at once, with the current search. The category dropdown next to the search is removed.

## Implementation plan by phase

### Phase 1: Sort control on Part Search
- **Goal:** Users can choose Relevance, Figure number A–Z or Name A–Z.
- **Files:** `src/shell/content/PartSearchPage.tsx`
- **UI changes:** A `Select` (size middle, about 180 px) with an inline label "Sort by", placed between the search row and the `Segmented` view switch. 20 px between separate controls (UX-001).
- **Data/state:** Use the existing `sort` param. Relevance removes `sort` from the URL. A change resets the page to 1.
- **Acceptance criteria:** Each option reorders cards and table. Reload and Back keep the choice. Filters and category stay. Nothing jumps at 1440×970.
- **Must not change:** search, filters, tiles, table columns, pagination.

#### Phase 1: invoke for implementation
```
@scope-guardrails
@token-discipline
@ux-guardrails
@hydra-ui-tokens-and-components
@product-ux-rules
```

**Copy-paste prompt:**
```
Implement Phase 1 only from this plan: Documents/plans/2026-12-09-part-search-review-fixes-plan.md

@scope-guardrails @token-discipline @ux-guardrails @hydra-ui-tokens-and-components @product-ux-rules

Allowed files:
- src/shell/content/PartSearchPage.tsx

Forbidden:
- src/bom/**, src/catalog/partSearch/partSearchCatalog.demo.ts, theme files, Content File Manager

Check at 1440×970 on /projects/1/catalog and /projects/1/catalog?q=coupling. Run npx tsc -b.
```

### Phase 2: Size filter and placeholder caption on Part Search
- **Goal:** Users can filter by size, and reviewers can see that the filter values are samples.
- **Files:** `src/catalog/partSearch/partSearchCatalog.demo.ts`, `src/catalog/partSearch/PartSearchFilters.tsx`, `src/shell/content/PartSearchPage.tsx` (tag label and option order only)
- **UI changes:** A Size group at the top of the panel, using the same `FilterSelect` (multi-select, counts, disabled at 0). Size labels use `formatPartSearchSize`. Search inside the Select understands `4`, `4"` and `4 in`. Add the caption under the "Filters" title (Base, `colorTextTertiary`).
- **Data/state:** Add `size` to `PartSearchFilterKey`, `PART_SEARCH_FILTER_KEYS` and `EMPTY_PART_SEARCH_FILTERS`. Add a fixed list of nominal sizes (¼" to 24"). `partSearchValues(item, 'size')` returns the nominal sizes inside `item.sizes`, as strings in inches ("4", "1.25"). The URL uses `?size=4&size=6`. Options are sorted by number, not text.
- **Acceptance criteria:** Picking 4" shows only parts whose range covers 4". Counts are correct, and other filters update theirs. The tag reads "Size: 4"". "Clear all" removes it. Reload keeps it. Search for `4" elbow` still works.
- **Must not change:** the other 4 groups' values, the search logic, the tiles.

#### Phase 2: invoke for implementation
```
@scope-guardrails
@token-discipline
@ux-guardrails
@hydra-ui-tokens-and-components
@product-ux-rules
```

**Copy-paste prompt:**
```
Implement Phase 2 only from this plan: Documents/plans/2026-12-09-part-search-review-fixes-plan.md

@scope-guardrails @token-discipline @ux-guardrails @hydra-ui-tokens-and-components @product-ux-rules

Allowed files:
- src/catalog/partSearch/partSearchCatalog.demo.ts
- src/catalog/partSearch/PartSearchFilters.tsx
- src/shell/content/PartSearchPage.tsx

Forbidden:
- src/bom/**, theme files, Content File Manager

Check at 1440×970: Size 4" alone, Size 4" + Brand, Clear all, reload. Run npx tsc -b.
```

### Phase 3: Category tiles on Part Cross-Reference (REMOVED, do not implement)
- **Goal:** Cross-Reference browses categories the same way Part Search does.
- **Files:** `src/bom/pages/BomPartCrossReferencePage.tsx`, `src/bom/data/partCrossReferenceData.ts` (a helper that returns tiles for a level, with count and photo). Reuse `src/catalog/partSearch/PartSearchCategoryCards.tsx` unchanged.
- **UI changes:** Remove the category `Select` from the search row. Add the "Browse by Categories" tiles above the results card. Inside a group: a Back button, then the group name, then the category tiles. Add the "Category: X" tag with "Clear all". Keep the "Based on the matched RSFC part" caption on the filters.
- **Data/state:** Level 1 = `CROSS_REFERENCE_CATEGORY_GROUPS` labels. Level 2 = their categories. The URL keeps `?category=` and adds `?group=` while a group is open. Tile count = results in the category with the current search and filters, and 0 disables the tile. Tile photo = the first matched RSFC part image in that category (from the fixture).
- **Acceptance criteria:** Open a group, open a category, results narrow at once, Back goes up one level, removing the tag clears the category, reload keeps the state, no broken images. Counts stay live.
- **Must not change:** search behavior, filters, cards, the match modal, other BOM pages, Content File Manager.

#### Phase 3: invoke for implementation
```
@scope-guardrails
@token-discipline
@ux-guardrails
@hydra-ui-tokens-and-components
@product-ux-rules
AGENTS.md
```

**Copy-paste prompt:**
```
Implement Phase 3 only from this plan: Documents/plans/2026-12-09-part-search-review-fixes-plan.md

@scope-guardrails @token-discipline @ux-guardrails @hydra-ui-tokens-and-components @product-ux-rules
Follow the BOM rules in AGENTS.md.

Allowed files:
- src/bom/pages/BomPartCrossReferencePage.tsx
- src/bom/data/partCrossReferenceData.ts

Read only (reuse, don't edit):
- src/catalog/partSearch/PartSearchCategoryCards.tsx

Forbidden:
- Content File Manager, other BOM pages, theme files, Part Search files

Answer open question Q2 before you start. Check at 1440×970 on /bom/cross-reference. Run npx tsc -b.
```

### Phase 4: Check and hand-off
- Run `@hydra-ux-audit` on both pages.
- Update the Figma Part Search screens after Miloš approves the code.
- Add a dated note to `Documents/plans/2026-11-16-handoff-context-for-chatgpt.md`.

## File change plan
| File | Action | Reason |
|------|--------|--------|
| `src/shell/content/PartSearchPage.tsx` | edit | Sort Select, Size tag label |
| `src/catalog/partSearch/partSearchCatalog.demo.ts` | edit | Size filter key and values |
| `src/catalog/partSearch/PartSearchFilters.tsx` | edit | Size group, sort by number, placeholder caption |
| `src/bom/pages/BomPartCrossReferencePage.tsx` | edit | Tiles instead of category dropdown |
| `src/bom/data/partCrossReferenceData.ts` | edit | Tile helper (count and photo per category) |

## Guardrails
- **Allowed (after approval):** the files above, one phase at a time.
- **Forbidden:** theme and token changes, new components when an existing one fits, Content File Manager, "Browse by system", price, stock or Add to BOM on cards.
- **Assumptions:** Sizes are nominal inches. The ¼"–24" list covers the demo parts.
- **Open questions:**
  - **Q1 (Ivan):** Will you update AC-5 in the delivery doc to live counts? The prototype already uses live counts on both pages.
  - **Q2 (Miloš, before Phase 3):** Cross-Reference categories with no matched RSFC part have no photo, and placeholders aren't allowed. Proposal: hide those tiles. The alternative is to use the group's photo for them.
  - **Q3 (Ivan):** Delivery plan BOM-433 lists sorting as out of scope for the initiative. Is a sort on Part Search OK for the next build?

## Risks
- Sorting is out of scope in BOM-433, so dev may skip it unless Ivan agrees (Q3).
- Cross-Reference categories use a different, flatter tree than Part Search. The tiles will look the same, but the levels won't match until both use the PIM tree.
- Adding Size changes `PART_SEARCH_FILTER_KEYS`, so all filter code that loops over the keys must handle a value derived from a range.

## Acceptance checklist
- [ ] Sort control works and stays in the URL (Phase 1)
- [ ] Size filter with counts, tag and URL works; caption shows (Phase 2)
- [ ] Cross-Reference uses tiles, Back and the Category tag; dropdown gone (Phase 3)
- [ ] Live counts on both pages, and AC-5 updated by Ivan
- [ ] `npx tsc -b` passes, no console errors, checked at 1440×970
- [ ] `@hydra-ux-audit` passed, handoff note added

## Full implementation prompt (all approved phases)
```
Implement approved phase(s) from: Documents/plans/2026-12-09-part-search-review-fixes-plan.md

@scope-guardrails @token-discipline @ux-guardrails @hydra-ui-tokens-and-components @product-ux-rules
AGENTS.md (BOM rules, Phase 3)

Follow the allowed files and guardrails in the plan. Do not expand scope.
```
