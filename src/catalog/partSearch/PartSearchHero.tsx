import { DownloadOutlined } from '@ant-design/icons';

import { useHydraColorMode } from '../../context/HydraThemeContext';
import { sidebarSemanticsFor } from '../../theme/sidebarSemantics';
import { hydraTextStyleToReactCss, hydraTitleHeading3 } from '../../theme/hydraTypography';
import { AppSearchInput, Button, Flex, Typography, message, theme } from '../../ui/antd';

type Props = {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
  onClear: () => void;
};

/** Figma: 942 px = input 853 + gap 8 + Search button 81. */
const SEARCH_ROW_WIDTH = 942;

/**
 * V2 hero (Figma Part Search - RSFC 11435:5484): a navy band the full width of the content area, right under the
 * breadcrumb, with the title and the search. One search for every module, so the results card has no search row of its
 * own. "Download Fabrication ITM content" is a link at the end of the search row, not a button (Lucas, 9 Dec 2026): it
 * is a side action and must not compete with Search.
 */
export function PartSearchHero({ value, onChange, onSearch, onClear }: Props) {
  const { token } = theme.useToken();
  const { colorMode } = useHydraColorMode();
  const bandWidth = token.sizeUnit * 100;
  const bandHeight = token.sizeUnit * 43;

  return (
    <Flex
      vertical
      justify="center"
      gap={token.margin}
      style={{
        position: 'relative',
        overflow: 'hidden',
        boxSizing: 'border-box',
        padding: token.paddingMD,
        background: sidebarSemanticsFor(colorMode).colorSidebar,
      }}
    >
      {/* Figma "Band · blue": 400 x 172 from the top right; the hero cuts off the bottom. */}
      <img
        alt=""
        aria-hidden
        src="/assets/catalog/part-search/hero-band-blue.svg"
        width={bandWidth}
        height={bandHeight}
        style={{ position: 'absolute', insetBlockStart: 0, insetInlineEnd: 0, pointerEvents: 'none' }}
      />
      {/* Figma "Band · blue" 11441:2243: the same shape at 40% opacity, turned 180°, 130 px past the left edge and
          22 px above the top, so only its lower left corner shows. */}
      <img
        alt=""
        aria-hidden
        src="/assets/catalog/part-search/hero-band-blue-faint.svg"
        width={bandWidth}
        height={bandHeight}
        style={{
          position: 'absolute',
          insetBlockStart: -(token.sizeUnit * 5 + token.lineWidth * 2),
          insetInlineStart: -(token.sizeUnit * 32 + token.lineWidth * 2),
          transform: 'rotate(180deg)',
          pointerEvents: 'none',
        }}
      />
      <Typography.Title
        level={1}
        style={{
          ...hydraTextStyleToReactCss(hydraTitleHeading3),
          position: 'relative',
          margin: 0,
          color: token.colorTextLightSolid,
        }}
      >
        One Part Search. Every ConnectED Workflow.
      </Typography.Title>
      <Flex align="center" gap={token.margin} wrap="wrap" style={{ position: 'relative' }}>
        <Flex role="search" align="center" gap={token.paddingXS} style={{ flex: `1 1 ${SEARCH_ROW_WIDTH / 2}px`, maxWidth: SEARCH_ROW_WIDTH }}>
          <AppSearchInput
            allowClear
            size="large"
            aria-label="Search parts"
            placeholder="Search by figure number, name or description"
            value={value}
            onChange={(event) => {
              onChange(event.target.value);
              if (!event.target.value) onClear();
            }}
            onPressEnter={onSearch}
            style={{ flex: 1 }}
          />
          <Button type="primary" size="large" onClick={onSearch}>
            Search
          </Button>
        </Flex>
        {/* Same height as the search (large), pushed to the right edge. White, because it sits on navy. */}
        <Button
          type="link"
          size="large"
          icon={<DownloadOutlined />}
          onClick={() => message.info('Stub: the full ASC database (Fabrication ITM) would download.')}
          style={{ marginInlineStart: 'auto', paddingInline: 0, color: token.colorTextLightSolid }}
        >
          Download Fabrication ITM content
        </Button>
      </Flex>
    </Flex>
  );
}
