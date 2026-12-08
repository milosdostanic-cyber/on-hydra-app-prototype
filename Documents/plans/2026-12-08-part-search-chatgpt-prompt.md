# Prompt for ChatGPT: Part Search layout

Copy everything below the line into ChatGPT. Attach 2 images: Miloš's layout sketch and a screenshot of board 3 from the design canvas.

---

You are a senior product designer working on Hydra, a B2B web app for RSFC (pipe, valve and support parts). Please design the new **Part Search** page. Use plain English and keep the UX simple for non-technical users.

## What the page must do

- **Same data as today, new layout.** Today's ConnectED Part Search shows a list, and it is hard to narrow down. We want an e-commerce style page: categories on top, filters on the left, paged results on the right.
- **Categories (parent → child).** Each click on a category tile goes one level down and narrows the list. For example, Flow Control → Industrial Valves, Actuation and Controls → Check Valves → parts. The user must always be able to go back up or clear the category. On ConnectED today, the user can get stuck in a category.
- **Filters on the left:** Brand, Product type, Origin (Domestic / Import) and Material. Each filter allows several values. Each value shows a count of parts. A value with 0 parts is greyed out. Picked filters also show as removable tags above the results, with "Clear all".
- **Search** sits inside the layout, as on the ConnectED Portal.
- **Everything is saved in the URL** (category, search, filters, sort, page), so a shared link opens the same view.
- **The filter panel must look the same** as on the existing Part Cross-Reference page. The PRD calls that page "static part matches".
- **Category tiles are not part cards.** A tile has an image or icon, a name and a count, and looks different from a part card (different surface).
- **Out of scope:** browse by system.

## Layout to follow (see the attached sketch)

1. Page title "Part Search".
2. Search field across the full width, with a primary "Search" button on the right.
3. One row of category tiles that fills the full width. "All parts" comes first and is selected. When the user opens a category, the row shows its children, the first tile becomes "All in <category>", and a category path appears above the row.
4. Below: the filter card on the left (238 px wide) and the results card on the right. The results card has the part count on the left, "Sort by" on the right, part cards in 4 columns, and page controls at the bottom.

## Hydra rules you must follow

- Ant Design components and Hydra tokens only. Do not invent new components or raw colours.
- 20 px between independent controls (UX-001).
- Module entry title at the top of the page (UX-003).
- Page search = Input + primary Search button (UX-005).
- Screen height is 970 px. An open dropdown never grows the screen.
- Card padding 0; content sets its own padding (UX-007).
- Never leave one word alone on the last line of a text.
- Low-confidence or empty states are calm messages with one clear next action ("Clear filters", "Clear search").

## Open questions (do not decide these alone; list your suggestion)

- Downloads on the listing: none of the sources answer this.
- Category images: will PIM give us one image per category?
- Does the tile row replace the Category dropdown on Part Cross-Reference?
- The count rule: does a value's count include the other filter groups? Today, each count = parts if only this value were picked in its group, with the other groups applied.

## Sources (read these first)

- PRD, "Part Search E-Commerce Style Filtering" (Confluence): https://ooden.atlassian.net/wiki/spaces/Hydra/pages/2448916482/Part+Search+E-Commerce+Style+Filtering
- Granola, "Loza & Milos", 7 Dec 2026 (Ivan Pavao Lozančić explains the scope and walks ConnectED): https://notes.granola.ai/d/not_r6cqnysb605qjj
- Granola, "Hydra Daily", 4 Dec 2026 (sections "Part Cross-Reference and Static Matches" and "Part Search Filtering (E-Commerce Style)"): https://notes.granola.ai/d/not_z01jhxs81c6qjx
- ConnectED dev, the current Part Search flow (category levels and counts): https://hydra-dev.spaceinch.tech/first-test-company/content/
- Design canvas with 3 boards (board 1 = V1, board 2 = Part Cross-Reference aligned, board 3 = this sketch's layout): https://claude.ai/artifact/TxFpGCbJgaVQQUCbaCTdyr. It is private, so use the attached screenshot.
- Repo (GitHub `ooden-tech/on-hydra-app-prototype`, branch `feat/part-search-ecommerce-filtering`):
  - Shared handoff notes, section 15.67: `Documents/plans/2026-11-16-handoff-context-for-chatgpt.md`
  - V1 plan: `Documents/plans/2026-12-08-part-search-ecommerce-v1-plan.md`
  - Part Search page: `src/shell/content/PartSearchPage.tsx`
  - Tiles, filters, part card, demo data: `src/catalog/partSearch/`
  - Filter look to copy: `src/bom/components/PartCrossReferenceFilters.tsx`
  - Hydra UX rules: `.claude/skills/hydra-ux-pattern/rules/`
  - Repo rules: `AGENTS.md`

## Category data (ConnectED dev, 8 Dec 2026)

Top level: Flow Control 501, Pipe Joining Systems 1,373, Fire Protection and Fabrication Products 456, Support Systems 693, Performance Products 1, FPP 2. All parts: 3,026.

## What I want back

1. A short note on how you read the task (5 bullets at most).
2. The page layout, section by section, with the states: first level, inside a category, filters picked, no results.
3. Anything in my layout that breaks the rules above, and how you would fix it.
4. Your suggestions for the open questions, marked as suggestions.
