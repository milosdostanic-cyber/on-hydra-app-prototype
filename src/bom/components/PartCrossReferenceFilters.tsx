import { useCallback, useEffect, useMemo, useRef, useState, type UIEvent } from 'react';

import { PIM_FILTER_LABELS, sizeLabel } from '../data/pimDisplayMapping';
import {
  countActiveFilters,
  crossReferenceMatchTypeLabel,
  type CrossReferenceFacets,
  type CrossReferenceFilters,
} from '../data/partCrossReferenceData';
import { hydraBaseNormal, hydraTextStyleToReactCss, hydraTitleHeading5 } from '../../theme/hydraTypography';
import { Card, Checkbox, Flex, Form, Select, Spin, Typography, theme } from '../../ui/antd';

type Props = {
  value: CrossReferenceFilters;
  facets: CrossReferenceFacets;
  onChange: (next: CrossReferenceFilters) => void;
  onClear: () => void;
  /** Results if this value were the only one picked in its group. Omit to hide counts (no search yet). */
  countFor?: (key: keyof CrossReferenceFilters, value: string) => number;
};

/** 208 px (controlHeight x 6.5) + 30 px, widened on 17 Nov 2026 so long PIM values fit. */
const FILTER_PANEL_WIDTH = 238;

/**
 * Size can have thousands of values in PIM, so it loads a page at a time: search asks the server, and scrolling to
 * the end of the list asks for the next page. The prototype uses a small page and a short list so the loading shows
 * with sample data; the real page size is for the API to decide (for example 50).
 */
const PAGED_PAGE_SIZE = 6;
const PAGED_LATENCY_MS = 400;
const SEARCH_DEBOUNCE_MS = 250;

type GroupDef = {
  key: keyof CrossReferenceFilters;
  label: string;
  /** Plural noun for the placeholder ("All brands") and the empty search ("No brands match"). */
  noun: string;
  options: readonly string[];
  format?: (value: string) => string;
  /** Load values a page at a time from the server instead of all at once. */
  paged?: boolean;
  caption?: string;
};

/** Stand-in for the facet API: values for the current search, filtered by the typed text, one page at a time. */
function fetchFacetPage(
  values: readonly string[],
  format: (value: string) => string,
  term: string,
  offset: number,
): Promise<{ items: string[]; hasMore: boolean }> {
  const needle = term.trim().toLowerCase();
  const matching = needle ? values.filter((value) => format(value).toLowerCase().includes(needle)) : values;
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({
        items: matching.slice(offset, offset + PAGED_PAGE_SIZE),
        hasMore: offset + PAGED_PAGE_SIZE < matching.length,
      });
    }, PAGED_LATENCY_MS);
  });
}

/** Paged values for one filter. Starts again when the search text or the available values change. */
function usePagedValues(values: readonly string[], format: (value: string) => string, enabled: boolean) {
  const [term, setTerm] = useState('');
  const [items, setItems] = useState<string[]>([]);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const request = useRef(0);

  const load = useCallback(
    (offset: number, search: string) => {
      const id = ++request.current;
      setLoading(true);
      void fetchFacetPage(values, format, search, offset).then((page) => {
        if (id !== request.current) return; // A newer search replaced this one.
        setItems((previous) => (offset === 0 ? page.items : [...previous, ...page.items]));
        setHasMore(page.hasMore);
        setLoading(false);
      });
    },
    [values, format],
  );

  useEffect(() => {
    if (!enabled) return undefined;
    const timer = window.setTimeout(() => load(0, term), term ? SEARCH_DEBOUNCE_MS : 0);
    return () => window.clearTimeout(timer);
  }, [enabled, load, term]);

  const loadMore = () => {
    if (!loading && hasMore) load(items.length, term);
  };

  return { term, setTerm, items, hasMore, loading, loadMore };
}

