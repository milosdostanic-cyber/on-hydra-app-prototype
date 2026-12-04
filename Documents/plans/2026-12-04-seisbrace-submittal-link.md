# SeisBrace i Submittal Manager (SUBMGR-26): šta radimo u dizajnu i zašto

Pripremio Miloš Dostanić, 4. decembar 2026. Ovo je dizajn predlog i prototip za Mattov PRD. Nije zamena za PRD.

Prototip: grana `feat/seisbrace-submittal-link` (napravljena od `main`), stranice `/seisbrace` i `/projects/1/submittal`.

## Ukratko

Korisnik u SeisBrace-u bira delove za svaki brace. Kad napravi report sa submittalom, ti delovi se ne pojave u Submittal Manageru. John Deutsch je to prijavio kao grešku. Product želi da dizajn predloži kako veza treba da radi. Matt posle piše PRD, a Ivan pravi epic.

## Problem

- John Deutsch (ASC-ES) je 3. decembra prijavio [SUBMGR-26](https://ooden.atlassian.net/browse/SUBMGR-26): "Parts selected in Seis Brace do not show up in the submittal manager". Tip je "Data accuracy concern", uticaj je "Slowing work".
- Njegov korak: napravi seismic sway brace proračun sa delovima i količinama, pa napravi report sa submittalima. Delovi se ne vide u Submittal Manageru.
- Danas SeisBrace stavlja submittal samo u PDF reporta. Submittal Manager ne zna za taj izbor.
- Tehnički razlog piše u [DELIVERY - SeisBrace Improvements](https://ooden.atlassian.net/wiki/spaces/Hydra/pages/2439348226). SeisBrace ima svoju kopiju delova i nije povezan sa PIM katalogom. Zato Submittal Manager, Part Search i BOM ne znaju na koji deo iz kataloga se izbor odnosi.
- Epic SeisBrace PIM Sync povezuje delove sa PIM-om. Korišćenje tih veza u Submittal Manageru je van njegovog obima. Epic to samo omogućava za kasnije.

## Zašto ide preko dizajna

- Ivan je 4. decembra u team leads kanalu tagovao Micaely i Matta. Tehnički nije komplikovano. Treba tačan workflow: kako se povezuje, kako se sinhronizuje i da li uopšte to radimo.
- Ivan je u Discordu rekao da ni klijent ne zna tačno kako ovo treba da radi. Product želi da dizajn odredi kako će najbolje raditi. Zato treba prototip, da Product to ubaci u PRD.
- Ivan kaže da klijent obično traži samo "link SeisBrace to submittals", bez detalja. Saeed je zato rekao da treba predložiti smislen workflow.
- Ivan je dodao da uz to ide i akcija za vezu sa Submittal Managerom. Tamo korisnik direktno vidi paket za taj seismic design. Da li ide ceo dizajn ili samo selektovani braceovi, Ivan je ostavio dizajnu.
- Miloš je tražio da PM (Mica ili Matt) spremi PRD i Jira taskove, da postoji trag šta treba. Ivan će to preneti.
- Na Prod/Tech/Design weeklyju 1. decembra Matt je rekao da modal mora da podrži više akcija odjednom (submittal, report, BOM). Korisnik ne treba da otvara modal ponovo za svaku akciju. Tu Matt traži pomoć dizajna. Matt je preuzeo da napiše mini PRD i pošalje ga dizajnu.
- Na istom sastanku Ivan je rekao da se kasnije to veže i za submittal paket.

## Šta dizajn predlaže

1. Modal "Report & Submittal" u SeisBrace-u postaje lista akcija. Korisnik može da štiklira više akcija i pokrene ih jednim klikom.
   - **Generate Report** ili **Generate Report and a Submittal:** dve opcije iz prave aplikacije, jedna pored druge. Korisnik bira jednu, za selektovane braceove, kao danas.
   - **Send to Submittal Manager:** novo, ispod te dve opcije. Može zajedno sa reportom. Uvek uzima ceo dizajn, i kartica to kaže.
2. "Send to Submittal Manager" pravi jedan paket po dizajnu, sa imenom "SeisBrace – ime dizajna". Kad korisnik pošalje ponovo, isti paket se ažurira i ne nastaje novi.
3. Paket dobija delove iz svih braceova u dizajnu. Količina po delu je zbir količina braceova. Braceovi bez izabranih delova ostaju van, a modal kaže koliko ih je.
4. U Submittal Manageru paket ima oznaku "From SeisBrace", ime dizajna, kolonu Qty i dugme za otvaranje dizajna u SeisBrace-u.
5. Delove iz SeisBrace-a korisnik ne briše u Submittal Manageru. Menja ih u dizajnu. Delovi dodati iz pretrage ostaju u paketu i posle ažuriranja.
6. Kad se dizajn promeni posle slanja, obe strane to pokažu. Submittal Manager nudi "Update from SeisBrace", a SeisBrace nudi "Update package". Korisnik bira kada.
7. U SeisBrace-u, ispod tabele braceova, stoji povezani paket sa statusom i linkom "View in Submittal Manager".

## Odluke i razlozi

| Odluka | Razlog | Ko je odlučio |
| --- | --- | --- |
| Akcija počinje u SeisBrace modalu | Ivan je predložio novu karticu u modalu na weeklyju 1. decembra. U Discordu je pomenuo "akciju za vezu sa Submittal Managerom". | Izvori. Miloš je potvrdio 4. decembra. |
| Modal kao lista akcija koje idu zajedno | Matt: korisnik ne treba da otvara modal ponovo za svaku akciju. | Matt, 1. decembar. Miloš je potvrdio 4. decembra. |
| BOM nije u ovom prototipu | Matt piše mini PRD za BOM i export, a PRD još ne postoji. | Miloš, 4. decembar |
| Ceo dizajn, a ne selektovani braceovi | Jedan paket po dizajnu se lakše sinhronizuje. | Miloš, 4. decembar |
| Jedan vezani paket po dizajnu | Ponovno slanje ne pravi duplikate. | Miloš, 4. decembar |
| Ručni update, a ne automatski | Korisnik zna kad se paket menja. Ivan je pitao kako se sinhronizuje. | Miloš, 4. decembar |
| Kolona Qty u SeisBrace paketima | John u SUBMGR-26 pominje delove i količine. | Miloš, 4. decembar |

## Šta prototip ne pokazuje

- Delovi u prototipu nisu PIM delovi. Pravi linkovi na katalog i SKU zavise od SeisBrace PIM Sync epica (INT-1). DELIVERY stranica kaže da će mnogi delovi biti vezani za proizvod, a ne za jedan SKU.
- Report, PDF i submittal sadržaj su i dalje stub poruke.
- BOM akcija nije dodata (čeka Mattov PRD).

## Otvorena pitanja za Product (Matt, Micaely)

- Ivan je pitao da li ovo uopšte radimo. Treba odluka Producta i klijenta.
- Report radi sa selektovanim braceovima, a Submittal Manager sa celim dizajnom. Da li je to jasno korisniku?
- PIM drži submittal po proizvodu, a ne po SKU (Q-4 na DELIVERY stranici). Da li paket treba da pokaže SKU ili samo proizvod?

## Moji predlozi (treba odobrenje)

Ovo nije tražio niko iz izvora. Ideje su moje i čekaju odobrenje.

- Šta se dešava sa paketom kad korisnik obriše dizajn? Prototip čuva delove i kaže da update više nije moguć.
- Da li korisnik može da doda delove iz pretrage u SeisBrace paket? Prototip to dozvoljava, kao u drugim paketima.

## Usklađeno sa pravom aplikacijom (4. decembar)

Miloš je tražio da SeisBrace i Submittal Manager u prototipu izgledaju i rade kao u pravoj aplikaciji ([ooden-tech/on-hydra-app](https://github.com/ooden-tech/on-hydra-app), grana `develop`). Repo sam samo čitao i u njemu ništa nisam menjao. Tokeni su iz Hydra teme, a pravila iz `hydra-ux-pattern` su primenjena tamo gde imaju smisla.

**SeisBrace**

- Kodovi su kao u pravoj aplikaciji: NFPA 13 (2016), (2019), (2022), (2022) TIA 22-8 i (2025). Opterećenja su "FM Approved" i "UL Listed".
- Korak 2 nudi iste metode za Cp kao prava aplikacija, za svaki kod posebno. Dodata je kanadska metoda I (V<sub>p</sub> po NBC 2020).
- Liste opcija u koracima 1 do 5 su iz prave aplikacije: struktura, fastener orientation, ugao bracea, L/R max, brace member, pipe size i pipe type.
- Naslovi koraka imaju broj, kao u pravoj aplikaciji: "1. Seismic Design Setup" i dalje.
- Tabela braceova ima iste kolone i istim redom kao prava aplikacija, svaka u svom redu teksta, a izgleda kao ostale tabele u app-u: isti header i od ivice do ivice kartice (UX-007). Tabela je široka najmanje 1200px. Na punom ekranu sve kolone staju bez sečenja teksta. Na užem ekranu (1440) tabela se skroluje u stranu kao BOM tabele, bez zakačenih kolona, pa ništa ne ulazi ispod Actions.
- Ranije je tabela imala iste kolone i iste nazive kao prava aplikacija. Redovi se premeštaju prevlačenjem, a ispod tabele je napomena za vrednosti koje je uneo korisnik.
- "New Design" je ispod liste dizajna, kao u pravoj aplikaciji.
- Razlike u odnosu na pravu aplikaciju, zbog UX pravila:
  - "Get DWG file" i "Report & Submittal" su u zaglavlju stranice (UX-003).
  - Pretraga ima dugme "Search" (UX-005).
  - Pretraga i sortiranje su u toolbaru kartice (UX-007).
  - Prazno stanje koristi DS Empty State Block (UX-017).
  - U redu tabele je "Edit", a "Copy" i "Delete" su u meniju (UX-010, UX-021).

- Dugme "Report & Submittal" radi kao u pravoj aplikaciji: aktivno je tek kad je selektovan bar jedan brace. Tooltip kaže "Select at least one brace to create a Submittal". Kad dizajn nema braceova, kaže "Add a brace to this design first".
- Modal "Choose Submittal Option" (782px) je kao u pravoj aplikaciji, sa jednim dodatkom:
  - Dve opcije jedna pored druge: "Generate Report" i "Generate Report and a Submittal". To su DS `OptionCard` sa radiom. Korisnik bira jednu, a drugi klik na izabranu je poništava.
  - Ispod je nova kartica "Send to Submittal Manager", sa checkboxom. Može zajedno sa reportom. Kaže koliko delova ide, da ide ceo dizajn i koliko braceova ostaje van.
  - Kad se modal otvori, ništa nije izabrano, pa je "Generate" neaktivno dok korisnik ne izabere.
  - Dugme u footeru menja tekst: "Generate", "Send" ili "Generate and Send".
  - "Select Attachments to Include" je u sivom bloku ispod. Nudi samo fajlove koje je korisnik postavio. Aktivan je odmah, kao u pravoj aplikaciji. Prilozi idu samo uz report.
  - Napravljeni report se pojavi u listi "Submittals and Reports".
  - Ikonice imaju iste boje kao iste ikonice u aplikaciji: PDF je crven (`colorError`), kao u SeisBrace listi fajlova i u pregledu PDF-a u Submittal Manageru. Submittal je `colorPrimary`, a slanje `colorInfo`, kao u BOM Export karticama. Na isključenoj kartici ikonica je siva.
  - Tekstovi u karticama su kraći, a smisao je isti. Primer: "The calculations report plus a submittal with the product specifications of the selected parts."

- Korak 5 "Select Parts" koristi karticu dela po Figma komponenti "BOM / SKU Match Card / Horizontal" (BOM - RSFC, 5499:144987): slika 72px levo, naslov Heading 5, redovi "Label: vrednost". Istu kompoziciju već ima BOM SKU kartica u kodu. Kartice su u beloj sekciji, pa imaju radius 6 i nemaju senku (UX-023). Swivel i Sway Brace Fitting imaju prave figure i slike iz prave aplikacije (AF700, AF075, AF730, AF735 i druge). AF077 je isključen sa porukom "Not available with current configuration", kao u pravoj aplikaciji. Tekstovi su iz prave aplikacije: "Listed Load Rating", "Attachment Size" i "Attachment Capacity".

**Submittal Manager**

- Zaglavlje ima dugme "Browse Product Catalog".
- Ispod je sekcija "Submittal Packages" sa dugmetom "Create New Submittal".
- Svaki paket je kartica koja se otvara klikom na zaglavlje. Zaglavlje pokazuje broj stavki i datum, a otvara se prvi paket ili onaj iz linka.
- Tabela delova ima kolone Part Image, Part Name i Fig Number. Paketi iz SeisBrace-a imaju i Qty. Delovi se premeštaju prevlačenjem.
- U dnu kartice su ikone za preuzimanje, izmenu i brisanje paketa.
- Modal za paket i pregled PDF-a koriste nazive iz prave aplikacije ("Create Package", "Go Back and Review", "Download").
- Uvek je otvoren tačno jedan paket. Klik na zatvoren paket ga otvara i zatvara prethodni. Otvoren paket ostaje otvoren. Novi paket se otvara sam.
- Kartica paketa je cela bela, a tabela ide od ivice do ivice (UX-023, UX-007). Ranije je deo sa tabelom bio sive boje pozadine stranice i stapao se sa njom.
- Levi panel projekta (Spec, Submittal manager, Content) i dugme "Back to Home" su uklonjeni. Miloš je rekao da nam ne trebaju, a glavni meni već ima te linkove.
- Razlika: deo se uklanja dugmetom "Remove" i potvrdom "Remove part from package?" (UX-021). Prava aplikacija tu piše "Delete".

**Podaci u prototipu**

- Projekat 1 ima tri dizajna: jedan sa pet braceova (jedan nije završen, dva imaju vrednosti koje je uneo korisnik), jedan za risere i jedan bez braceova. Ima i tri paketa.
- Projekat 2 ima dizajn koji je već poslat u Submittal Manager. Paket pokazuje "Up to date" i tačne količine.
- Projekat 1 još nije poslat, pa se slanje može probati od početka.

Provereno 4. decembra: `tsc -b` prolazi. U browseru na 1440x900 slanje pravi paket sa 8 delova i zbirnim količinama. "View in Submittal Manager" otvara taj paket. Prevlačenje delova nisam probao u browseru, samo u kodu.

## Izvori

- Discord, poruke Ivana Pavaa Lozančića i Miloša, 4. decembar 2026 (screenshot u chatu).
- Team leads kanal, Ivanova poruka 4. decembra 2026 u 08:41 (screenshot u chatu).
- [SUBMGR-26](https://ooden.atlassian.net/browse/SUBMGR-26)
- [Prod/Tech/Design weekly, 1. decembar 2026, Notes by Gemini](https://docs.google.com/document/d/1MC2Td5MWje-5AD0YMuxUgjw2EoFr9_tYuNkeNAGl8BY/edit)
- [DELIVERY - SeisBrace Improvements](https://ooden.atlassian.net/wiki/spaces/Hydra/pages/2439348226)
- Granola beleške nisam mogao da pročitam. Ova sesija nema Granola konektor.

## Izmene u prototipu

| Fajl | Izmena |
| --- | --- |
| `src/seisbrace/components/SubmittalOptionsModal.tsx` | Modal "Choose Submittal Option": dve report opcije iz prave aplikacije i "Send to Submittal Manager". |
| `src/seisbrace/pages/SeisBraceLandingPage.tsx` | Šalje dizajn u Submittal Manager, prikazuje povezani paket i otvara dizajn iz linka `?design=`. "Report & Submittal" radi i bez selekcije, za Submittal Manager. |
| `src/seisbrace/components/SubmittalManagerLinkSection.tsx` | Novo: povezani paket sa statusom ispod tabele braceova. |
| `src/seisbrace/utils/submittalParts.ts` | Novo: delovi celog dizajna sa zbirnim količinama i "potpisom" za proveru promena. |
| `src/seisbrace/data/seisbraceMockData.ts` | Izabrani delovi za demo braceove (demo braceovi nemaju `config`). |
| `src/submittal/types.ts`, `src/context/SubmittalPackagesContext.tsx` | Paket pamti vezu sa dizajnom. Delovi imaju `qty` i `fromSeisBrace`. Nova akcija `syncSeisBracePackage`. |
| `src/submittal/components/PackageCard.tsx`, `src/submittal/SubmittalPackagesPage.tsx`, `src/App.tsx` | Oznaka "From SeisBrace", kolona Qty, upozorenje i update, link na dizajn. |
| `src/seisbrace/constants/options.ts`, `src/seisbrace/types.ts`, `src/seisbrace/constants/wizardSteps.ts` | Kodovi, metode za Cp (i kanadska metoda I) i liste opcija iz prave aplikacije. |
| `src/seisbrace/pages/steps/*`, `src/seisbrace/components/CpCalculationInput.tsx` | Naslovi, polja, poruke i podrazumevane vrednosti kao u pravoj aplikaciji. |
| `src/seisbrace/components/BraceTable.tsx`, `src/ui/useRowDragReorder.tsx` | Kolone iz prave aplikacije, prevlačenje redova, "Edit" i meni sa "Copy" i "Delete". |
| `src/seisbrace/pages/SeisBraceLandingPage.tsx`, `DesignsList.tsx`, `FileListSection.tsx`, `SubmittalOptionsModal.tsx` | Akcije u zaglavlju, pretraga sa dugmetom "Search", sortiranje, prazno stanje i tekstovi iz prave aplikacije. |
| `src/seisbrace/data/seisbraceMockData.ts`, `src/submittal/data/submittalPackagesMockData.ts` | Novi demo podaci za oba modula. Ključevi u sessionStorage su `-v2`. |
| `src/submittal/components/PackageCreateEditModal.tsx`, `PdfPreviewModal.tsx` | Nazivi i izgled iz prave aplikacije. |
| `src/shell/ProjectWorkspaceLayout.tsx` | Levi panel projekta i "Back to Home" su uklonjeni. Ostaje samo pamćenje projekta. |
| `src/seisbrace/components/BraceTable.tsx`, `src/seisbrace/pages/SeisBraceLandingPage.tsx` | Tabela braceova po app obrascu: posebne kolone, od ivice do ivice, bočni skrol ispod 1200px. |
| `src/submittal/components/PackageCard.tsx`, `src/submittal/SubmittalPackagesPage.tsx` | Uvek jedan otvoren paket. Bela kartica, tabela od ivice do ivice. |
| `src/seisbrace/components/PartOptionCard.tsx`, `src/seisbrace/pages/steps/PartsSelectionStep.tsx`, `src/seisbrace/data/partsCatalog.ts`, `public/assets/seisbrace/parts/` | Kartice delova po Figma SKU Match Card (Horizontal), sa slikom. Prave figure i slike delova iz prave aplikacije. Submittal Manager prikazuje iste slike za delove iz SeisBrace-a. Ključevi u sessionStorage su `-v3`. |

Provereno 4. decembra: `tsc -b` prolazi. U browseru na 1440x900 provereni su slanje, paket sa Qty, promena količine sa update-om na obe strane i link nazad na dizajn.
