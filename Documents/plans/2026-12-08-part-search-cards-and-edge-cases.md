# Part Search: what the cards need, and the edge cases

8 Dec 2026. This note compares the sources and turns them into rules for the Part Search cards. We start from today's ConnectED Part Search and make it more like an online store. We do not build a new product.

## Sources I checked

| Source | What it is | What I looked at |
|---|---|---|
| PRD "Part Search E-Commerce Style Filtering" (Loza, v2, 7 Dec) | Scope and answers | Whole page |
| Granola "Loza & Milos", 7 Dec | Scope talk and screen share | Summary and the screen-share images. The transcript needs a paid Granola plan. |
| ConnectED dev, Part Search | What we have today | Landing, Grooved → Fittings → Gruvlok Grooved Fittings → part 7061 |
| asc-es.com/products | Public commerce site, figure level | Grooved: tiles, filters, grid and list, Quick View, search with no results |
| connectportal.asc-es.com | Connect Portal, SKU level, logged out | Pipe Joining Systems → Grooved, filters, Clear All, list view, product page |

## What each site shows today

**ConnectED (today).**
- **Landing page:**
  - a hero with search
  - a "Featured parts" carousel with 18 parts
  - category blocks with a count for each subcategory, a "View all … parts" link, and a "Download all Revit Content" link
- **Below the landing page:** a table for each level (Name, Description, Part Count). The last level is a table of parts with Name, Figure Number and Description. It has no filters, no sort, no grid and no paging.
- **Part page:**
  - figure number, name, image, description and regulatory references
  - UPC codes, brand, source, material, finish, both end connections, weight and nominal sizes
  - the number of variants ("145 sizes / variants")
  - actions: Add to BOM, Add to Submittal Package, Add Revit file, PDF, DWG and STEP
- **Downloads:** "Download all Revit Content" and "Download Fabrication ITM Content" appear at every level.

**asc-es.com (commerce, figure level).**
- **Category tiles:** an image and a name, no count. The left tree shows the counts (Grooved 69, Fittings 38, Pipe Connections 31).
- **Filters:**
  - Brand, Finish and Material, with a count next to each value
  - after you pick Brand = Gruvlok, the counts in Finish and Material update
  - filters are saved in the URL (`&brand=Gruvlok`)
- **Results area:** "69 products found", Sort (Relevance, Best Selling, Title A–Z), a Grid / List switch, and numbered pages.
- **Grid card:** image and name only. Hovering shows a "Quick View" link.
- **List row:** image, figure number, name, Download and Quick View.
- **Quick View:** a dialog with the brand, name, image and a longer description.
- **No results:** "No results found", tips for searching, and a Contact link.

**Connect Portal (SKU level).**
- **Category tiles:** an image and a name. The results list one SKU per size: 6,189 results in Grooved, compared with 215 figures in ConnectED.
- **Filters:** Brand, Source, Figure Number, Nominal Size, Material, Finish and Category, with counts. "Clear All" is shown, and the category appears as a removable tag.
- **Card:**
  - image
  - SKU name in capitals ("74 6 SLIDELOK EP GASKET COUPLING")
  - "Add to Pricing Worksheet" and "Add to Favorites" buttons
- **Product page:**
  - FIG, name, brand, ASC item number, Source, Product Code, Type, Size, Finish, Series and UPC
  - the price shows only after login ("Create Account or Login for Pricing")
  - Qty field, Print, and Submittal / Data Sheet
- **Bug confirmed:** neither "×" on the category tag nor "Clear All" removes the category. The user stays stuck in it, as the PRD says.

## Layout and how the user moves

> Changed in the second and third rounds: there is no hero and no path inside the page. Categories are now a parent/child card panel. See the last two sections.

The page has one column of steps, top to bottom. Each step narrows the one below it.

1. **Search (hero).** It always searches all parts. A new search closes the open category and shows matches from every category. The tiles then show how many matches each category has, so the user can narrow from there. A user who types a figure number while in the wrong category never gets a false "no results".
2. **Categories (one row of tiles).** The first tile is "All parts" ("All in <category>" inside a category), and it is always selected. A click on any other tile goes one level down. The path above the row shows every level, and each level can be clicked. Its first item is "All parts", the same name as the tile, so there is one name for one place. On the right of the path is "Download", for the Revit and Fabrication ITM content of the open level, as on ConnectED today.
3. **Filters (left).** The panel stays in view while the user scrolls the results. Every pick shows as a tag above the results, with "Clear all".
4. **Results (right).** The header shows the open level and the count ("Grooved · 20 parts"), Sort by, and the Cards / Table switch. There are 4 cards in a row at 1440 px, and page controls at the bottom.
5. **Part page.** A click on a card opens the part. "Back to Part Search" returns to the same view.

