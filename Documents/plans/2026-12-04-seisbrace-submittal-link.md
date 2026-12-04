# SeisBrace and Submittal Manager (SUBMGR-26): what design proposes and why

Prepared by Miloš Dostanić, 4 December 2026. This is a design proposal and a prototype for Matt's PRD. It does not replace the PRD.

Prototype: branch `feat/seisbrace-submittal-link` (made from `main`), pages `/seisbrace` and `/projects/1/submittal`.

## Summary

In SeisBrace, the user picks parts for each brace. When the user makes a report with a submittal, those parts do not show up in Submittal Manager. John Deutsch reported this as a bug. Product wants design to propose how the link should work. Matt then writes the PRD, and Ivan creates the epic.

## Problem

- On 3 December, John Deutsch (ASC-ES) reported [SUBMGR-26](https://ooden.atlassian.net/browse/SUBMGR-26): "Parts selected in Seis Brace do not show up in the submittal manager". The type is "Data accuracy concern" and the impact is "Slowing work".
- His steps: make a seismic sway brace calculation with parts and quantities, then make a report with submittals. The parts do not show in Submittal Manager.
- Today SeisBrace puts the submittal only into the report PDF. Submittal Manager does not know about that choice.
- The technical reason is in [DELIVERY - SeisBrace Improvements](https://ooden.atlassian.net/wiki/spaces/Hydra/pages/2439348226). SeisBrace has its own copy of the parts and is not linked to the PIM catalog. So Submittal Manager, Part Search and BOM do not know which catalog part a pick refers to.
- The SeisBrace PIM Sync epic links the parts to PIM. Using those links in Submittal Manager is outside its scope. The epic only makes it possible for later.

## Why this goes through design

- On 4 December, Ivan tagged Micaely and Matt in the team leads channel. Technically it is not complicated. What is needed is the exact workflow: how the link works, how it syncs, and whether we do it at all.
- Ivan said on Discord that the client does not know exactly how this should work either. Product wants design to decide how it will work best. That is why a prototype is needed, so Product can put it into the PRD.
- Ivan says the client usually asks only to "link SeisBrace to submittals", with no details. So Saeed said we should propose a workflow that makes sense.
- Ivan added that this comes with an action that links to Submittal Manager. There, the user sees the package for that seismic design directly. Ivan left it to design whether the whole design goes or only the selected braces.
- Miloš asked that a PM (Mica or Matt) prepares the PRD and the Jira tasks, so there is a record of what is needed. Ivan will pass this on.
- At the Prod/Tech/Design weekly on 1 December, Matt said the modal must support several actions at once (submittal, report, BOM). The user should not open the modal again for each action. Matt asks design for help here. Matt took on writing a mini PRD and sending it to design.
- At the same meeting, Ivan said this will later be tied to the submittal package too.

## What design proposes

1. The report and the package are two separate actions.
   - **Report:** the "Report & Submittal" modal stays as in the real app, with "Generate Report" or "Generate Report and a Submittal". It works for the selected braces, as today.
   - **Send to Submittal Manager:** a button in the "Submittal Manager" section below the brace table. It does not depend on the selection and always uses the whole design. The section says so.
   - At first, "Send to Submittal Manager" was a card in the modal, next to the report. On 4 December it moved out of the modal (see "Change after Ivan's feedback").
2. "Send to Submittal Manager" creates one package per design, named "SeisBrace – design name". When the user sends again, the same package is updated and no new one is created.
3. The package gets the parts of all braces in the design. The quantity per part is the sum of the brace quantities. Braces with no picked parts are left out, and the section says how many.
4. In Submittal Manager, the package has a blue "From SeisBrace" tag, the design name, a Qty column and a button that opens the design in SeisBrace.
5. The user does not remove SeisBrace parts in Submittal Manager. The user changes them in the design. Parts added from search stay in the package after an update too.
6. When the design changes after a send, both sides show it. Submittal Manager offers "Update from SeisBrace" and SeisBrace offers "Update package". The user picks when.
7. In SeisBrace, the "Submittal Manager" section below the brace table is always shown. Before the first send it says "Not sent yet" and has "Send to Submittal Manager". After a send it shows the package, its status and a "View in Submittal Manager" link.

## Decisions and reasons

| Decision | Reason | Who decided |
| --- | --- | --- |
| The action starts in the SeisBrace modal | Ivan proposed a new card in the modal at the weekly on 1 December. On Discord he mentioned "an action that links to Submittal Manager". | Sources. Miloš confirmed on 4 December. Changed later on 4 December, see the next row. |
| Send to Submittal Manager is a separate button below the brace table, not in the modal | The modal opens only after a selection, so a card in it made the package look tied to the selection. Ivan: it should be a separate button, because the report works by selection. | Ivan and Miloš, 4 December |
| The modal is a list of actions that run together | Matt: the user should not open the modal again for each action. | Matt, 1 December. Miloš confirmed on 4 December. Now the modal holds only the report again, so this is an open question for Matt. |
| BOM is not in this prototype | Matt is writing a mini PRD for BOM and export, and that PRD does not exist yet. | Miloš, 4 December |
| The whole design, not the selected braces | One package per design is easier to keep in sync. Only a package that follows the whole design can later sync on its own (live sync). With selected braces, the system cannot know if a new brace belongs in the package, so the update must stay manual. | Miloš, 4 December. Kept after Ivan's proposal (see below). |
| One linked package per design | Sending again does not create duplicates. | Miloš, 4 December |
| Manual update, not automatic | The user knows when the package changes. Ivan asked how it syncs. | Miloš, 4 December |
| Qty column in SeisBrace packages | John mentions parts and quantities in SUBMGR-26. | Miloš, 4 December |

## What the prototype does not show

- The parts in the prototype are not PIM parts. Real links to the catalog and SKU depend on the SeisBrace PIM Sync epic (INT-1). The DELIVERY page says many parts will be linked to a product, not to one SKU.
- The report, PDF and submittal content are still stub messages.
- The BOM action is not added (it waits for Matt's PRD).

## Open questions for Product (Matt, Micaely)

- Ivan asked whether we do this at all. This needs a decision from Product and the client.
- The report works with the selected braces, and Submittal Manager works with the whole design. Is that clear to the user?
- On 4 December, Ivan (Loza) saw the prototype on Discord. He said the flow is good, but it will not be live synced, because the user picks the braces by hand. He suggested we might link only the selected braces. Design keeps the whole design, for three reasons. First, only the whole design can later sync on its own, which answers Ivan's point. Second, the package is the list of parts for the site, so it should hold every brace. A selection is made for one report, for example a revision or part of a floor. Third, one design gives one package with the same content every time. Ivan then agreed that the package follows the whole design, and that sending should be a separate button, because the report works by selection. Product (Matt) decides if this stays.
- Matt asked for one modal with several actions at once. Sending is now outside the modal, so the user does the report and the package in two steps. Is that OK for Matt?
- PIM keeps the submittal per product, not per SKU (Q-4 on the DELIVERY page). Should the package show the SKU or only the product?

## My suggestions (need approval)

No source asked for these. The ideas are mine and wait for approval.

- What happens to the package when the user deletes the design? The prototype keeps the parts and says an update is no longer possible.
- Can the user add parts from search to a SeisBrace package? The prototype allows it, as in other packages.

## Matched with the real app (4 December)

Miloš asked that SeisBrace and Submittal Manager in the prototype look and work as in the real app ([ooden-tech/on-hydra-app](https://github.com/ooden-tech/on-hydra-app), branch `develop`). I only read that repo and changed nothing in it. Tokens come from the Hydra theme, and the `hydra-ux-pattern` rules are applied where they make sense.

**SeisBrace**

- The codes are as in the real app: NFPA 13 (2016), (2019), (2022), (2022) TIA 22-8 and (2025). The loads are "FM Approved" and "UL Listed".
- Step 2 offers the same Cp methods as the real app, per code. The Canadian method I (V<sub>p</sub> per NBC 2020) is added.
- The option lists in steps 1 to 5 come from the real app: structure, fastener orientation, brace angle, L/R max, brace member, pipe size and pipe type.
- Step titles have a number, as in the real app: "1. Seismic Design Setup" and so on.
- The brace table has the same columns in the same order as the real app, each on its own line of text. It looks like the other tables in the app: the same header, and it runs edge to edge in the card (UX-007). The table is at least 1200px wide. On a full screen all columns fit without cut text. On a narrower screen (1440) the table scrolls sideways like the BOM tables, with no pinned columns, so nothing slides under Actions.
- Before that change, the table already had the same columns and names as the real app. Rows move by drag and drop, and below the table there is a note for values the user entered.
- "New Design" is below the design list, as in the real app.
- Differences from the real app, because of the UX rules:
  - "Get DWG file" and "Report & Submittal" are in the page header (UX-003).
  - Search has a "Search" button (UX-005).
  - Search and sort are in the card toolbar (UX-007).
  - The empty state uses the DS Empty State Block (UX-017).
  - The table row has "Edit", and "Copy" and "Delete" are in the menu (UX-010, UX-021).

- The "Report & Submittal" button works as in the real app: it becomes active only when at least one brace is selected. The tooltip says "Select at least one brace to create a Submittal". When the design has no braces, it says "Add a brace to this design first".
- The "Choose Submittal Option" modal (782px) is as in the real app:
  - Two options side by side: "Generate Report" and "Generate Report and a Submittal". They are DS `OptionCard` with a radio. The user picks one, and a second click on the picked one clears it.
  - When the modal opens, nothing is picked, so "Generate" stays inactive until the user picks.
  - "Select Attachments to Include" is in a grey block below. It offers only the files the user uploaded. It is active from the start, as in the real app. Attachments go only with a report.
  - The report only downloads. It is not added to a list (see "Change after Ivan's feedback").
  - The icons have the same colours as the same icons elsewhere in the app: PDF is red (`colorError`), as in the SeisBrace file list and in the PDF preview in Submittal Manager. Submittal is `colorPrimary`, as in the BOM Export cards.
  - The card texts are shorter and keep the same meaning. Example: "The calculations report plus a submittal with the product specifications of the selected parts."

- Step 5 "Select Parts" uses a part card based on the Figma component "BOM / SKU Match Card / Horizontal" (BOM - RSFC, 5499:144987): a 72px image on the left, a Heading 5 title, and "Label: value" rows. The BOM SKU card in the code already has the same layout. The cards sit in a white section, so they have radius 6 and no shadow (UX-023). Swivel and Sway Brace Fitting have the real figures and images from the real app (AF700, AF075, AF730, AF735 and others). AF077 is disabled with the message "Not available with current configuration", as in the real app. The texts come from the real app: "Listed Load Rating", "Attachment Size" and "Attachment Capacity".

**Submittal Manager**

- The header has a "Browse Product Catalog" button.
- Below it is the "Submittal Packages" section with a "Create New Submittal" button.
- Each package is a card that opens with a click on its header. The header shows the number of items and the date. The first package opens, or the one from the link.
- The parts table has the columns Part Image, Part Name and Fig Number. Packages from SeisBrace also have Qty. Parts move by drag and drop.
- At the bottom of the card are icons to download, edit and delete the package.
- The package modal and the PDF preview use the names from the real app ("Create Package", "Go Back and Review", "Download").
- Every package opens and closes on its own from its header. On the first visit the first package is open (or the one from the link). A new package opens on its own.
- The package card is fully white, and the table runs edge to edge (UX-023, UX-007). Before, the table area had the grey page background and blended into it.
- The project side panel (Spec, Submittal manager, Content) and the "Back to Home" button are removed. Miloš said we do not need them, and the main menu already has those links.
- Difference: a part is removed with a "Remove" button and the confirmation "Remove part from package?" (UX-021). The real app says "Delete" there.

**Data in the prototype**

- Project 1 has three designs: one with five braces (one is not finished, two have values the user entered), one for risers and one with no braces. It also has three packages.
- Project 2 has a design that was already sent to Submittal Manager. The package shows "Up to date" and the correct quantities.
- Project 1 is not sent yet, so sending can be tried from the start.

Checked on 4 December: `tsc -b` passes. In the browser at 1440x900, sending creates a package with 8 parts and summed quantities. "View in Submittal Manager" opens that package. I did not try moving parts by drag and drop in the browser, only in the code.

**Fix: copied and edited braces keep their parts (4 December)**

- The demo braces keep their step 5 parts in a separate list by brace id, because they have no full `config`. Before this fix, a copy of a demo brace got a new id and lost its parts. So it did not count toward the package. Edit on a demo brace also opened step 5 with nothing selected.
- Now a copy remembers which demo brace it came from (`seedPartsFromId`). This works for "Copy" on a brace and for copying a whole design. Edit preselects the demo brace's parts in step 5.
- Checked in the browser at 1440x900: project 1 was sent (AF075 = 10). Then B-101 (Qty 4) was copied. Submittal Manager showed "The SeisBrace design changed after the last send.", and "Update from SeisBrace" changed AF075 to 14, AF730 to 10 and Fig. 510 to 14. Edit on B-101 opened step 5 with AF075, AF730 and the concrete wedge anchor selected.

**Change after Ivan's feedback (4 December)**

- Ivan asked what happens if the user sends B-101 and B-102 once, and B-101 and B-104 the next time. He said that a package per selection is complex, and that the whole design works. He also said sending should be a separate button, because the report works by selection.
- So "Send to Submittal Manager" moved out of the modal. It is now a button in the "Submittal Manager" section below the brace table. The section is always shown, and it works with no selection.
  - Before the first send: "Not sent yet", how many parts go, that the whole design goes and how many braces are left out. The button is disabled with a tooltip when no brace has parts.
  - After a send: the package, "Up to date" or "Design changed since last send", "Update package" when needed, and "View in Submittal Manager".
- The modal now holds only the report, as in the real app. The footer button is always "Generate".
- Ivan said the real app has no list of generated reports. I checked the real app code: the "Submittals and Reports" list is always empty, so it never shows. The prototype no longer shows this list, and a generated report only downloads.
- Checked in the browser at 1440x900: the section shows "Not sent yet" and "Send to Submittal Manager" with no selection. Send creates the package and the section shows "Up to date". The modal shows only the two report options, and "Generate" stays disabled until one is picked. No "Submittals and Reports" list shows after a report.

## Sources

- Discord, messages from Ivan Pavao Lozančić and Miloš, 4 December 2026 (screenshot in the chat).
- Team leads channel, Ivan's message on 4 December 2026 at 08:41 (screenshot in the chat).
- [SUBMGR-26](https://ooden.atlassian.net/browse/SUBMGR-26)
- [Prod/Tech/Design weekly, 1 December 2026, Notes by Gemini](https://docs.google.com/document/d/1MC2Td5MWje-5AD0YMuxUgjw2EoFr9_tYuNkeNAGl8BY/edit)
- [DELIVERY - SeisBrace Improvements](https://ooden.atlassian.net/wiki/spaces/Hydra/pages/2439348226)
- I could not read the Granola notes. This session has no Granola connector.

## Changes in the prototype

| File | Change |
| --- | --- |
| `src/seisbrace/components/SubmittalOptionsModal.tsx` | "Choose Submittal Option" modal: the two report options from the real app. "Send to Submittal Manager" was here at first and moved to the section below the table. |
| `src/seisbrace/pages/SeisBraceLandingPage.tsx` | Sends the design to Submittal Manager, shows the linked package and opens the design from the `?design=` link. At first "Report & Submittal" also worked with no selection, for Submittal Manager. Later it was changed to match the real app: it needs at least one selected brace. |
| `src/seisbrace/components/SubmittalManagerLinkSection.tsx` | New: the linked package with its status, below the brace table. |
| `src/seisbrace/utils/submittalParts.ts` | New: the parts of the whole design with summed quantities and a "signature" to check for changes. |
| `src/seisbrace/data/seisbraceMockData.ts` | Picked parts for the demo braces (the demo braces have no `config`). |
| `src/submittal/types.ts`, `src/context/SubmittalPackagesContext.tsx` | The package remembers its link to the design. Parts have `qty` and `fromSeisBrace`. New action `syncSeisBracePackage`. |
| `src/submittal/components/PackageCard.tsx`, `src/submittal/SubmittalPackagesPage.tsx`, `src/App.tsx` | "From SeisBrace" label, Qty column, warning and update, link to the design. |
| `src/seisbrace/constants/options.ts`, `src/seisbrace/types.ts`, `src/seisbrace/constants/wizardSteps.ts` | Codes, Cp methods (and the Canadian method I) and option lists from the real app. |
| `src/seisbrace/pages/steps/*`, `src/seisbrace/components/CpCalculationInput.tsx` | Titles, fields, messages and default values as in the real app. |
| `src/seisbrace/components/BraceTable.tsx`, `src/ui/useRowDragReorder.tsx` | Columns from the real app, row drag and drop, "Edit" and a menu with "Copy" and "Delete". |
| `src/seisbrace/pages/SeisBraceLandingPage.tsx`, `DesignsList.tsx`, `FileListSection.tsx`, `SubmittalOptionsModal.tsx` | Header actions, search with a "Search" button, sorting, empty state and texts from the real app. |
| `src/seisbrace/data/seisbraceMockData.ts`, `src/submittal/data/submittalPackagesMockData.ts` | New demo data for both modules. The sessionStorage keys were `-v2` at this step. |
| `src/submittal/components/PackageCreateEditModal.tsx`, `PdfPreviewModal.tsx` | Names and look from the real app. |
| `src/shell/ProjectWorkspaceLayout.tsx` | The project side panel and "Back to Home" are removed. Only remembering the project stays. |
| `src/seisbrace/components/BraceTable.tsx`, `src/seisbrace/pages/SeisBraceLandingPage.tsx` | The brace table follows the app pattern: separate columns, edge to edge, sideways scroll below 1200px. |
| `src/submittal/components/PackageCard.tsx`, `src/submittal/SubmittalPackagesPage.tsx` | Each package opens and closes on its own, and the first is open on the first visit. White card, table edge to edge. Blue "From SeisBrace" tag. |
| `src/seisbrace/components/PartOptionCard.tsx`, `src/seisbrace/pages/steps/PartsSelectionStep.tsx`, `src/seisbrace/data/partsCatalog.ts`, `public/assets/seisbrace/parts/` | Part cards based on the Figma SKU Match Card (Horizontal), with an image. Real figures and part images from the real app. Submittal Manager shows the same images for SeisBrace parts. The sessionStorage keys are `-v3`. |
| `src/seisbrace/types.ts`, `src/seisbrace/context/SeisBraceContext.tsx`, `src/seisbrace/data/seisbraceMockData.ts`, `src/seisbrace/utils/submittalParts.ts`, `src/seisbrace/pages/SeisBraceLandingPage.tsx` | A copied demo brace or design keeps its parts (`seedPartsFromId`, `seedPartPicksFor`). Edit preselects the demo brace's parts in step 5. |
| `src/seisbrace/components/SubmittalManagerLinkSection.tsx`, `src/seisbrace/pages/SeisBraceLandingPage.tsx` | The "Submittal Manager" section is always shown, with "Send to Submittal Manager" before the first send. The "Submittals and Reports" list is removed, and a report only downloads. |
| `wrangler.jsonc` | `keep_vars: true`, so a deploy keeps the Basic Auth variables set in the Cloudflare dashboard. |

Checked on 4 December: `tsc -b` passes. In the browser at 1440x900, I checked sending, the package with Qty, a quantity change with an update on both sides, the link back to the design, and copying and editing a demo brace.
