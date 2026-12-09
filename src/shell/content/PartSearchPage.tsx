import {
  AppstoreOutlined,
  DownloadOutlined,
  LeftOutlined,
  TableOutlined,
} from "@ant-design/icons";
import { useEffect, useMemo, useState } from "react";
import {
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";

import { AppliedFilterTag } from "../../bom/components/AppliedFilterTag";
import { unifiedSearchPartPath } from "../../catalog/catalogPartNavigation";
import { BomPageHeader } from "../../bom/layout/BomPageHeader";
import { PartSearchHero } from "../../catalog/partSearch/PartSearchHero";
import { usePartSearchVersion } from "../../catalog/partSearch/usePartSearchVersion";
import {
  PART_SEARCH_MOTION_CSS,
  PartSearchCategoryCards,
  type PartSearchCategoryCard,
} from "../../catalog/partSearch/PartSearchCategoryCards";
import { PartSearchCategoryPanel } from "../../catalog/partSearch/PartSearchCategoryPanel";
import {
  PART_SEARCH_FILTER_LABELS,
  PartSearchFilters,
} from "../../catalog/partSearch/PartSearchFilters";
import {
  partSearchOriginLabel,
  PartSearchPartCard,
  PartSearchPartImage,
  partSearchSizesLabel,
} from "../../catalog/partSearch/PartSearchPartCard";
import {
  comparePartSearchFilterValues,
  countActivePartSearchFilters,
  EMPTY_PART_SEARCH_FILTERS,
  isPartInPath,
  matchesPartSearchFilters,
  matchesPartSearchQuery,
  PART_SEARCH_FILTER_KEYS,
  PART_SEARCH_PARTS,
  PART_SEARCH_TREE,
  partSearchDisplayName,
  partSearchFilterValueLabel,
  partSearchNodeImage,
  partSearchPartKey,
  partSearchRelevance,
  partSearchValues,
  resolvePartSearchPath,
  type PartSearchFilterKey,
  type PartSearchFilters as Filters,
  type PartSearchPart,
} from "../../catalog/partSearch/partSearchCatalog.demo";
import {
  hydraBaseMedium,
  hydraTextStyleToReactCss,
  hydraTitleHeading5,
} from "../../theme/hydraTypography";
import {
  AppSearchInput,
  Button,
  Card,
  Divider,
  EmptyStateBlock,
  Flex,
  message,
  Pagination,
  Segmented,
  Select,
  Table,
  Typography,
  theme,
} from "../../ui/antd";
import { setLastScopedProjectId } from "../lastProjectScope";
import { shellContentRailStyle } from "../shellContentRail";

type SortKey = "relevance" | "figure" | "name";
type ResultsView = "cards" | "table";

const PAGE_SIZES = [12, 24, 48] as const;
const DEFAULT_PAGE_SIZE = 24;

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "relevance", label: "Relevance" },
  { value: "figure", label: "Figure number A–Z" },
  { value: "name", label: "Name A–Z" },
];

const byText = (a: string, b: string) =>
  a.localeCompare(b, "en", { numeric: true, sensitivity: "base" });

/** Filters, category, search, sort, view and page live in the URL, so reload, a shared link and Back keep them. */
function readFilters(params: URLSearchParams): Filters {
  const next = { ...EMPTY_PART_SEARCH_FILTERS };
  for (const key of PART_SEARCH_FILTER_KEYS) next[key] = params.getAll(key);
  return next;
}

/**
 * Part Search landing (PRD "Part Search E-Commerce Style Filtering", V1): category cards on top (parent → child →
 * category), the Part Cross-Reference filter panel on the left and a paged list of parts on the right.
 */