Browser Back goes one category level up, because each category click adds a step to the history. Search, filters, sort and page replace the current step, so Back never walks through every filter click.

## Part card: what it must show

A card shows one part at **figure level**, the same as ConnectED and asc-es.com. Do not show one card per SKU as Connect Portal does: 145 sizes of one figure would fill the page.

Fields, top to bottom (from the Loza meeting and the ConnectED part page):

1. **Image.**
   - The image sits on a light neutral background and keeps its proportions.
   - If the image is missing or broken, show a neutral placeholder in the same box, so cards keep the same height.
2. **Figure number.** It is the main identifier, and users search by it. The part page shows it as the title.
3. **Name.** Show it on up to 2 lines, then cut it off with an ellipsis and show the full name in a tooltip.
4. **Brand.** Show it as text (Gruvlok, Anvil, SPF/Anvil, SCI…).
5. **Description.** Show it on up to 2 lines, with an ellipsis.
6. **Footer:**
   - Source (Domestic / Global) as a tag
   - the number of sizes ("145 sizes"). This gives the store feel without new data, because the part page already has it.

The whole card opens the part page. Back returns to the same view (category, search, filters, sort and page), as it works now.

**Not on the card:**
- **Price, stock and lead time.** ConnectED has no such data, and the PRD says no new data dependencies.
- **Material and finish.** These go in filters, not on the card, so the card stays short.

## Category tile: what it must show

- Image or icon, name and part count. Neither commerce site shows the count on the tile, but ConnectED does, and users rely on it.
- "All parts" / "All in <category>" always comes first, so the user can always go back up. This fixes the Connect Portal bug.
- A category path above the row. Every level in the path can be clicked.
- If a tile has 0 parts with the current filters, it is greyed out and cannot be clicked.

## Results area: what stays from today and what we add

| | Today in ConnectED | New |
|---|---|---|
| Category levels and counts | Yes | Same, shown as tiles |
| Revit / ITM download for the category | Yes | Keep it in the results header for the open category ("same functionality as today") |
| Featured parts | Yes | Open question: keep, or drop from the listing |
| Filters with counts, multi-select | No | Brand, Product type, Source, Material. PIM fields decide the final list (PRD). |
| Picked filters as tags + Clear all | No | Yes |
| Sort | No | Relevance, Figure number, Name A–Z. "Best Selling" is out, because we have no sales data. |
| Grid / List | No | Yes. A list row has image, figure number, name, brand, source and sizes. |
| Pages | No | 12 / 24 / 48 per page, so the 4-column grid always fills |
| State in the URL | No | Yes (PRD) |

## Edge cases

**Part data (seen in ConnectED and asc-es.com):**
1. **Name repeats the figure number.** For example, "7061 Reducing Tee | 7061". The card should drop the " | 7061" part, because the figure number is already on the card.
2. **Name does not match the description.** For example, "Ring Gaskets, 1¼" Red Rubber | 7073" has a reducer description. The card shows the data as it is. This is a PIM fix, not a UI fix.
3. **Image is missing, broken, or on a black background.** asc-es.com shows a black FP7400 image. The card shows a placeholder.
4. **Source has more than one value.** The part page shows "Domestic, Global". Show one tag for each value. The filter counts the part under each value. Our demo data uses only "Domestic" or "Import", so it needs to change.
5. **Material has more than one value.** For example, "Ductile Iron, Carbon Steel". The filter counts the part under each value.
6. **Very long names.** For example, "FP MT-2 & MT2-A Grooved Mechanical Branch Tee", and names in capitals on Connect Portal. Show 2 lines, an ellipsis and a tooltip.
7. **Description is empty.** Hide the line, but keep the card height the same in the row.
8. **A part has 1 size, or many sizes.** Show "1 size" and "145 sizes". If the number is unknown, hide the label.

**Categories:**

