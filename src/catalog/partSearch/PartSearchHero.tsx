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
};

const HIGHLIGHTS = ['Search Across Modules', 'Trusted RSFC Data', 'Continue in Any Workflow'];

/**
 * V2 hero (Figma Part Search - RSFC "11 Part Search · A hero, tiles above results"): the search sits on a dark band
 * above the categories. One search for every module, so the results card has no search row of its own.
 */
export function PartSearchHero({ value, onChange, onSearch, onClear }: Props) {
  const { token } = theme.useToken();
  const { colorMode } = useHydraColorMode();
  const bandWidth = token.sizeUnit * 100;
  const download: ReactNode = (
    <Button
      size="large"
      icon={<DownloadOutlined />}
      onClick={() => message.info('Stub: the full ASC database (Fabrication ITM) would download.')}
    >
      Download Fabrication ITM content
    </Button>
  );
  return (
    <Flex
      vertical
      gap={token.margin}
      style={{
        position: 'relative',
        overflow: 'hidden',
        boxSizing: 'border-box',
        padding: token.paddingMD,
        borderRadius: token.borderRadiusLG * 2,
        background: sidebarSemanticsFor(colorMode).colorSidebar,
      }}
    >
      <img
        alt=""
        aria-hidden
        src="/assets/catalog/part-search/hero-band-blue.svg"
        width={bandWidth}
        // The band runs the full height of the hero, so no dark strip shows under it. The SVG stretches
        // (preserveAspectRatio none), so the slope only gets steeper.
        style={{ position: 'absolute', insetBlock: 0, insetInlineEnd: 0, height: '100%', pointerEvents: 'none' }}
      />
      {/* 4 px less than the other gaps in the hero: the title belongs to the search field right under it. */}
      <Flex
        justify="space-between"
        align="flex-start"
        gap={token.margin}
        wrap="wrap"
        style={{ position: 'relative', marginBlockEnd: -token.marginXXS }}
      >
        <Typography.Title
          level={1}
          style={{ ...hydraTextStyleToReactCss(hydraTitleHeading3), margin: 0, color: token.colorTextLightSolid }}
        >
          One Part Search. Every ConnectED Workflow.
        </Typography.Title>
        {download}
      </Flex>
      <Flex role="search" align="center" gap={token.paddingXS} style={{ position: 'relative', maxWidth: token.sizeUnit * 235 }}>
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
    </Flex>
  );
}