export function PartSearchPage() {
  const { token } = theme.useToken();
  const { projectId = "" } = useParams<{ projectId: string }>();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  // V1 is the current layout; V2 is the Figma "hero, tiles above results" layout. The top bar switch sets it.
  const [version] = usePartSearchVersion();
  const isV2 = version === "v2";

  useEffect(() => {
    if (projectId) setLastScopedProjectId(projectId);
  }, [projectId]);

  useEffect(() => {
    const previous = document.title;
    document.title = "Part Search";
    return () => {
      document.title = previous;
    };
  }, []);

  const path = useMemo(
    () => (params.get("path") ?? "").split("/").filter(Boolean),
    [params],
  );
  const nodes = useMemo(() => resolvePartSearchPath(path), [path]);
  const validPath = useMemo(() => nodes.map((n) => n.id), [nodes]);
  const query = params.get("q") ?? "";
  const filters = useMemo(() => readFilters(params), [params]);
  const sort = (
    SORT_OPTIONS.some((o) => o.value === params.get("sort"))
      ? params.get("sort")
      : "relevance"
  ) as SortKey;
  const view: ResultsView = params.get("view") === "table" ? "table" : "cards";
  const pageSizeParam = Number(params.get("pageSize"));
  const pageSize = (PAGE_SIZES as readonly number[]).includes(pageSizeParam)
    ? pageSizeParam
    : DEFAULT_PAGE_SIZE;
  const [queryDraft, setQueryDraft] = useState(query);
  useEffect(() => setQueryDraft(query), [query]);
  // Long category levels: only the first rows show until "Show all"; a filter field finds a tile by name. Both reset
  // when the level changes.
  const pathKey = path.join("/");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [categoriesExpanded, setCategoriesExpanded] = useState(false);
  // V2: the category panel can be closed while its category still filters the results. Opening a tile shows it again.
  const [categoryPanelClosed, setCategoryPanelClosed] = useState(false);
  useEffect(() => {
    setCategoryFilter("");
    setCategoriesExpanded(false);
  }, [pathKey]);

  /** Writes the URL. Category moves push (Back goes up a level); everything else replaces. Page goes back to 1. */
  const update = (
    patch: Record<string, string | string[] | null>,
    { push = false, keepPage = false } = {},
  ) => {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(patch)) {
      next.delete(key);
      if (Array.isArray(value)) value.forEach((v) => next.append(key, v));
      else if (value) next.set(key, value);
    }
    if (!keepPage) next.delete("page");
    setParams(next, { replace: !push });
  };

  // A category move adds a history step, so Back goes one level up. Opening the level you are on adds nothing.
  const goToPath = (nextPath: string[]) => {
    if (nextPath.join("/") === validPath.join("/")) return;
    update(
      { path: nextPath.length ? nextPath.join("/") : null },
      { push: true },
    );
  };
  const changeFilters = (next: Filters) =>
    update(
      Object.fromEntries(
        PART_SEARCH_FILTER_KEYS.map((key) => [key, next[key]]),
      ),
    );
  const clearFilters = () => changeFilters(EMPTY_PART_SEARCH_FILTERS);
  const clearAll = () =>
    update(
      {
        ...Object.fromEntries(PART_SEARCH_FILTER_KEYS.map((key) => [key, null])),
        q: null,
        path: null,
      },
      { push: validPath.length > 0 },
    );
  // The search always looks in every category: a new search closes the open category. The category cards then show how
  // many matches each category has, so the user narrows from there and never gets a false "no results".
  const runSearch = () => {
    const next = queryDraft.trim();
    update(
      next && next !== query ? { q: next, path: null } : { q: next || null },
    );
  };

  // Parts in the open category that match the search. Filters come on top of this.
  const inScope = useMemo(
    () =>
      PART_SEARCH_PARTS.filter(
        (p) => isPartInPath(p, validPath) && matchesPartSearchQuery(p, query),
      ),
    [validPath, query],
  );
  const results = useMemo(() => {
    const list = inScope.filter((p) => matchesPartSearchFilters(p, filters));
    if (sort === "figure")
      return [...list].sort((a, b) => byText(a.figure, b.figure));
    if (sort === "name")
      return [...list].sort((a, b) =>
        byText(partSearchDisplayName(a), partSearchDisplayName(b)),
      );
    // Relevance: the exact figure first, then figures that start with the search. Ties keep the catalog order.
    return query
      ? [...list].sort(
          (a, b) =>
            partSearchRelevance(b, query) - partSearchRelevance(a, query),
        )
      : list;
  }, [inScope, filters, sort, query]);

  const filterOptions = useMemo(() => {
    const options = {} as Record<PartSearchFilterKey, string[]>;
    for (const key of PART_SEARCH_FILTER_KEYS)
      options[key] = [
        ...new Set(inScope.flatMap((p) => partSearchValues(p, key))),
      ].sort((a, b) => comparePartSearchFilterValues(key, a, b));
    return options;
  }, [inScope]);
  const countFor = (key: PartSearchFilterKey, value: string) =>
    inScope.filter(
      (p) =>
        partSearchValues(p, key).includes(value) &&
        matchesPartSearchFilters(p, filters, key),
    ).length;

  // Category cards: the top level, then the children of each picked category. Counts follow the search and the
  // filters, like the list on the right.
  const countIn = (nodePath: string[]) =>
    PART_SEARCH_PARTS.filter(
      (p) =>
        isPartInPath(p, nodePath) &&
        matchesPartSearchQuery(p, query) &&
        matchesPartSearchFilters(p, filters),
    ).length;
  // Photo cards for the next level down. Empty on the last level.
  const childNodes = nodes.length ? nodes[nodes.length - 1].children : PART_SEARCH_TREE;
  const categoryCards: PartSearchCategoryCard[] = childNodes.map((node) => ({
    id: node.id,
    label: node.label,
    image: partSearchNodeImage(validPath, node),
    count: countIn([...validPath, node.id]),
  }));
  // Up to 2 rows of 6 show at once; a longer level gets "Show all N categories" and the filter field.
  const categoryLimit = 12;
  const manyCategories = categoryCards.length > categoryLimit;
  const categoryQuery = categoryFilter.trim().toLowerCase();
  const matchedCategoryCards = categoryQuery
    ? categoryCards.filter((card) => card.label.toLowerCase().includes(categoryQuery))
    : categoryCards;
  const collapsibleCategories = manyCategories && !categoryQuery;
  const shownCategoryCards =
    collapsibleCategories && !categoriesExpanded ? matchedCategoryCards.slice(0, categoryLimit) : matchedCategoryCards;
  const parentLabel = nodes.length > 1 ? nodes[nodes.length - 2].label : "all categories";

  const total = results.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(
    Math.max(1, Number(params.get("page")) || 1),
    pageCount,
  );
  const from = (page - 1) * pageSize;
  const to = Math.min(from + pageSize, total);
  const visible = results.slice(from, to);
  // Opens the shared part page. Back returns to this exact view: category, search, filters, sort and page stay.
  const openPart = (item: PartSearchPart) =>
    navigate(unifiedSearchPartPath(partSearchPartKey(item)), {
      state: {
        catalogReturnTo: `${location.pathname}${location.search}`,
        catalogReturnLabel: "Back to Part Search",
      },
    });

  const chips = PART_SEARCH_FILTER_KEYS.flatMap((key) =>
    filters[key].map((value) => ({
      key,
      value,
      label: `${PART_SEARCH_FILTER_LABELS[key].label}: ${partSearchFilterValueLabel(key, value)}`,
    })),
  );
  const activeFilters = countActivePartSearchFilters(filters);
  const scopeLabel = nodes.length ? nodes[nodes.length - 1].label : "";
  const partsLabel = (count: number) =>
    `${count.toLocaleString("en-US")} ${count === 1 ? "part" : "parts"}`;

  // Same downloads as the ConnectED Product Catalog on hydra-dev (prototype: the download is a stub).
  // Fabrication ITM is always the full ASC database, so it sits in the page header.
  // Revit is the prebuilt zip of the open category level, so it sits next to the level name. It is the whole level:
  // search and filters do not change it. There is no Revit zip for the whole catalog, so it shows only inside a category.
  const levelPartCount = useMemo(
    () => PART_SEARCH_PARTS.filter((p) => isPartInPath(p, validPath)).length,
    [validPath],
  );
  const download = (
    <Button
      size="large"
      icon={<DownloadOutlined />}
      onClick={() => message.info("Stub: the full ASC database (Fabrication ITM) would download.")}
    >
      Download Fabrication ITM content
    </Button>
  );
  const revitDownload =
    validPath.length > 0 ? (
      // Link, as on hydra-dev: a lighter action next to the level name, so it does not compete with Back.
      <Button
        type="link"
        icon={<DownloadOutlined />}
        disabled={levelPartCount === 0}
        onClick={() =>
          message.info(`Stub: Revit content for ${scopeLabel} (${partsLabel(levelPartCount)}) would download.`)
        }
        style={{ flex: "none" }}
      >
        Download Revit content
      </Button>
    ) : null;

  const renderEmpty = () => {
    if (activeFilters > 0) {
      return (
        <EmptyStateBlock
          title="No parts match these filters"
          description="Remove a filter or clear them all to see more parts."
          action={{ label: "Clear filters", onClick: clearFilters }}
        />
      );
    }
    return (
      <EmptyStateBlock
        title={`No parts match “${query}”`}
        description={
          scopeLabel
            ? `Nothing in ${scopeLabel} matches. Try one keyword or a figure number.`
            : "Try one keyword or a figure number, for example “coupling” or “7401”."
        }
        action={{ label: "Clear search", onClick: () => update({ q: null }) }}
        secondaryAction={
          scopeLabel
            ? { label: "Search all categories", onClick: () => goToPath([]) }
            : undefined
        }
      />
    );
  };

  // The list fades in when the level changes (`key` restarts it); a new search or filter does not replay it.
  const renderGrid = () => (
    <div
      key={pathKey}
      className="part-search-fade"
      style={{
        animation: `part-search-fade ${token.motionDurationMid} ${token.motionEaseOut} backwards`,
        display: "grid",
        // Always 4 cards in a row, like a store listing.
        gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
        gap: token.padding,
        padding: token.paddingMD,
      }}
    >
      <style>{PART_SEARCH_MOTION_CSS}</style>
      {visible.map((item) => (
        <PartSearchPartCard
          key={item.id}
          item={item}
          details={isV2 ? "tags" : "description"}
          onOpen={() => openPart(item)}
        />
      ))}
    </div>
  );

  const renderTable = () => (
    <Table<PartSearchPart>
      rowKey="id"
      pagination={false}
      dataSource={visible}
      scroll={{ x: token.controlHeight * 23 }}
      columns={[
        {
          title: "Name",
          key: "name",
          render: (_, item) => (
            <Flex align="center" gap={token.marginSM}>
              <Flex
                align="center"
                justify="center"
                style={{
                  width: token.controlHeight,
                  height: token.controlHeight,
                  flex: "none",
                }}
              >
                <PartSearchPartImage
                  src={item.image}
                  height={token.controlHeight}
                  maxWidth="100%"
                />
              </Flex>
              <Button
                type="link"
                onClick={() => openPart(item)}
                style={{
                  padding: 0,
                  height: "auto",
                  textAlign: "start",
                  whiteSpace: "normal",
                }}
              >
                {partSearchDisplayName(item)}
              </Button>
            </Flex>
          ),
        },
        {
          title: "Figure",
          dataIndex: "figure",
          render: (figure: string) => (
            <Typography.Text style={hydraTextStyleToReactCss(hydraBaseMedium)}>
              {figure}
            </Typography.Text>
          ),
        },
        { title: "Brand", dataIndex: "brand" },
        { title: "Product type", dataIndex: "productType" },
        {
          title: "Origin",
          dataIndex: "origin",
          render: (origin: PartSearchPart["origin"]) =>
            partSearchOriginLabel(origin),
        },
        {
          title: "Sizes",
          dataIndex: "sizes",
          render: (sizes: PartSearchPart["sizes"]) =>
            partSearchSizesLabel(sizes).replace(/^Sizes? /, ""),
        },
      ]}
    />
  );

  const hasTags = Boolean(scopeLabel || query || chips.length > 0);

  const listTitle = (
    <Flex align="baseline" gap={token.marginXS} wrap="wrap" role="status" aria-live="polite">
                  <Typography.Title
                    level={3}
                    style={{ ...hydraTextStyleToReactCss(hydraTitleHeading5), margin: 0, textWrap: "balance" }}
                  >
                    {nodes.length ? nodes.map((node) => node.label).join(" › ") : "All parts"}
                  </Typography.Title>
                  <Typography.Text style={{ color: token.colorTextSecondary }}>{partsLabel(total)}</Typography.Text>
                </Flex>
  );
  const sortControl = (
    <Flex align="center" gap={token.paddingXS}>
                    <Typography.Text id="part-search-sort-label" style={{ color: token.colorTextSecondary, whiteSpace: "nowrap" }}>
                      Sort by
                    </Typography.Text>
                    <Select<SortKey>
                      size="middle"
                      aria-labelledby="part-search-sort-label"
                      value={sort}
                      options={SORT_OPTIONS}
                      onChange={(value) => update({ sort: value === "relevance" ? null : value })}
                      style={{ width: token.controlHeight * 5.5 }}
                    />
                  </Flex>
  );
  const viewSwitch = (
    <Segmented<ResultsView>
                    aria-label="Results view"
                    value={view}
                    options={[
                      { value: "cards", icon: <AppstoreOutlined aria-label="Cards" />, tooltip: "Cards" },
                      { value: "table", icon: <TableOutlined aria-label="Table" />, tooltip: "Table" },
                    ]}
                    onChange={(value) => update({ view: value === "cards" ? null : value }, { keepPage: true })}
                  />
  );
  // V1 categories: open a tile to move one level down; Back goes up.
  const categoriesSection = (
    <Flex vertical gap={token.paddingXS} role="region" aria-label="Categories">
              {/* Top level: "Browse by Categories". Inside a category: a Back button above (one level up; from the first level
                  that is all categories), then the category's name. The path itself is in the page breadcrumb. */}
              {validPath.length > 0 ? (
                <div>
                  <Button
                    icon={<LeftOutlined />}
                    aria-label={`Back to ${parentLabel}`}
                    onClick={() => goToPath(validPath.slice(0, -1))}
                  >
                    {validPath.length > 1 ? `Back to ${parentLabel}` : "Back"}
                  </Button>
                </div>
              ) : null}
              <Flex align="center" gap={token.marginSM} style={{ minHeight: token.controlHeight }}>
                <Typography.Title
                  level={2}
                  style={{
                    ...hydraTextStyleToReactCss(hydraTitleHeading5),
                    margin: 0,
                    textWrap: "balance",
                    flex: 1,
                  }}
                >
                  {scopeLabel || "Browse by Categories"}
                </Typography.Title>
                {manyCategories ? (
                  <AppSearchInput
                    allowClear
                    size="middle"
                    aria-label="Filter categories"
                    placeholder={`Filter ${categoryCards.length} categories`}
                    value={categoryFilter}
                    onChange={(event) => setCategoryFilter(event.target.value)}
                    style={{ flex: "none", width: token.controlHeight * 8 }}
                  />
                ) : null}
                {revitDownload}
              </Flex>
              {shownCategoryCards.length > 0 ? (
                <PartSearchCategoryCards
                  cards={shownCategoryCards}
                  onOpen={(id) => goToPath([...validPath, id])}
                />
              ) : null}
              {categoryQuery && matchedCategoryCards.length === 0 ? (
                <Typography.Text style={{ color: token.colorTextSecondary }}>
                  {`No category matches "${categoryFilter.trim()}". `}
                  <Typography.Link onClick={() => setCategoryFilter("")}>Clear</Typography.Link>
                </Typography.Text>
              ) : null}
              {collapsibleCategories ? (
                <div>
                  <Button type="link" style={{ paddingInline: 0 }} onClick={() => setCategoriesExpanded((open) => !open)}>
                    {categoriesExpanded ? "Show fewer" : `Show all ${categoryCards.length} categories`}
                  </Button>
                </div>
              ) : null}
            </Flex>
  );
  // UX-007: card padding 0; toolbar, results and footer carry the spacing.
  const resultsCard = (
    <Card
              variant="borderless"
              styles={{ body: { padding: 0, display: "flex", flexDirection: "column" } }}
              style={{ borderRadius: token.borderRadiusLG, boxShadow: token.boxShadowTertiary, overflow: "hidden" }}
            >
              <Flex
                vertical
                gap={token.paddingSM}
                style={{
                  paddingInline: token.paddingMD,
                  paddingBlock: token.padding,
                  borderBottom: `${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary}`,
                }}
              >
                {isV2 ? (
                  <Flex justify="space-between" align="center" wrap="wrap" gap={token.paddingSM}>
                    {listTitle}
                    <Flex align="center" gap={token.paddingMD}>
                      {sortControl}
                      {viewSwitch}
                    </Flex>
                  </Flex>
                ) : (
                  <>
                    {listTitle}
                    {/* UX-001: 20 px between independent controls. UX-005: search input + primary Search button, 8 px apart. */}
                    <Flex align="center" gap={token.paddingMD}>
                  <Flex role="search" align="center" gap={token.paddingXS} style={{ flex: 1, minWidth: 0 }}>
                    <AppSearchInput
                      allowClear
                      size="middle"
                      aria-label="Search parts"
                      placeholder="Search by figure number, name or description"
                      value={queryDraft}
                      onChange={(event) => {
                        setQueryDraft(event.target.value);
                        if (!event.target.value && query) update({ q: null });
                      }}
                      onPressEnter={runSearch}
                      style={{ flex: 1 }}
                    />
                    <Button type="primary" size="middle" onClick={runSearch}>
                      Search
                    </Button>
                  </Flex>
                      {sortControl}
                      {viewSwitch}
                    </Flex>
                  </>
                )}
                {hasTags ? (
                  <Flex gap={token.marginXS} wrap="wrap" align="center">
                    {scopeLabel ? (
                      <AppliedFilterTag label={`Category: ${scopeLabel}`} onRemove={() => goToPath([])} />
                    ) : null}
                    {query ? (
                      <AppliedFilterTag label={`Search: ${query}`} onRemove={() => update({ q: null })} />
                    ) : null}
                    {chips.map((chip) => (
                      <AppliedFilterTag
                        key={`${chip.key}-${chip.value}`}
                        label={chip.label}
                        onRemove={() =>
                          changeFilters({
                            ...filters,
                            [chip.key]: filters[chip.key].filter((v) => v !== chip.value),
                          })
                        }
                      />
                    ))}
                    <Typography.Link onClick={clearAll}>Clear all</Typography.Link>
                  </Flex>
                ) : null}
              </Flex>

              {total === 0 ? (
                <div style={{ padding: token.paddingMD }}>{renderEmpty()}</div>
              ) : (
                <>
                  {view === "cards" ? renderGrid() : renderTable()}
                  <Flex
                    justify="space-between"
                    align="center"
                    wrap="wrap"
                    gap={token.marginSM}
                    style={{ paddingInline: token.paddingMD, paddingBlock: token.padding }}
                  >
                    <Typography.Text style={{ color: token.colorTextTertiary }}>
                      Showing {from + 1}–{to} of {total} {total === 1 ? "result" : "results"}
                    </Typography.Text>
                    <Pagination
                      current={page}
                      pageSize={pageSize}
                      total={total}
                      showSizeChanger
                      pageSizeOptions={PAGE_SIZES.map(String)}
                      locale={{ items_per_page: "/ page" }}
                      onChange={(nextPage, nextSize) => {
                        if (nextSize !== pageSize)
                          update({ pageSize: nextSize === DEFAULT_PAGE_SIZE ? null : String(nextSize) });
                        else update({ page: nextPage > 1 ? String(nextPage) : null }, { keepPage: true });
                      }}
                    />
                  </Flex>
                </>
              )}
            </Card>
  );

  const filtersPanel = (
    <div style={{ flex: "none" }}>
      <div style={{ position: "sticky", insetBlockStart: token.padding }}>
        <PartSearchFilters
          value={filters}
          options={filterOptions}
          onChange={changeFilters}
          onClear={clearFilters}
          countFor={countFor}
        />
      </div>
    </div>
  );

  // V2 categories (Lucas, 9 Dec 2026): the six top categories always stay in one grid. A tile opens its panel in place,
  // under the grid, with every level below it, and filters the results to that category. Opening the open tile again
  // closes or reopens its panel.
  const openTopNode = nodes[0];
  const v2CategoriesSection = (
    <Flex vertical gap={token.paddingXS} role="region" aria-label="Categories">
      <Flex align="center" justify="space-between" gap={token.marginSM} wrap="wrap" style={{ minHeight: token.controlHeight }}>
        <Typography.Title
          level={2}
          style={{ ...hydraTextStyleToReactCss(hydraTitleHeading5), margin: 0, color: token.colorLinkHover }}
        >
          Browse by Categories
        </Typography.Title>
        {/* Default (outlined) button: more visible than a link, but not primary, so Search stays the main action. */}
        <Button
          icon={<DownloadOutlined />}
          onClick={() => message.info("Stub: the full ASC database (Fabrication ITM) would download.")}
        >
          Download Fabrication ITM content
        </Button>
      </Flex>
      <PartSearchCategoryCards
        variant="wide"
        cards={PART_SEARCH_TREE.map((node) => ({
          id: node.id,
          label: node.label,
          image: partSearchNodeImage([], node),
          count: countIn([node.id]),
        }))}
        activeId={openTopNode && !categoryPanelClosed ? openTopNode.id : undefined}
        onOpen={(id) => {
          if (openTopNode?.id === id) setCategoryPanelClosed((closed) => !closed);
          else {
            setCategoryPanelClosed(false);
            goToPath([id]);
          }
        }}
      />
      {openTopNode && !categoryPanelClosed ? (
        <PartSearchCategoryPanel
          node={openTopNode}
          path={validPath}
          onSelect={goToPath}
          onClose={() => setCategoryPanelClosed(true)}
          countIn={countIn}
          extra={revitDownload}
        />
      ) : null}
    </Flex>
  );

  // V2 (Figma 11435:5484): the hero runs the full width of the content area, right under the breadcrumb. Under it, with
  // 24 px padding: categories across the full width, then the filters and the results starting on the same line.
  if (isV2)
    return (
      <div style={{ width: "100%", boxSizing: "border-box", background: token.colorBgLayout }}>
        <PartSearchHero
          value={queryDraft}
          onChange={setQueryDraft}
          onSearch={runSearch}
          onClear={() => query && update({ q: null })}
        />
        <div style={{ padding: token.paddingLG }}>
          <Flex vertical gap={token.padding} style={shellContentRailStyle}>
            {v2CategoriesSection}
            <Divider style={{ margin: 0 }} />
            {/* "stretch", not "flex-start": the filters column must be as tall as the results, or the sticky filters have no room to move. */}
            <Flex gap={token.padding} align="stretch">
              {filtersPanel}
              <div style={{ flex: 1, minWidth: 0 }}>{resultsCard}</div>
            </Flex>
          </Flex>
        </div>
      </div>
    );

  return (
    <div
      style={{
        width: "100%",
        boxSizing: "border-box",
        padding: token.paddingLG,
        background: token.colorBgLayout,
      }}
    >
      {/* Figma Part Search - RSFC, "1.1 All matches, cards" (11415:27905). */}
      <Flex vertical gap={token.paddingLG} style={shellContentRailStyle}>
        {/* Download is not in the Figma frame: it keeps the ConnectED ITM download (Revit is next to the level name). */}
        <BomPageHeader
          title="Part Search"
          description="Find parts by category, figure number or keyword."
          actions={download}
        />

        <Flex gap={token.padding} align="stretch">
          {/* The filters stay in view while the results scroll. */}
          <div style={{ flex: "none" }}>
            <div style={{ position: "sticky", insetBlockStart: token.padding }}>
              <PartSearchFilters
                value={filters}
                options={filterOptions}
                onChange={changeFilters}
                onClear={clearFilters}
                countFor={countFor}
              />
            </div>
          </div>

          <Flex vertical gap={token.paddingLG} style={{ flex: 1, minWidth: 0 }}>
            {categoriesSection}{/* A line between browsing categories and the parts list, so the two read as separate sections. */}
            <Divider style={{ margin: 0 }} />

            {resultsCard}
          </Flex>
        </Flex>
      </Flex>
    </div>
  );
}