9. **The same name exists in two branches.** For example, "Grooved", "Pipe Fittings" and "Seismic Bracing" each appear under two top-level categories. In search results, the tile or tag must show the parent.
10. **A category has only 1 part.** For example, "Grooved Products (1)", "Performance Products (1)" and "Lubricants (1)". The tile still shows, with "1 part".
11. **A deep path.** For example, Pipe Joining → Grooved → Fittings → Gruvlok Grooved Fittings. ConnectED hides the middle with "…". Our path shows every level and wraps to a new line when there is no room.
12. **Odd category names.** For example, "Fittings - Non-Grouped Parts". Show the name as it comes from the data.

**Filters and search:**

13. **Counts update across groups.** asc-es.com works this way, and it is our rule too: the count for a value includes the other groups.
14. **A filter value has 0 parts.** It is greyed out and stays in its place, so the list does not jump.
15. **A long value list.** On Connect Portal, Figure Number and Nominal Size have hundreds of values. Show the first values, then "Show more" and a search box inside the filter. This is for v2, if such a field is added.
16. **No results from filters.** Show a calm message and one "Clear filters" action.
17. **No results from search.** Show a calm message and one "Clear search" action. asc-es.com also adds search tips. We can add one short tip line.
18. **Removing the category.** Removing it from the tag or with "Clear all" must actually remove it. This is the Connect Portal bug, and we must not repeat it.
19. **What the count means.** "215 parts" counts figures, not SKUs. The results line says "parts". The card shows the sizes.

## Suggestions (need approval, not in the PRD)

- **Quick View on the card**, as on asc-es.com: a dialog with a longer description and the Add to BOM action. Today the whole card opens the part page.
- **"Add to BOM" as a second action on the card.** This is the closest match to "Add to Pricing Worksheet" on Connect Portal. It needs a step to pick sizes, because the part page says the user picks variants in the next step. The PRD question "What signals the e-commerce direction?" is still open.
- **Favourites / Save part**, as on Connect Portal. This would need new data, so it is out of v1.

## Built in the repo (8 Dec 2026)

- **Search.** The hero search always looks in every category: a new search closes the open category. The tiles show how many matches each category has. Categories with 0 matches are grey.
- **Category path.**
  - It starts with "All parts", the same name as the first tile. The extra "All parts →" link is gone.
  - A click on the level you are already on adds no history step, so one Back always goes up one level.
- **Download.** On the right of the path, a "Download" menu holds Revit content (with the part count) and Fabrication ITM content for the open level. In the prototype it only shows a stub message. It is turned off when the list is empty.
- **Filters.** The panel stays in view while the results scroll. When there is nothing to filter, it says "No filters for these results."
- **Results.**
  - There are 4 cards in a row at 1440 px.
  - The header says "<level> · N parts".
- **Card.**
  - Order: photo, name, "Figure 7401 · Gruvlok", description, then the origin tag and "N sizes".
  - The name drops a repeated figure ("7061 Reducing Tee | 7061" → "Reducing Tee").
  - Origin is one tag, written as on ConnectED ("Domestic, Global").
  - A broken photo shows an icon in the same box, so the card keeps its height.
  - Names and descriptions use `text-wrap: pretty`, so no word ends up alone on the last line.
- **Table.** It has a Sizes column and the same origin tag as the card.
- **Tiles.** They are at least 224 px wide, so a long name fits on 3 lines. At the top level, the fifth tile scrolls sideways.
- **Breadcrumb.** Replaced in the second round: see "Critique and changes".
- **Demo data.** Origin uses Domestic / Global, and 7401 and FP7450 have both values. Each part has a size count: 7061 = 145 and FP7450 = 12, as on ConnectED. The other counts are demo values.

## Critique and changes (8 Dec 2026, second round)

An impeccable critique scored the page 23/40. Below, each decision and the reason for it.

**One breadcrumb.** The app breadcrumb now shows every category level: "Part Search / Fire Protection and Fabrication Products / Grooved / Fire-Rated Fittings". Each level can be clicked, and the search and filters stay. The path inside the page is gone, so the page has one way to go up.

**No hero.** The navy hero only held the search and three slogans. It pushed the results down to 600 px. Now the page starts with the standard title (UX-003): "Part Search", a short description, and Download on the right. The search sits under the title, across the full width (UX-005). It is the first thing on the page, so users who know the figure number type it at once. The first card is now at about 490 px.