function FilterSelect({
  group,
  selected,
  onChange,
  countFor,
}: {
  group: GroupDef;
  selected: string[];
  onChange: (next: string[]) => void;
  countFor?: Props['countFor'];
}) {
  const { token } = theme.useToken();
  const format = group.format ?? ((v: string) => v);
  const paged = usePagedValues(group.options, format, Boolean(group.paged));
  const values = group.paged ? paged.items : group.options;
  const baseText = hydraTextStyleToReactCss(hydraBaseNormal);

  const options = values.map((option) => {
    const count = countFor?.(group.key, option);
    return {
      value: option,
      label: format(option),
      count,
      // No result with this value: keep it in the list so the list does not jump, but it cannot be picked.
      disabled: count === 0 && !selected.includes(option),
    };
  });

  const onPopupScroll = (event: UIEvent<HTMLDivElement>) => {
    const list = event.currentTarget;
    if (list.scrollTop + list.clientHeight >= list.scrollHeight - token.controlHeight / 2) paged.loadMore();
  };

  const emptyText = group.paged && paged.loading
    ? <Flex gap={token.marginXS} align="center" style={{ padding: token.paddingXS }}><Spin size="small" />Loading {group.noun}…</Flex>
    : <Typography.Text type="secondary" style={{ display: 'block', padding: token.paddingXS }}>No {group.noun} match.</Typography.Text>;

  return (
    <Form.Item label={group.label} extra={group.caption} style={{ marginBottom: 0 }}>
      <Select<string[], (typeof options)[number]>
        mode="multiple"
        allowClear
        aria-label={group.label}
        placeholder={`All ${group.noun}`}
        value={selected}
        onChange={onChange}
        options={options}
        maxTagCount="responsive"
        menuItemSelectedIcon={null}
        listHeight={group.paged ? token.controlHeight * 5 : undefined}
        // Tags of paged values that are not loaded right now still need their readable label.
        labelRender={({ value }) => format(String(value))}
        showSearch={
          group.paged
            ? { searchValue: paged.term, onSearch: paged.setTerm, filterOption: false, autoClearSearchValue: false }
            : { optionFilterProp: 'label' }
        }
        onPopupScroll={group.paged ? onPopupScroll : undefined}
        notFoundContent={emptyText}
        popupRender={(menu) => (
          <>
            {menu}
            {group.paged && paged.loading && paged.items.length > 0 ? (
              <Flex gap={token.marginXS} align="center" style={{ padding: `${token.paddingXS}px ${token.paddingSM}px`, color: token.colorTextSecondary }}>
                <Spin size="small" />
                Loading more…
              </Flex>
            ) : null}
          </>
        )}
        optionRender={(option) => {
          const checked = selected.includes(String(option.value));
          const { count, disabled } = option.data;
          return (
            <Flex align="center" gap={token.marginXS} style={{ minWidth: 0 }}>
              {/* Shows the state only; the option row handles the click and the keyboard. */}
              <Checkbox checked={checked} disabled={disabled} tabIndex={-1} aria-hidden style={{ pointerEvents: 'none' }} />
              {/* Long labels end in an ellipsis; the tooltip shows the full text only when the label is cut (AC-6). */}
              <Typography.Text
                ellipsis={{ tooltip: { title: String(option.label), placement: 'right' } }}
                style={{ flex: 1, minWidth: 0, color: 'inherit' }}
              >
                {option.label}
              </Typography.Text>
              {count !== undefined ? (
                <span style={{ ...baseText, color: disabled ? token.colorTextDisabled : token.colorTextTertiary, fontVariantNumeric: 'tabular-nums' }}>
                  {count}
                </span>
              ) : null}
            </Flex>
          );
        }}
      />
    </Form.Item>
  );
}

/** Filters read the matched RSFC part from PIM. Each one is a multi-select with a search, so any number of values fits. */
export function PartCrossReferenceFilters({ value, facets, onChange, onClear, countFor }: Props) {
  const { token } = theme.useToken();
  const active = countActiveFilters(value);

  const groups = useMemo<GroupDef[]>(
    () => [
      { key: 'matchTypes', label: 'Match type', noun: 'match types', options: facets.matchTypes, format: crossReferenceMatchTypeLabel },
      { key: 'brands', label: PIM_FILTER_LABELS.brands, noun: 'brands', options: facets.brands },
      { key: 'productTypes', label: PIM_FILTER_LABELS.productTypes, noun: 'product types', options: facets.productTypes },
      { key: 'origins', label: 'Origin', noun: 'origins', options: facets.origins },
      {
        key: 'sizes',
        label: PIM_FILTER_LABELS.sizes,
        noun: 'sizes',
        options: facets.sizes,
        format: sizeLabel,
        paged: true,
        caption: 'Type a size to find it faster.',
      },
    ],
    [facets],
  );
  // A field with no values in this search is hidden, unless something is still picked in it.
  const visible = groups.filter((group) => group.options.length > 0 || (value[group.key] as string[]).length > 0);

  return (
    <Card
      variant="borderless"
      style={{
        width: FILTER_PANEL_WIDTH,
        flex: '0 0 auto',
        borderRadius: token.borderRadiusLG,
        boxShadow: token.boxShadowTertiary,
        alignSelf: 'flex-start',
      }}
      styles={{ body: { padding: token.paddingMD } }}
    >
      <Flex vertical gap={token.padding} aria-label="Filters" role="region">
        <Flex vertical gap={token.marginXXS}>
          <Flex justify="space-between" align="center" style={{ minHeight: token.controlHeightSM }}>
            <Typography.Text style={hydraTextStyleToReactCss(hydraTitleHeading5)}>
              Filters{active > 0 ? ` (${active})` : ''}
            </Typography.Text>
            {active > 0 ? <Typography.Link onClick={onClear}>Clear all</Typography.Link> : null}
          </Flex>
          <Typography.Text type="secondary">Based on the matched RSFC part.</Typography.Text>
        </Flex>

        <Form layout="vertical" component="div">
          <Flex vertical gap={token.padding}>
            {visible.map((group) => (
              <FilterSelect
                key={group.key}
                group={group}
                selected={value[group.key] as string[]}
                onChange={(next) => onChange({ ...value, [group.key]: next })}
                countFor={countFor}
              />
            ))}
          </Flex>
        </Form>
      </Flex>
    </Card>
  );
}
