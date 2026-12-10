import { hydraBaseNormal, hydraTextStyleToReactCss, hydraTitleHeading5 } from '../../theme/hydraTypography';
import { Card, Checkbox, Flex, Form, Select, Tooltip, Typography, theme } from '../../ui/antd';
import {
  comparePartSearchFilterValues,
  countActivePartSearchFilters,
  matchesPartSearchSizeInput,
  PART_SEARCH_FILTER_KEYS,
  partSearchFilterValueLabel,
  type PartSearchFilterKey,
  type PartSearchFilters as Filters,
} from './partSearchCatalog.demo';

/** Same width as the Part Cross-Reference filter panel, so both pages line up. */
const FILTER_PANEL_WIDTH = 238;

export const PART_SEARCH_FILTER_LABELS: Record<PartSearchFilterKey, { label: string; noun: string }> = {
  size: { label: 'Size', noun: 'sizes' },
  brand: { label: 'Brand', noun: 'brands' },
  productType: { label: 'Product type', noun: 'product types' },
  origin: { label: 'Origin', noun: 'origins' },
  material: { label: 'Material', noun: 'materials' },
};

type Props = {
  value: Filters;
  /** Values available in the current category and search, per group. */
  options: Record<PartSearchFilterKey, string[]>;
  onChange: (next: Filters) => void;
  onClear: () => void;
  /** Parts that would show if this value were the only one picked in its group. */
  countFor: (key: PartSearchFilterKey, value: string) => number;
};

function FilterSelect({
  groupKey,
  options,
  selected,
  onChange,
  countFor,
}: {
  groupKey: PartSearchFilterKey;
  options: string[];
  selected: string[];
  onChange: (next: string[]) => void;
  countFor: Props['countFor'];
}) {
  const { token } = theme.useToken();
  const { label, noun } = PART_SEARCH_FILTER_LABELS[groupKey];
  const baseText = hydraTextStyleToReactCss(hydraBaseNormal);
  const values = [...new Set([...options, ...selected])].sort((a, b) => comparePartSearchFilterValues(groupKey, a, b));
  const rows = values.map((value) => {
    const count = countFor(groupKey, value);
    // No part with this value: it stays in the list so the list does not jump, but it cannot be picked.
    return { value, label: partSearchFilterValueLabel(groupKey, value), count, disabled: count === 0 && !selected.includes(value) };
  });

  return (
    <Form.Item label={label} style={{ marginBottom: 0 }}>
      <Select<string[], (typeof rows)[number]>
        mode="multiple"
        allowClear
        aria-label={label}
        placeholder={`All ${noun}`}
        value={selected}
        onChange={onChange}
        options={rows}
        maxTagCount="responsive"
        // "+ 2 ..." hides some picked values. The tooltip lists them, one per line, so the user can see what is picked.
        maxTagPlaceholder={(omitted) => (
          <Tooltip
            title={
              <Flex vertical gap={token.marginXXS}>
                {omitted.map((item) => (
                  <span key={String(item.value)}>{String(item.label)}</span>
                ))}
              </Flex>
            }
          >
            <span>+ {omitted.length} ...</span>
          </Tooltip>
        )}
        menuItemSelectedIcon={null}
        showSearch={
          groupKey === 'size'
            ? { filterOption: (input, option) => (option ? matchesPartSearchSizeInput(String(option.value), input) : false) }
            : { optionFilterProp: 'label' }
        }
        notFoundContent={
          <Typography.Text type="secondary" style={{ display: 'block', padding: token.paddingXS }}>
            No {noun} match.
          </Typography.Text>
        }
        optionRender={(option) => {
          const checked = selected.includes(String(option.value));
          const { count, disabled } = option.data;
          return (
            <Flex align="center" gap={token.marginXS} style={{ minWidth: 0 }}>
              {/* Shows the state only; the option row handles the click and the keyboard. */}
              <Checkbox checked={checked} disabled={disabled} tabIndex={-1} aria-hidden style={{ pointerEvents: 'none' }} />
              <Typography.Text
                ellipsis={{ tooltip: { title: String(option.label), placement: 'right' } }}
                style={{ flex: 1, minWidth: 0, color: 'inherit' }}
              >
                {option.label}
              </Typography.Text>
              <span style={{ ...baseText, color: disabled ? token.colorTextDisabled : token.colorTextTertiary, fontVariantNumeric: 'tabular-nums' }}>
                {count}
              </span>
            </Flex>
          );
        }}
      />
    </Form.Item>
  );
}

/** Left filter panel of Part Search. Same look as the Part Cross-Reference filters: label + multi-select with search. */
export function PartSearchFilters({ value, options, onChange, onClear, countFor }: Props) {
  const { token } = theme.useToken();
  const active = countActivePartSearchFilters(value);
  // A group with no values here is hidden, unless something is still picked in it.
  const visible = PART_SEARCH_FILTER_KEYS.filter((key) => options[key].length > 0 || value[key].length > 0);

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
      <Flex vertical gap={token.paddingXS} aria-label="Filters" role="region">
        <Flex justify="space-between" align="center" style={{ minHeight: token.controlHeightSM }}>
          <Typography.Text style={hydraTextStyleToReactCss(hydraTitleHeading5)}>
            Filters{active > 0 ? ` (${active})` : ''}
          </Typography.Text>
          {active > 0 ? <Typography.Link onClick={onClear}>Clear all</Typography.Link> : null}
        </Flex>
        {visible.length === 0 ? (
          // No parts in the list, so there is nothing to narrow down.
          <Typography.Text type="secondary">No filters for these results.</Typography.Text>
        ) : null}
        <Form layout="vertical" component="div">
          <Flex vertical gap={token.paddingXS}>
            {visible.map((key) => (
              <FilterSelect
                key={key}
                groupKey={key}
                options={options[key]}
                selected={value[key]}
                onChange={(next) => onChange({ ...value, [key]: next })}
                countFor={countFor}
              />
            ))}
          </Flex>
        </Form>
      </Flex>
    </Card>
  );
}