**Search.** Users type things like `4" grooved elbow`. Before, the whole phrase had to match, so this gave "no results". Now:
- each word can match in any field: figure, name, description, brand, product type or category
- a size word (`4"`, `4 in`, `4-inch`) matches when the part comes in that size
- "elbows" also finds "elbow"
- with Relevance sort, the exact figure comes first, then figures that start with the search
- the search shows as a removable tag next to the filter tags, and "Clear all" clears both

**Origin and sizes on the card.** Both stay, as plain text in the footer and not as tags. A tag looks like a status or an action, but these are facts to compare.
- **Origin** ("Domestic, Global") matters for Buy American jobs.
- **Sizes** changed from a count ("145 sizes") to a range ("Sizes 1¼"–24""). A range answers the user's real question: does this part come in my pipe size? A count does not.

**Card order.** The figure comes first, because users search and order by it, with the brand on the right. Then the name (2 lines) and the description (2 lines). Secondary text uses the darker secondary colour for contrast.

**Tiles.** The "All parts" tile is gone. It was always selected and did nothing, and the breadcrumb and the results header already say where you are. The tiles now fit in one row at 1440 px. On the last level there is nothing to open, so the row is hidden.

**Grid.** Always 4 cards in a row.

**Still open:**
- Filters stay as dropdowns, to match Part Cross-Reference. The critique suggested checkbox lists like asc-es.com.
- The label stays "Origin". ConnectED calls it "Source".

## Category and part cards (8 Dec 2026, third round)

This round follows the Confluence PRD "Part Search E-Commerce Style Filtering".

**Category panel.**
- The top-level categories are always in view as cards.
- When the user picks one, a row with its child categories opens below. Each level opens its own row, so the whole path shows as cards: Pipe Joining Systems → Grooved → Fittings.
- A picked card is blue, with a check and an ×. The × removes that pick and every pick below it. This fixes the Connect Portal problem, where a picked category cannot be cleared.
- "Back to <parent>" goes one level up. "All categories" starts over.
- A click on a picked card goes back to that level.
- Counts follow the search and filters. A card with 0 parts is grey.
- The app breadcrumb still shows the same path. There is no second path on the page.

**Part card.**
- Photo on a light box. On hover it grows a little, and the card gets a blue border and a light shadow.
- "Fig. 7401", with the brand on the right.
- Name (2 lines) and description (2 lines).
- A spec box with Sizes and Origin.
- "View part →". The whole card opens the part. The line makes that clear.

**Open.** On the deepest level the panel takes about 230 px, so the first part card is below the fold at 970 px.

## Store layout (8 Dec 2026, fourth round)

Milos rejected the third round. The layout now follows a common online-store pattern:

- **Left: the category tree, then the filters.**
  - "All categories" is always the first row, so starting over takes one click.
  - The open path is bold and expanded. The open category is blue.
  - Every row shows a count and can be clicked.
- **Right, at the top:** a back arrow next to the level name and the part count.
- **Next-level cards.** Photo cards for the next level down sit under the title. They are hidden on the last level.
- **Toolbar.**
  - The category, the search and every filter show as removable tags.
  - "Clear all" resets them all.
  - Sort and Cards / Table are on the right.
- **Part cards.**
  - They sit directly on the page, with no card around the grid.
  - Each card shows a large photo, the figure number with the brand, the name (2 lines), and one line like "Sizes 2"–8" · Domestic".
  - The description is on the part page and in the table, not on the card.

## Figma layout (8 Dec 2026, fifth round)

The page now follows the Figma frame "1.1 All matches, cards" (Part Search - RSFC, node 11415:27905). It replaces the store layout from the fourth round.

- **Header.** Title and description, with Download on the right (not in Figma; kept for the ConnectED downloads).
- **Left.** Filters only.
- **Right, at the top: "Browse by Categories".**
  - 4 tiles in a row, each with a photo, a name and a part count.
  - Inside a category, the title becomes "← <category>", which goes one level up. "All categories" on the right starts over.
  - The tiles are hidden on the last level.
- **Results card.**
  - The toolbar holds the search, the Search button and the Cards / Table switch.
  - Below the toolbar are the removable tags for category, search and filters.
  - Then 4 part cards in a row, each with a photo, the name, "Brand · Figure N" and a 2-line description.
  - At the bottom: "Showing … results" and pagination.
- **Differences from Figma:**
  - Download stays in the header.
  - The search placeholder fits Part Search, not Cross-Reference.
  - The back arrow, "All categories" and the tags are added, because the frame shows only the top level.
