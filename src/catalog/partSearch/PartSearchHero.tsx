import { DownloadOutlined } from '@ant-design/icons';
import type { ReactNode } from 'react';

import { useHydraColorMode } from '../../context/HydraThemeContext';
import { sidebarSemanticsFor } from '../../theme/sidebarSemantics';
import { hydraBaseMedium, hydraTextStyleToReactCss, hydraTitleHeading3 } from '../../theme/hydraTypography';
import { AppSearchInput, Button, Divider, Flex, Typography, message, theme } from '../../ui/antd';

type Props = {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
  onClear: () => void;
  /**
   * `card` (V2): a rounded band inside the page padding, with a highlight line under the search.
   * `fullWidth` (V3, Figma 11435:5484 now): the band runs the full width under the breadcrumb, no rounded corners, no
   * highlight line, and a second, fainter band at the bottom left.
   */
  variant?: 'card' | 'fullWidth';
};

const HIGHLIGHTS = ['Search Across Modules', 'Trusted RSFC Data', 'Continue in Any Workflow'];

/** Figma: 942 px = input 853 + gap 8 + Search button 81. */
const SEARCH_ROW_WIDTH = 942;

/**
 * Part Search hero: the title, the download button and the search sit on a dark band above the categories. One search
 * for every module, so the results card has no search row of its own.
 */
export function PartSearchHero({ value, onChange, onSearch, onClear, variant = 'card' }: Props) {
  const { token } = theme.useToken();
  const { colorMode } = useHydraColorMode();
  const fullWidth = variant === 'fullWidth';
  const bandWidth = token.sizeUnit * 100;
  const bandHeight = token.sizeUnit * 43;
  const download: ReactNode = (
    <Button
      size="large"
      icon={<DownloadOutlined />}
      onClick={() => message.info('Stub: the full ASC database (Fabrication ITM) would download.')}
      // V3: Figma places the button 24 px from the top and right edges, outside the title and search column.
      style={fullWidth ? { position: 'absolute', insetBlockStart: token.paddingLG, insetInlineEnd: token.paddingLG } : undefined}
    >
      Download Fabrication ITM content
    </Button>
  );
  const title = (
    <Typography.Title
      level={1}
      style={{ ...hydraTextStyleToReactCss(hydraTitleHeading3), margin: 0, color: token.colorTextLightSolid }}
    >
      One Part Search. Every ConnectED Workflow.
    </Typography.Title>
  );
  const search = (
    <Flex
      role="search"
      align="center"
      gap={token.paddingXS}
      style={{ position: 'relative', width: '100%', maxWidth: SEARCH_ROW_WIDTH }}
    >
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
  );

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
        borderRadius: fullWidth ? 0 : token.borderRadiusLG * 2,
        background: sidebarSemanticsFor(colorMode).colorSidebar,
      }}
    >
      <img
        alt=""
        aria-hidden
        src="/assets/catalog/part-search/hero-band-blue.svg"
        width={bandWidth}
        // V2: the band runs the full height of the hero and stretches (preserveAspectRatio none), so no dark strip shows
        // under it. V3: Figma keeps it at 400 x 172 from the top right, and the hero cuts off the bottom.
        style={{
          position: 'absolute',
          insetBlockStart: 0,
          insetInlineEnd: 0,
          height: fullWidth ? bandHeight : '100%',
          pointerEvents: 'none',
        }}
      />
      {fullWidth ? (
        // Figma "Band · blue" 11441:2243: the same shape at 40% opacity, turned 180°, 130 px past the left edge and
        // 22 px above the top, so only its lower left corner shows.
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
      ) : null}

      {fullWidth ? (
        <>
          <div style={{ position: 'relative' }}>{title}</div>
          {search}
          {download}
        </>
      ) : (
        <>
          {/* 4 px less than the other gaps in the hero: the title belongs to the search field right under it. */}
          <Flex
            justify="space-between"
            align="flex-start"
            gap={token.margin}
            wrap="wrap"
            style={{ position: 'relative', marginBlockEnd: -token.marginXXS }}
          >
            {title}
            {download}
          </Flex>
          {search}
          <Flex align="center" gap={token.marginSM} wrap="wrap" style={{ position: 'relative' }}>
            {HIGHLIGHTS.map((text, index) => (
              <Flex key={text} align="center" gap={token.marginSM}>
                {index > 0 ? (
                  <Divider
                    orientation="vertical"
                    style={{ margin: 0, height: token.fontSizeSM, borderColor: token.colorTextLightSolid, opacity: 0.2 }}
                  />
                ) : null}
                <Typography.Text
                  style={{ ...hydraTextStyleToReactCss(hydraBaseMedium), color: token.colorTextLightSolid, opacity: 0.65 }}
                >
                  {text}
                </Typography.Text>
              </Flex>
            ))}
          </Flex>
        </>
      )}
    </Flex>
  );
}
